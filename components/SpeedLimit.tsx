import { View, Text, StyleSheet } from 'react-native';

export default function SpeedLimitBox({ value }: { value: string }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>SPEED LIMIT</Text>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.unit}>km/h</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 70,
    left: 20,
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 5,
  },
  text: {
    fontSize: 12,
    color: 'gray',
  },
  value: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  unit: {
    fontSize: 12,
    color: 'gray',
  },
});