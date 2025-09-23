import { Text, View } from 'react-native';

export function Placeholder({ label = 'Placeholder' }: { label?: string }) {
  return (
    <View style={{ padding: 16 }}>
      <Text>{label}</Text>
    </View>
  );
}


