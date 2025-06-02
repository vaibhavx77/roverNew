import { useUser } from '@clerk/clerk-expo';
import { Ionicons } from '@expo/vector-icons';
import { useMutation, useQuery } from "convex/react";
import * as Location from 'expo-location';
import React, { useEffect, useRef, useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import AlertModal from '../../components/AlertModal'; // Import the new component
import HazardActionModal from '../../components/HazardActionModal'; // Import the new component
import HazardButton from '../../components/HazardButton';
import LoadingScreen from '../../components/LoadingScreen'; // Import the LoadingScreen
import NearestHazardAlert from '../../components/NearestHazardAlert'; // Import the new component
import SpeedLimitBox from '../../components/SpeedLimit';
import SpeedTracker from '../../components/SpeedTracker';
import { api } from "../convex/_generated/api";
import { getSpeedLimit } from '../../utils/speedLimit';

import type { Id } from "../convex/_generated/dataModel";

type Hazard = {
  _id: Id<"hazards">;
  type: 'speed_cam' | 'police' | 'accident' | 'danger';
  location: {
    lat: number;
    lng: number;
  };
  verifiedBy: string[];
};

export default function MapScreen() {
  const [isLoading, setIsLoading] = useState(true); // State for loading
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [speedLimit, setSpeedLimit] = useState<string>('--');
  const [alert, setAlert] = useState({ visible: false, title: '', message: '' }); // State for AlertModal
  const [selectedHazard, setSelectedHazard] = useState<Hazard | null>(null); // State for selected hazard
  const [modalVisible, setModalVisible] = useState(false); // State for modal visibility
  const mapRef = useRef<MapView>(null);
  const [showNearestAlert, setNearestAlert] = useState(false)
  const {user} = useUser()

  // Convex hooks
  const hazards = useQuery(api.hazards.getHazards, {
    lat: location?.coords.latitude ?? 0,
    lng: location?.coords.longitude ?? 0,
    radius: 1000,
  }) ?? [];

  const reportHazard = useMutation(api.hazards.reportHazard);
  const verifyHazard = useMutation(api.hazards.verifyHazard);
  const deleteHazard = useMutation(api.hazards.deleteHazard);

  const initialCamera = {
    center: {
      latitude: location?.coords.latitude || 0,
      longitude: location?.coords.longitude || 0,
    },
    pitch: 60, // Tilt the map (in degrees)
    heading: 0, // Direction the map is facing (0 = north)
    zoom: 17, // Zoom level
    altitude: 1000, // Optional: Adjust altitude for perspective
  };

  const handleRecenter = () => {
    if (mapRef.current && location) {
      mapRef.current.animateCamera(initialCamera, { duration: 1000 }); // Smoothly animate the camera
    }
  };

  // 1. Get user location
  useEffect(() => {
    (async () => {
      try {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert('Permission denied', 'Allow location access to use the app');
          return;
        }

        const location = await Location.getCurrentPositionAsync({});
        setLocation(location);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setIsLoading(false); // Stop loading
      }

      Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 5000,
          distanceInterval: 10,
        },
        (newLocation) => {
          setLocation(newLocation);
        }
      );
    })();
  }, []);

  // 2. Fetch existing hazards
  // useEffect(() => {
  //   const fetchExistingHazards = async () => {
  //     try {
  //       const response = await fetch(`https://rover-app.onrender.com/api/hazards?lat=${location?.coords.latitude}&lng=${location?.coords.longitude}`);
  //       const data: Hazard[] = await response.json();
  //       setHazards(data);
  //     } catch (error) {
  //       console.error('Error fetching hazards:', error);
  //     }
  //   };

  //   if (location) {
  //     fetchExistingHazards();
  //   }
  // }, [location]);

  // 3. Connect socket and setup listeners
  // useEffect(() => {
  //   connectSocket();

  //   socket.on('new-hazard', (hazard: Hazard) => {
  //     setHazards(prev => [...prev, hazard]);
  //   });

  //   socket.on('hazard-updated', (updatedHazard: Hazard) => {
  //     setHazards((prevHazards) =>
  //       prevHazards.map((hazard) =>
  //         hazard.id === updatedHazard.id ? updatedHazard : hazard
  //       )
  //     );
  //   });

  //   socket.on('connect_error', (err) => {
  //     console.error('Socket connection error:', err.message);
  //   });

  //   socket.on('disconnect', (reason) => {
  //     console.warn('Socket disconnected:', reason);
  //   });

  //   return () => {
  //     disconnectSocket();
  //     socket.off('new-hazard');
  //     socket.off('hazard-updated');
  //   };
  // }, []);

  // 4. Emit join-location event
  // useEffect(() => {
  //   if (location) {
  //     socket.emit('join-location', {
  //       lat: location.coords.latitude,
  //       lng: location.coords.longitude,
  //     });
  //   }
  // }, [location]);

  // 5. Update speed limit when location changes
  useEffect(() => {
    if (location) {
      getSpeedLimit(
        location.coords.latitude,
        location.coords.longitude
      ).then(setSpeedLimit);
    }
  }, [location]);

  // 6. Adjust map region to include all hazards (Removed fitToCoordinates)
  useEffect(() => {
    // Keep this empty or remove it entirely if not needed
  }, [hazards]);

  const handleReportHazard = async (type: Hazard['type']) => {
    if (!location) {
      setAlert({
        visible: true,
        title: 'Error',
        message: 'Location not available',
      });
      return;
    }
    await reportHazard({
      type,
      lat: location.coords.latitude,
      lng: location.coords.longitude,
      userId: user?.id ?? "",
    });
    setAlert({
      visible: true,
      title: 'Reported!',
      message: `${type.replace('_', ' ')} reported successfully`,
    });
  };

  const handleVerifyHazard = async () => {
    if (selectedHazard) {
      await verifyHazard({
        hazardId: selectedHazard._id,
        userId: user?.id ?? "",
      });
      setAlert({
        visible: true,
        title: 'Verified!',
        message: 'You have verified this hazard.',
      });
      setModalVisible(false);
    }
  };

  const handleDeleteHazard = async () => {
    if (selectedHazard) {
      await deleteHazard({
        hazardId: selectedHazard._id,
        userId: user?.id ?? "",
      });
      setAlert({
        visible: true,
        title: 'Deleted!',
        message: 'The hazard has been deleted.',
      });
      setModalVisible(false);
    }
  };

  const handleHazardPress = (hazard: any) => {
    setSelectedHazard(hazard);
    setModalVisible(true);
  };

  if (isLoading) {
    return <LoadingScreen message="Loading map data..." />;
  }

  if (!location) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Getting your location...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        ref={mapRef}
        initialCamera={initialCamera}
        showsUserLocation
        showsCompass={false} // Hide the default compass
        showsMyLocationButton={false} // Hide the default location button
        followsUserLocation={true} // Prevent automatic following
        // showsTraffic={true} // Show traffic
        // liteMode={true} // Use lite mode for better performance
        
      >
        {/* Hazard markers */}
        {hazards
          .filter(hazard => hazard.location.lat !== undefined && hazard.location.lng !== undefined)
          .map((hazard) => (
            
            <Marker
              key={hazard._id}
              coordinate={{
                latitude: hazard.location.lat,
                longitude: hazard.location.lng,
              }}
              onPress={() => handleHazardPress(hazard)}
              
              
            >
              <View style={[
                styles.hazardMarker,
                { backgroundColor: getHazardColor(hazard.type as Hazard['type']) }
              ]}>
                <Ionicons
                  name={getHazardIcon(hazard.type as Hazard['type'])}
                  size={16}
                  color="white"
                  />
              <Text style={styles.verificationCount}>
                {hazard.verifiedBy.length} ✔
              </Text>
              </View>
                {/* <Text style={styles.verificationCount}>
                  {hazard.verifiedBy.length} ✔
                </Text> */}
            </Marker>
          
          ))}
      </MapView>

      <TouchableOpacity style={styles.toggle} onPress={() => setNearestAlert((prev) => !prev)}>
          <Ionicons name={showNearestAlert ? 'eye' : 'eye-off'}
          color={'white'}
          size={20}
          />
      </TouchableOpacity>

      { showNearestAlert && (
        <NearestHazardAlert
          location={location}
          hazards={hazards.map(hazard => ({
            id: hazard._id,
            type: hazard.type as 'speed_cam' | 'police' | 'accident' | 'danger',
            location: hazard.location,
          }))}
          radius={500}
        />
      )}

      <HazardActionModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onVerify={handleVerifyHazard}
        onDelete={handleDeleteHazard}
        isDeletable={selectedHazard?.verifiedBy.includes(user?.id || '') || false}
      />

      <SpeedLimitBox value={speedLimit} />
      <SpeedTracker speedLimit={speedLimit} />
      <HazardButton onReport={handleReportHazard} />
      <AlertModal
        visible={alert.visible}
        title={alert.title}
        message={alert.message}
        onClose={() => setAlert({ ...alert, visible: false })}
      />

      {/* Recenter Button */}
      <TouchableOpacity style={styles.recenterButton} onPress={handleRecenter}>
        <Ionicons name="locate" size={24} color="white" />
      </TouchableOpacity>
    </View>
  );
}

