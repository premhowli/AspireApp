import { fireEvent, render } from '@testing-library/react-native';
import React from 'react';
import { OptionRow } from '../option-row';

describe('OptionRow', () => {
  it('renders title and subtitle', () => {
    const { getByText } = render(
      <OptionRow title="Title" subtitle="Sub" />
    );
    getByText('Title');
    getByText('Sub');
  });

  it('calls onPress when pressable and not disabled', () => {
    const onPress = jest.fn();
    const { getByTestId } = render(
      <OptionRow title="T" pressable onPress={onPress} testID="row" />
    );
    fireEvent.press(getByTestId('row'));
    expect(onPress).toHaveBeenCalled();
  });

  it('does not call onPress when disabled', () => {
    const onPress = jest.fn();
    const { getByTestId } = render(
      <OptionRow title="T" pressable onPress={onPress} testID="row" disabled />
    );
    fireEvent.press(getByTestId('row'));
    expect(onPress).not.toHaveBeenCalled();
  });
});
