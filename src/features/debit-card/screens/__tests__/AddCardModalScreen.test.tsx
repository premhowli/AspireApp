import { fireEvent, render, waitFor } from '@testing-library/react-native';
import React from 'react';

import AddCardModalScreen from '../AddCardModalScreen';

jest.mock('@/src/shared/components/modal-sheet', () => ({
  ModalSheet: ({ children }: any) => {
    const close = () => {};
    return children(close);
  },
}));

const mockShowToast = jest.fn();
jest.mock('@/src/shared/contexts/toast-context', () => ({
  useToast: () => ({ showToast: mockShowToast }),
}));

const mockAdd = jest.fn();
jest.mock('@/src/hooks/useCards', () => ({
  useCards: () => ({ add: mockAdd }),
}));

const renderModal = () => render(<AddCardModalScreen />);

describe('AddCardModalScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('disables Add Card when input is empty; enables after typing', () => {
    const { getByTestId } = renderModal();

    const input = getByTestId('addcard-input');
    const button = getByTestId('addcard-button');

    expect(button.props.accessibilityState?.disabled ?? button.props.disabled).toBe(true);

    fireEvent.changeText(input, 'John Doe');

    expect(button.props.accessibilityState?.disabled ?? button.props.disabled).toBe(false);
  });
  it('rejects invalid names (numbers/symbols or single letter)', () => {
    const { getByTestId } = renderModal();
    const input = getByTestId('addcard-input');
    const button = getByTestId('addcard-button');
    // Single letter
    fireEvent.changeText(input, 'J');
    expect(button.props.accessibilityState?.disabled ?? button.props.disabled).toBe(true);
    // Contains digits
    fireEvent.changeText(input, 'John1 Doe');
    expect(button.props.accessibilityState?.disabled ?? button.props.disabled).toBe(true);
    // Contains symbols
    fireEvent.changeText(input, 'John-Doe');
    expect(button.props.accessibilityState?.disabled ?? button.props.disabled).toBe(true);
    // Valid again
    fireEvent.changeText(input, 'John Doe');
    expect(button.props.accessibilityState?.disabled ?? button.props.disabled).toBe(false);
  });

  it('calls add() and shows success toast, then closes modal on success', async () => {
    mockAdd.mockResolvedValueOnce(undefined);

    const { getByTestId } = renderModal();

    fireEvent.changeText(getByTestId('addcard-input'), 'Jane Doe');
    fireEvent.press(getByTestId('addcard-button'));

    await waitFor(() => {
      expect(mockAdd).toHaveBeenCalledWith('Jane Doe');
      expect(mockShowToast).toHaveBeenCalledWith('Card added successfully!', 'success');
    });
  });

  it("shows error toast and doesn't close when add() fails", async () => {
    mockAdd.mockRejectedValueOnce(new Error('Network'));

    const { getByTestId } = renderModal();

    fireEvent.changeText(getByTestId('addcard-input'), 'Jane Doe');
    fireEvent.press(getByTestId('addcard-button'));

    await waitFor(() => {
      expect(mockAdd).toHaveBeenCalled();
      expect(mockShowToast).toHaveBeenCalledWith('Failed to add card. Please try again.', 'error');
    });
  });

  it('disables button while adding to avoid double submit', async () => {
    let resolve: () => void = () => {};
    mockAdd.mockImplementation(() => new Promise<void>(res => { resolve = res; }));
    const { getByTestId } = renderModal();
    const button = getByTestId('addcard-button');
    const input = getByTestId('addcard-input');
    fireEvent.changeText(input, 'John');
    fireEvent.press(button);
    expect(button.props.accessibilityState?.disabled ?? button.props.disabled).toBe(true);
    resolve();
    await waitFor(() => {
      expect(mockAdd).toHaveBeenCalledTimes(1);
    });
  });
});