// Helper functions
const getHazardColor = (type: Hazard['type']) => {
  const colors = {
    speed_cam: 'red',
    police: 'blue',
    accident: 'orange',
    danger:'purple'
  };
  return colors[type];
};

const getHazardIcon = (type: Hazard['type']) => {
  const icons = {
    speed_cam: 'camera',
    police: 'shield',
    accident: 'warning',
    danger:'alert-circle'
  };
  return icons[type];
};

const styles = StyleSheet.create({
  container: {
    // height: Dimensions.get('window').height - 40,
    // width: Dimensions.get('window').width,
    flex:1
  },
  map: {
    width: '100%',
    height: '100%',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hazardMarker: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 2, // Reduce padding to avoid cutting off content
    backgroundColor: 'white', // Add a background color for better visibility
    borderRadius: 5, // Make the marker circular
    borderWidth: 0, // Add a border for better visibility
    borderColor: 'black', // Border color,
    
  },
  hazardMarkerContainer: {
  


  },
  verificationCount: {
    color: 'white', // Change text color for better contrast
    fontWeight: 'bold',
    fontSize: 12, // Adjust font size to fit within the marker
    marginTop: 0, // Add a small margin between the icon and the text
    
    
    
    
  },
  toggle:{
    position: 'absolute',
    bottom: 130,
    right: 30,
    backgroundColor: 'black',
    padding: 10,
    borderRadius: 30,
    elevation: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  recenterButton: {
    position: 'absolute',
    bottom: 140,
    left: 20,
    backgroundColor: 'black',
    padding: 10,
    borderRadius: 30,
    elevation: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
});