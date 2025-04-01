import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet} from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import * as FileSystem from 'expo-file-system';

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

const DAYS_IN_WEEK = 7;
const DAYS_IN_MONTH = 30;
const DAYS_IN_YEAR = 365;

const conversionFactors = {
  "phones": 12.4,  // grams of CO2 needed to charge 1 phone
  "miles": 2.5,  // miles driven by an average gas car per 1 kg of CO2
  "pounds": 1.1,  // pounds of coal burned per 1 kg of CO2
  "homes": 0.0001,  // home's energy usage per 1 kg of CO2 (for 1 year)
  "bags": 0.085,  // bags of trash recycled instead of landfilled
  "trees": 0.017  // 10-year-old trees planted per 1 kg of CO2 saved
} as const;

type ConversionFactorKey = keyof typeof conversionFactors;

export default function CarbonEquivalentsScreen() {
    const [selectedConversion, setSelectedConversion] = useState<ConversionFactorKey>('miles'); // Restrict selectedConversion to the keys of conversionFactors
    const [open, setOpen] = useState(false); // Dropdown open state
    const [items, setItems] = useState([
        { label: 'Phones Charged', value: 'phones' },
        { label: 'Miles Driven', value: 'miles' },
        { label: 'Pounds of Coal Burned', value: 'pounds' },
        { label: 'Home Energy Usage (1 Year)', value: 'homes' },
        { label: 'Bags of Trash Recycled', value: 'bags' },
        { label: '10-Year-Old Trees Planted', value: 'trees' }
    ]);

    // Example screen time per platform in minutes per day
    const screenTimeData: Record<SocialMediaPlatform, number> = {
        YouTube: 60,
        Twitter: 30,
        Facebook: 40,
        LinkedIn: 20,
        Instagram: 50,
        TikTok: 90,
    };

//   const [screenTimeData, setScreenTimeData] = useState<Record<SocialMediaPlatform, number>>({
//     YouTube: 0,
//     Twitter: 0,
//     Facebook: 0,
//     LinkedIn: 0,
//     Instagram: 0,
//     TikTok: 0,
//   });

//   useEffect(() => {
//     const loadScreenTimeData = async () => {
//       try {
//         const fileUri = FileSystem.documentDirectory + 'screen_time_data.json';
//         const fileContents = await FileSystem.readAsStringAsync(fileUri);
//         const data = JSON.parse(fileContents);
//         setScreenTimeData(data);
//       } catch (error) {
//         console.error("Error loading screen time data:", error);
//       }
//     };
//     loadScreenTimeData();
//   }, []);

    const calculateTotalEmissions = (): number => {
        return (Object.keys(screenTimeData) as SocialMediaPlatform[])
        .reduce((total, platform) => total + screenTimeData[platform] * socialMediaEmissions[platform], 0);
    };

    // Function to calculate the CO₂ equivalent in the selected conversion type
    const calculateConversion = (days: number): string => {
        const totalCO2 = calculateTotalEmissions() * days;
    
        // Conversion factor based on the selected conversion type
        const conversionFactor = conversionFactors[selectedConversion];
        
        let result = 0;
        
        if (selectedConversion === 'phones') {
          result = (totalCO2 / 1000) / (conversionFactor / 1000);  // Convert CO2 to kilograms (divide by 1000), then divide by grams per phone charge
        } else {
          result = (totalCO2 / 1000) * conversionFactor;  // Convert CO2 to kilograms (divide by 1000)
        }
    
        return result.toFixed(2);
      };
    
      return (
        <View style={styles.container}>
        {/* Dropdown for CO2 conversion type */}
        <Text style={styles.label}>Select CO2 Conversion</Text>
        <DropDownPicker
          open={open}
          value={selectedConversion}
          items={items}
          setOpen={setOpen}
          setValue={setSelectedConversion}
          setItems={setItems}
          style={styles.dropdown}
          containerStyle={styles.dropdownContainer}
          labelStyle={styles.dropdownLabel}
        />
    
          <View style={styles.boxContainer}>
            <View style={styles.box}>
              <Text style={styles.header}>Daily Usage</Text>
              <Text>{calculateConversion(1)} {selectedConversion}</Text>
            </View>
            <View style={styles.box}>
              <Text style={styles.header}>Weekly Usage</Text>
              <Text>{calculateConversion(DAYS_IN_WEEK)} {selectedConversion}</Text>
            </View>
            <View style={styles.box}>
              <Text style={styles.header}>Monthly Usage</Text>
              <Text>{calculateConversion(DAYS_IN_MONTH)} {selectedConversion}</Text>
            </View>
            <View style={styles.box}>
              <Text style={styles.header}>Yearly </Text>
              <Text>{calculateConversion(DAYS_IN_YEAR)} {selectedConversion}</Text>
            </View>
          </View>
        </View>
      );
    }
    
    const styles = StyleSheet.create({
      container: {
        flex: 1,
        justifyContent: 'flex-start', // Align content at the top
        alignItems: 'center',
        backgroundColor: 'green',
        padding: 20,
      },
      label: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 10, // Adjusted space between label and the dropdown
      },
      dropdownContainer: {
        width: '80%',
        borderColor: 'white',
        marginBottom: 20, // Space between Dropdown and Boxes
      },
      dropdown: {
        backgroundColor: 'white',  // Set background to transparent
        borderColor: 'white',  // Set the border color to white
        borderWidth: 1,  // Optional: adds border width
        borderRadius: 5,
      },
      dropdownList: {
        backgroundColor: 'transparent',  // Keeps dropdown items with white background
        marginTop: 10,
      },
      dropdownLabel: {
        fontSize: 18,
        fontWeight: 'bold',
        backgroundColor: 'transparent'
      },
      boxContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        width: '100%',
      },
      box: {
        width: '45%',
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',  // Centers content horizontally
        justifyContent: 'center',  // Centers content vertically
        marginBottom: 10,
      },
      header: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5,
        textAlign: 'center', // Ensures text is centered
      },
    });