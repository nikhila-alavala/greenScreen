import React, { useState } from 'react';
import { TextInput, View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function ScreenTimeScreen() {
  const [screenTimeGoal, setScreenTimeGoal] = useState(2);

  const increaseGoal = () => {
    setScreenTimeGoal(prev => prev + 1);
  };

  const decreaseGoal = () => {
    if (screenTimeGoal > 0) {
      setScreenTimeGoal(prev => prev - 1);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        <View style={styles.box}>
          <Text style={styles.label}>Screentime Goal</Text>
          <View style={styles.row}>
            <TouchableOpacity onPress={decreaseGoal} style={styles.button}>
              <Text style={styles.buttonText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.input}>{screenTimeGoal}</Text>
            <TouchableOpacity onPress={increaseGoal} style={styles.button}>
              <Text style={styles.buttonText}>+</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.unit}>hours</Text>
        </View>
        <View style={styles.box}>
          <Text style={styles.label}>Weekly Emissions Trend</Text>
          <Text style={styles.value}>15% more</Text>
        </View>
        <View style={styles.box}>
          <Text style={styles.label}>Saved Energy</Text>
          <Text style={styles.value}>45 hours</Text>
        </View>
        <View style={styles.box}>
          <Text style={styles.label}>Carbon Equivalents</Text>
          <Text style={styles.value}>32.3 phones</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'green',
    padding: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: '90%',
  },
  box: {
    width: '45%',
    height: 150,
    backgroundColor: 'white',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    marginBottom: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 5,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  button: {
    backgroundColor: 'gray',
    padding: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
  buttonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  input: {
    fontSize: 30,
    fontWeight: 'bold',
    color: 'black',
    textAlign: 'center',
  },
  unit: {
    fontSize: 16,
    color: 'gray',
    marginTop: 5,
  },
  value: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'black',
  },
});