import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Alert } from 'react-native';

export default function App() {
  // Zustände für die Eingaben und das adaptive Design
  const [heartRate, setHeartRate] = useState('75');
  const [text, setText] = useState('');
  const [currentEmotion, setCurrentEmotion] = useState('Neutral');
  const [bgColor, setBgColor] = useState('#2196F3'); // Standard: Blau

  const sendDataToBackend = async () => {
    try {
      // Ersetze localhost durch deine lokale IP-Adresse, wenn du auf dem echten Handy testest
      const response = await fetch('http://192.168.17.101:8000/analyze-dummy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          heart_rate: parseInt(heartRate) || 70,
          text_input: text,
        }),
      });
      
      const data = await response.json();
      
      // Hier passiert die adaptive UI-Anpassung basierend auf der Antwort!
      setCurrentEmotion(data.emotion);
      setBgColor(data.ui_params.background_color);
      
    } catch (error) {
      Alert.alert("Fehler", "Backend nicht erreichbar. Läuft der Uvicorn-Server?");
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <Text style={styles.title}>Sorvi - Basis-Funktionalität</Text>
      <Text style={styles.subtitle}>Aktueller Zustand: {currentEmotion.toUpperCase()}</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Simulierte Herzfrequenz (BPM):</Text>
        <TextInput 
          style={styles.input}
          keyboardType="numeric"
          value={heartRate}
          onChangeText={setHeartRate}
        />

        <Text style={styles.label}>Wie fühlst du dich? (Text-Dummy):</Text>
        <TextInput 
          style={styles.input}
          placeholder="z.B. Mir geht es gut"
          value={text}
          onChangeText={setText}
        />

        <Button title="Zustand an Sorvi senden" onPress={sendDataToBackend} color="#333" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 5 },
  subtitle: { fontSize: 18, color: '#fff', marginBottom: 30, fontWeight: '600' },
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 10, width: '100%', elevation: 3 },
  label: { fontSize: 14, marginBottom: 5, fontWeight: 'bold', color: '#333' },
  input: { borderBottomWidth: 1, borderBottomColor: '#ccc', marginBottom: 20, padding: 5, fontSize: 16 }
});