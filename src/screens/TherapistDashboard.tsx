import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { useBleStore } from '../store/useBleStore';

const screenWidth = Dimensions.get('window').width;

export default function TherapistDashboard() {
  const { pressure, tremor, interventions, status } = useBleStore();
  
  // Maintain local history arrays for charting (up to 20 data points)
  const [pressureHistory, setPressureHistory] = useState<number[]>(Array(20).fill(0));
  const [tremorHistory, setTremorHistory] = useState<number[]>(Array(20).fill(0));

  useEffect(() => {
    if (status === 'Connected') {
      setPressureHistory(prev => [...prev.slice(1), pressure]);
      setTremorHistory(prev => [...prev.slice(1), tremor]);
    }
  }, [pressure, tremor, status]);

  const chartConfig = {
    backgroundColor: '#ffffff',
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    propsForDots: { r: '2', strokeWidth: '0' },
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Session Overview</Text>
        <Text style={styles.cardData}>Status: {status}</Text>
        <Text style={styles.cardData}>Intervention Thresholds Crossed: {interventions}</Text>
      </View>

      <Text style={styles.chartTitle}>Grip Pressure (0 - 4000)</Text>
      <LineChart
        data={{ labels: [], datasets: [{ data: pressureHistory }] }}
        width={screenWidth - 40}
        height={200}
        chartConfig={{ ...chartConfig, color: (o = 1) => `rgba(255, 99, 132, ${o})` }}
        bezier
        style={styles.chart}
        withDots={false}
      />

      <Text style={styles.chartTitle}>Tremor Speed (0 - 20000)</Text>
      <LineChart
        data={{ labels: [], datasets: [{ data: tremorHistory }] }}
        width={screenWidth - 40}
        height={200}
        chartConfig={{ ...chartConfig, color: (o = 1) => `rgba(54, 162, 235, ${o})` }}
        bezier
        style={styles.chart}
        withDots={false}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f2f5', padding: 20 },
  card: { backgroundColor: 'white', padding: 20, borderRadius: 10, marginBottom: 20, elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  cardData: { fontSize: 16, marginBottom: 5 },
  chartTitle: { fontSize: 16, fontWeight: 'bold', marginLeft: 10, marginBottom: 5, marginTop: 10 },
  chart: { marginVertical: 8, borderRadius: 10 }
});