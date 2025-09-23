import { StyleSheet, Text, View } from 'react-native';

export default function PaymentsScreen() {
  return (
    <View style={styles.container}>
      <Text>Payments</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});


