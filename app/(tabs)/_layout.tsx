import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs 
      screenOptions={{
        tabBarShowLabel: false,
        headerShown: false,
        tabBarActiveTintColor: "black",
        tabBarInactiveTintColor: "grey",
        tabBarStyle: {
          backgroundColor: 'white',
          elevation: 0,
          paddingBottom: 8,
          height: 40,
          // position: 'absolute',
          borderTopWidth: 0
        }
      }}>
      <Tabs.Screen 
        name="index"  // Changed from 'map'
        options={{
          tabBarIcon: ({ size, color }) => (
            <Ionicons name="map" size={20} color={color}/>
          )
        }}
      />
      <Tabs.Screen 
        name="profile"  // Changed from 'map'
        options={{
          tabBarIcon: ({ size, color }) => (
            <Ionicons name="person-circle" size={size} color={color}/>
          )
        }}
      />
    </Tabs>
  );
}