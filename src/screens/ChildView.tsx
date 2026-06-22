import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useBleStore } from '../store/useBleStore';

export default function ChildView() {
  const { pressure, tremor, status } = useBleStore();

  let graphicContent = '😊';
  let message = 'Great Job! Keep writing.';
  let bgColor = '#E8F5E9'; // Light green
  let msgColor = '#2E7D32';

  if (status !== 'Connected') {
    graphicContent = '🔌';
    message = 'Please connect your pen.';
    bgColor = '#EEEEEE';
    msgColor = '#757575';
  } else if (pressure > 3000) {
    graphicContent = '🎈';
    message = 'Gentle hands! Relax your grip.';
    bgColor = '#FFF3E0'; // Orange
    msgColor = '#E65100';
  } else if (tremor > 16000) {
    graphicContent = '🌬️';
    message = 'Take a deep breath...';
    bgColor = '#E3F2FD'; // Blue
    msgColor = '#1565C0';
  }

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <Text style={styles.graphic}>{graphicContent}</Text>
      <Text style={[styles.message, { color: msgColor }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  graphic: { fontSize: 100, marginBottom: 20 },
  message: { fontSize: 24, fontWeight: 'bold', textAlign: 'center' }
});