import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function App() {
  const [age, setAge] = useState('');

  const calculateLimits = () => {
    const ageNumber = Number(age);
    
    if (isNaN(ageNumber) || ageNumber < 1 || ageNumber > 99) {
      return { lower: 0, upper: 0 };
    }
    
    const base = 220 - ageNumber;
    return {
      lower: Math.round(base * 0.65),
      upper: Math.round(base * 0.85)
    };
  };

  const limits = calculateLimits();

  return (
    <View style={styles.container}>
      {}
      <Text style={styles.title}>Heart Rate Limits Calculator</Text>
      
      {}
      <TextInput
        style={styles.input}
        value={age}
        onChangeText={setAge}
        placeholder="Enter your age"
        keyboardType="numeric"
      />
      
      {}
      <View style={styles.result}>
        <Text style={styles.resultText}>
          Lower Limit: {limits.lower}
        </Text>
        <Text style={styles.resultText}>
          Upper Limit: {limits.upper}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  input: {
    width: '80%',
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    fontSize: 18,
    backgroundColor: 'white',
    marginBottom: 20,
  },
  result: {
    marginTop: 20,
    alignItems: 'center',
  },
  resultText: {
    fontSize: 18,
    margin: 5,
  },
});