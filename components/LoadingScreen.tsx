import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function LoadingScreen({ message }: { message?: string }) {
  const scaleValue = new Animated.Value(1); // Initial scale value

  useEffect(() => {
    // Heartbeat animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleValue, {
          toValue: 1.3, // Scale up slightly
          duration: 300, // Quick expansion
          useNativeDriver: true,
        }),
        Animated.timing(scaleValue, {
          toValue: 1, // Scale back down
          duration: 300, // Quick contraction
          useNativeDriver: true,
        }),
        Animated.timing(scaleValue, {
          toValue: 1.2, // Slightly smaller expansion
          duration: 300, // Quick expansion
          useNativeDriver: true,
        }),
        Animated.timing(scaleValue, {
          toValue: 1, // Return to normal size
          duration: 300, // Quick contraction
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
        <Ionicons name="map" size={64} color="black" />
      </Animated.View>
      {message && <Text style={styles.message}>{message}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  message: {
    marginTop: 20,
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
});