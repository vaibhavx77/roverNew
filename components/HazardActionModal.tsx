import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type HazardActionModalProps = {
  visible: boolean;
  onClose: () => void;
  onVerify: () => void;
  onDelete: () => void;
  isDeletable: boolean;
};

export default function HazardActionModal({
  visible,
  onClose,
  onVerify,
  onDelete,
  isDeletable,
}: HazardActionModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Hazard Actions</Text>

          <TouchableOpacity style={styles.actionButton} onPress={onVerify}>
            <Ionicons name="checkmark-circle" size={20} color="green" />
            <Text style={styles.actionText}>Verify Hazard</Text>
          </TouchableOpacity>

          {isDeletable && (
            <TouchableOpacity style={styles.actionButton} onPress={onDelete}>
              <Ionicons name="trash" size={20} color="red" />
              <Text style={styles.actionText}>Delete Hazard</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    elevation: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#f0f0f0',
    borderRadius: 5,
    marginBottom: 10,
    width: '100%',
  },
  actionText: {
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
  },
  cancelButton: {
    marginTop: 10,
  },
  cancelText: {
    fontSize: 16,
    color: 'blue',
  },
});