import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

// Define a type for social media platforms
type SocialMediaPlatform = "YouTube" | "Twitter" | "Facebook" | "LinkedIn" | "Instagram" | "TikTok";

// Define CO₂ emissions per minute for each platform
const socialMediaEmissions: Record<SocialMediaPlatform, number> = {
  YouTube: 0.46,
  Twitter: 0.60,
  Facebook: 0.79,
  LinkedIn: 0.71,
  Instagram: 1.05,
  TikTok: 2.63,
};

// Example screen time per platform in minutes
const screenTimeData: Record<SocialMediaPlatform, number> = {
  YouTube: 60,   // 1 hour
  Twitter: 30,
  Facebook: 40,
  LinkedIn: 20,
  Instagram: 50,
  TikTok: 90,
};

const CO2_PER_PHONE_CHARGE = 12.4; // grams of CO₂ to charge a smartphone 

export default function ScreenTimeScreen() {
  const [screenTimeGoal, setScreenTimeGoal] = useState(2); // Default 2 hours

  // Function to calculate total CO₂ emissions
  const calculateTotalEmissions = (): number => {
    return (Object.keys(screenTimeData) as SocialMediaPlatform[])
      .reduce((total, platform) => total + screenTimeData[platform] * socialMediaEmissions[platform], 0);
  };

  // Function to calculate phones charged
  const calculatePhonesCharged = (): string => {
    const totalCO2 = calculateTotalEmissions();
    return (totalCO2 / CO2_PER_PHONE_CHARGE).toFixed(1); // One decimal place
  };

  const increaseGoal = () => setScreenTimeGoal(prev => prev + 1);
  const decreaseGoal = () => setScreenTimeGoal(prev => (prev > 0 ? prev - 1 : 0));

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
          <Text style={styles.value}>{calculatePhonesCharged()} phones</Text>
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
  