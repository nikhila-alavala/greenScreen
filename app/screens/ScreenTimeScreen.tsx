import React, { useState, useEffect } from 'react';
import { PieChart } from 'react-native-chart-kit';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import * as FileSystem from 'expo-file-system';
import { Asset } from 'expo-asset';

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
// const screenTimeData: Record<SocialMediaPlatform, number> = {
//   YouTube: 60,   // 1 hour
//   Twitter: 30,
//   Facebook: 40,
//   LinkedIn: 20,
//   Instagram: 50,
//   TikTok: 90,
// };

const screenTimeData: Record<SocialMediaPlatform, number> = require('../assets/screen_time_data.json');


console.log(screenTimeData);










const totalMinutes = Object.values(screenTimeData).reduce((total, minutes) => total + minutes, 0);

// Convert to hours (round to 2 decimal places)
const totalHours = (totalMinutes / 60).toFixed(2);

//Temporary constant that represents "last week's" screen time data
const lastWeekScreenTimeData: Record<SocialMediaPlatform, number> = {
  YouTube: 50,  
  Twitter: 40,
  Facebook: 35,
  LinkedIn: 25,
  Instagram: 60,
  TikTok: 100,
};

const CO2_PER_PHONE_CHARGE = 12.4; // grams of CO₂ to charge a smartphone 
const POWER_CONSUMPTION_PER_MIN = 3; //how much wattage is consumed per minute for smartphone (Sai found this from web, can change if needed)

export default function ScreenTimeScreen() {
  const [screenTimeGoal, setScreenTimeGoal] = useState(2); // Default 2 hours
  const [alertShown, setAlertShown] = useState(false);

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
  
  // Function to calculate saved energy 
  const calculateSavedEnergy = (): string => {
    const lastWeekEnergyUsed = (Object.keys(lastWeekScreenTimeData) as SocialMediaPlatform[])
    .reduce((total, platform) => total + lastWeekScreenTimeData[platform] * POWER_CONSUMPTION_PER_MIN, 0);
    const currentEnergyUsed = (Object.keys(screenTimeData) as SocialMediaPlatform[])
    .reduce((total, platform) => total + screenTimeData[platform] * POWER_CONSUMPTION_PER_MIN, 0);
    // Calculate energy saved (ensure non-negative values)
    const energySaved = Math.max(lastWeekEnergyUsed - currentEnergyUsed, 0);
    return (energySaved / 60).toFixed(1); // Convert watt-minutes to watt-hours (Wh)
  };

  //Function to calculate weekly emission trend (currently uses a placeholder for last week's data)
  const calculateWeeklyEmissionsTrend = (): string => {
    const lastWeekEmissions = (Object.keys(lastWeekScreenTimeData) as SocialMediaPlatform[])
      .reduce((total, platform) => total + lastWeekScreenTimeData[platform] * socialMediaEmissions[platform], 0);
    const currentEmissions = calculateTotalEmissions();
    const percentageChange = ((currentEmissions - lastWeekEmissions) / lastWeekEmissions) * 100;
    return `${percentageChange > 0 ? "+" : ""}${percentageChange.toFixed(1)}%`;
  };

  // Show alert when goal reaches or exceeds 4 hours
  useEffect(() => {
    const totalCO2 = calculateTotalEmissions();
    if (totalCO2 >= (CO2_PER_PHONE_CHARGE * 20) && !alertShown) {
      Alert.alert(
        "High Usage",
        `Your screen time usage is equivalent to charging ${calculatePhonesCharged()} phones!`
      );
      setAlertShown(true);
    }

    if (totalCO2 < (CO2_PER_PHONE_CHARGE * 20)) {
      setAlertShown(false);
    }
  }, [screenTimeGoal]);

  const increaseGoal = () => setScreenTimeGoal(prev => prev + 1);
  const decreaseGoal = () => setScreenTimeGoal(prev => (prev > 0 ? prev - 1 : 0));

  const pieData = (Object.keys(screenTimeData) as SocialMediaPlatform[]).map(platform => ({
    name: `mins - ${platform}`,  // Show platform name only
    population: screenTimeData[platform],  // Keep the screen time in minutes
    color: platform === "YouTube" ? "#2E8B57" :       
           platform === "Twitter" ? "#32CD32" :       
           platform === "Facebook" ?  "#ADFF2F" :      
           platform === "Instagram" ? "#8FBC8F" :    
           platform === "TikTok" ?  "#006400" : "#00FF00",
    legendFontColor: "#000000", // Optional, customize the legend color
    legendFontSize: 11, // Optional, remove the legend text
  })).sort((a, b) => b.population - a.population); // Sort by descending order

  return (
    <View style={styles.container}>
      {/* Pie Chart at the top */}
      <View style={styles.pieChartContainer}>
        <Text style={styles.label}>Total Time Spent: {totalHours} hours</Text>
        <PieChart
          data={pieData}
          width={400}
          height={280}
          chartConfig={{
            backgroundColor: "white",
            backgroundGradientFrom: "#fff",
            backgroundGradientTo: "#fff",
            decimalPlaces: 1,
            color: (opacity = 1) => `rgba(234, 65, 244, ${opacity})`,
            style: {
              marginVertical: 0,
              borderRadius: 0,
            },
          }}
          accessor="population"
          backgroundColor="transparent"
          paddingLeft="20"
          absolute
        />
      </View>

      {/* Other components below */}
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
          <Text style={styles.value}>{calculateWeeklyEmissionsTrend()}</Text>
        </View>
        <View style={styles.box}>
          <Text style={styles.label}>Saved Energy</Text>
          <Text style={styles.value}>{calculateSavedEnergy()} hours</Text>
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
    justifyContent: 'flex-start', // Align all components at the top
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
  pieChartContainer: {
    marginTop: 0,  // Set to 0 or smaller value to move the chart closer to the top
    justifyContent: 'center',
    alignItems: 'center',
  }
});
