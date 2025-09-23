import { colors } from '@/src/core/theme/tokens';
import { memo } from 'react';
import { Text, TextProps } from 'react-native';

const AppTextImpl = ({ style, ...rest }: TextProps) => {
  return <Text style={[{ color: colors.white }, style]} {...rest} />;
};

export const AppText = memo(AppTextImpl);


