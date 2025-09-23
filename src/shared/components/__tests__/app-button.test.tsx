import { fireEvent, render } from '@testing-library/react-native';
import React from 'react';
import { AppButton } from '../app-button';

describe('AppButton', () => {
  it('renders label and triggers onPress when enabled', () => {
    const onPress = jest.fn();
    const { getByTestId, getByText } = render(
      <AppButton testID="btn" label="Tap" onPress={onPress} />
    );

    getByText('Tap');
    fireEvent.press(getByTestId('btn'));
    expect(onPress).toHaveBeenCalled();
  });

  it('is disabled when disabled prop passed', () => {
    const onPress = jest.fn();
    const { getByTestId } = render(
      <AppButton testID="btn" label="Tap" onPress={onPress} disabled />
    );

    const btn = getByTestId('btn');
    expect(btn.props.accessibilityState?.disabled ?? btn.props.disabled).toBe(true);
    fireEvent.press(btn);
    expect(onPress).not.toHaveBeenCalled();
  });

  it('shows loader and disables when loading', () => {
    const onPress = jest.fn();
    const { getByTestId, getByText } = render(
      <AppButton testID="btn" label="Tap" onPress={onPress} loading loadingText="Loading..." />
    );

    getByText('Loading...');
    const btn = getByTestId('btn');
    expect(btn.props.accessibilityState?.disabled ?? btn.props.disabled).toBe(true);
  });
});
