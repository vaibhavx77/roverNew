import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import * as Location from 'expo-location';
import AlertModal from '../components/AlertModal'; // Import the new component

export default function SpeedTracker({ speedLimit }: { speedLimit: string }) {
  const [currentSpeed, setCurrentSpeed] = useState<number>(0);
  const [alert, setAlert] = useState({ visible: false, title: '', message: '' }); // State for AlertModal
  const [alertShown, setAlertShown] = useState(false); // Track if the alert has already been shown

  useEffect(() => {
    let locationSubscription: Location.LocationSubscription | null = null;

    const startTrackingSpeed = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setAlert({
          visible: true,
          title: 'Permission Denied',
          message: 'Location permission is required to track speed.',
        });
        return;
      }

      locationSubscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 1000, // Update every second
          distanceInterval: 5, // Update every 5 meters
        },
        (location) => {
          const speedInMetersPerSecond = location.coords.speed || 0;
          const speedInKmPerHour = (speedInMetersPerSecond * 3.6).toFixed(1); // Convert to km/h
          setCurrentSpeed(Number(speedInKmPerHour));

          // Check if speed exceeds the limit
          if (
            speedLimit !== '--' &&
            Number(speedInKmPerHour) > Number(speedLimit) &&
            !alertShown // Show alert only if it hasn't been shown yet
          ) {
            setAlert({
              visible: true,
              title: 'Speed Alert',
              message: `You are exceeding the speed limit of ${speedLimit} km/h!`,
            });
            setAlertShown(true); // Mark alert as shown
          } else if (
            speedLimit !== '--' &&
            Number(speedInKmPerHour) <= Number(speedLimit)
          ) {
            setAlertShown(false); // Reset alert state when speed is back within the limit
          }
        }
      );
    };

    startTrackingSpeed();

    return () => {
      if (locationSubscription) {
        locationSubscription.remove();
      }
    };
  }, [speedLimit, alertShown]);

  return (
    <View style={styles.container}>
      <AlertModal
        visible={alert.visible}
        title={alert.title}
        message={alert.message}
        onClose={() => setAlert({ ...alert, visible: false })}
      />
      <Text style={styles.text}>CURRENT SPEED</Text>
      <Text style={styles.value}>{currentSpeed} km/h</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 60,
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
});