import { fireEvent, render } from '@testing-library/react-native';
import React from 'react';
import DebitCardScreen from '../debit-card';

const mockPush = jest.fn();
jest.mock('expo-router', () => ({
  router: { push: (...args: any[]) => mockPush(...args) },
}));

const mockShowToast = jest.fn();
jest.mock('@/src/shared/contexts/toast-context', () => ({
  useToast: () => ({ showToast: mockShowToast }),
}));

const mockToggle = jest.fn();
const mockSetActive = jest.fn();
jest.mock('@/src/hooks/useCards', () => ({
  useCards: () => ({
    cards: [{ id: 'c1', holderName: 'Mark Henry', number: '1234', expiry: '12/20', cvv: '123', isFrozen: false, createdAt: '', updatedAt: '' }],
    toggle: mockToggle,
    isToggling: false,
    error: null,
    activeCardId: 'c1',
    activeCard: { id: 'c1', holderName: 'Mark Henry', number: '1234', expiry: '12/20', cvv: '123', isFrozen: false, createdAt: '', updatedAt: '' },
    setActiveCard: mockSetActive,
    isNumberHidden: false,
    toggleNumberVisibility: jest.fn(),
    lastSync: new Date().toISOString(),
    sync: jest.fn(),
  }),
}));

jest.mock('../debit-card', () => {
  const Original = jest.requireActual('../debit-card');
  return {
    __esModule: true,
    default: Original.default,
  };
});

const renderScreen = () => render(<DebitCardScreen />);

describe('DebitCardScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders header and main actions', () => {
    const { getByTestId, getByText } = renderScreen();
    getByTestId('debit-screen');
    getByText('Debit Card');
    getByText('Available balance');
    getByTestId('btn-add-new-card');
    getByTestId('row-topup');
    getByTestId('row-freeze');
  });

  it('navigates to add card modal on button press', () => {
    const { getByTestId } = renderScreen();
    fireEvent.press(getByTestId('btn-add-new-card'));
    expect(mockPush).toHaveBeenCalledWith('/add-card-modal');
  });

  it('shows toast when top-up row pressed', () => {
    const { getByTestId } = renderScreen();
    fireEvent.press(getByTestId('row-topup'));
    expect(mockShowToast).toHaveBeenCalled();
  });

  it('toggles freeze via switch', () => {
    const { getByTestId } = renderScreen();
    fireEvent(getByTestId('freeze-switch'), 'valueChange', true);
    expect(mockToggle).toHaveBeenCalled();
  });
});
