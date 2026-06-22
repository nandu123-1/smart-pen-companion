import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useBleStore } from '../store/useBleStore';

export default function ConnectionHub() {
  const { status, connectAndStartListening, disconnect } = useBleStore();

  // Cleanup on major unmounts to prevent memory leaks
  useEffect(() => {
    return () => {
      // Disconnect if app gets killed
      // (Optional depending on background behavior preferences)
    };
  }, []);

  const getStatusColor = () => {
    switch (status) {
      case 'Connected': return '#4CAF50';
      case 'Connecting': 
      case 'Scanning': return '#FFC107';
      default: return '#F44336';
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Smart Pen Hub</Text>
      
      <View style={styles.statusBox}>
        <View style={[styles.indicator, { backgroundColor: getStatusColor() }]} />
        <Text style={styles.statusText}>{status}</Text>
      </View>

      {status === 'Disconnected' ? (
        <TouchableOpacity style={styles.button} onPress={connectAndStartListening}>
          <Text style={styles.buttonText}>Scan & Connect</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={[styles.button, styles.disconnectBtn]} onPress={disconnect}>
          <Text style={styles.buttonText}>Disconnect</Text>
        </TouchableOpacity>
      )}

      {(status === 'Scanning' || status === 'Connecting') && (
        <ActivityIndicator size="large" color="#0000ff" style={{ marginTop: 20 }} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F5FCFF' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 30 },
  statusBox: { flexDirection: 'row', alignItems: 'center', marginBottom: 40 },
  indicator: { width: 15, height: 15, borderRadius: 7.5, marginRight: 10 },
  statusText: { fontSize: 18 },
  button: { backgroundColor: '#2196F3', paddingHorizontal: 30, paddingVertical: 15, borderRadius: 25 },
  disconnectBtn: { backgroundColor: '#F44336' },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});