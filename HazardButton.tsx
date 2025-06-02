import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Modal, Text, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

const hazardTypes = [
  { type: 'speed_cam', label: 'Speed Camera', icon: 'camera' },
  { type: 'police', label: 'Police', icon: 'shield' },
  { type: 'accident', label: 'Accident', icon: 'warning' },
  { type: 'danger', label: 'Danger', icon: 'alert-circle' },
];

export default function HazardButton({ onReport }: { onReport: (type: string) => void }) {
  const [modalVisible, setModalVisible] = useState(false);

  const handleSelectHazard = (type: string) => {
    setModalVisible(false);
    onReport(type);
  };

  return (
    <>
      <TouchableOpacity
        style={styles.container}
        onPress={() => setModalVisible(true)}
      >
        <MaterialCommunityIcons name="shield-alert" size={24} color="black" />
        {/* <Ionicons name="alert" size={28} color="white" /> */}
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>Select Hazard Type</Text>
          <FlatList
            data={hazardTypes}
            keyExtractor={(item) => item.type}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.hazardOption}
                onPress={() => handleSelectHazard(item.type)}
              >
                <Ionicons name={item.icon} size={24} color="black" />
                <Text style={styles.hazardLabel}>{item.label}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 60,
    right: 20,
    backgroundColor: 'white',
    width: 60,
    height: 60,
    borderRadius: 30,
    borderColor:'black',
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    color: 'white',
  },
  hazardOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: 'white',
    marginVertical: 5,
    borderRadius: 5,
    width: 200,
  },
  hazardLabel: {
    marginLeft: 10,
    fontSize: 16,
  },
});