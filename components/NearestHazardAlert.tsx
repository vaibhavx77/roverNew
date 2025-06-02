import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import * as Location from 'expo-location';

type Hazard = {
  id: string;
  type: 'speed_cam' | 'police' | 'accident' | 'danger';
  location: {
    lat: number;
    lng: number;
  };
};

type NearestHazardAlertProps = {
  location: Location.LocationObject | null;
  hazards: Hazard[];
  radius: number; // Radius in meters
};

export default function NearestHazardAlert({
  location,
  hazards,
  radius,
}: NearestHazardAlertProps) {
  const [nearestHazard, setNearestHazard] = useState<{
    hazard: Hazard | null;
    distance: number | null;
  }>({ hazard: null, distance: null });

  useEffect(() => {
    if (!location || hazards.length === 0) {
      setNearestHazard({ hazard: null, distance: null });
      return;
    }

    const userLat = location.coords.latitude;
    const userLng = location.coords.longitude;

    let closestHazard: Hazard | null = null;
    let minDistance = radius;

    hazards.forEach((hazard) => {
      const distance = calculateDistance(
        userLat,
        userLng,
        hazard.location.lat,
        hazard.location.lng
      );

      if (distance <= radius && distance < minDistance) {
        closestHazard = hazard;
        minDistance = distance;
      }
    });

    if (closestHazard) {
      setNearestHazard({ hazard: closestHazard, distance: minDistance });
    } else {
      setNearestHazard({ hazard: null, distance: null });
    }
  }, [location, hazards]);

  const calculateDistance = (
    lat1: number,
    lng1: number,
    lat2: number,
    lng2: number
  ) => {
    const R = 6371e3; // Earth's radius in meters
    const toRadians = (deg: number) => (deg * Math.PI) / 180;

    const dLat = toRadians(lat2 - lat1);
    const dLng = toRadians(lng2 - lng1);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRadians(lat1)) *
        Math.cos(toRadians(lat2)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in meters
  };

  if (!nearestHazard.hazard) {
    return null; // No hazard nearby
  }

  return (
    <View style={styles.alertContainer}>
      <Text style={styles.alertText}>
        Nearest Hazard: {nearestHazard.hazard.type.replace('_', ' ')} (
        {Math.round(nearestHazard.distance!)} meters away)
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  alertContainer: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(214, 32, 32, 0.73)',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  alertText: {
    color: 'white',
    fontSize: 14,
    textAlign: 'center',
  },
});