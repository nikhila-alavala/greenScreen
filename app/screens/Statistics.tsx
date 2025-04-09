import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Dimensions } from 'react-native';
import { BarChart } from 'react-native-chart-kit';
import { MaterialCommunityIcons } from "@expo/vector-icons";

type SocialMediaPlatform = "YouTube" | "Twitter" | "Facebook" | "LinkedIn" | "Instagram" | "TikTok";

const socialMediaEmissions: Record<SocialMediaPlatform, number> = {
  YouTube: 0.46,
  Twitter: 0.60,
  Facebook: 0.79,
  LinkedIn: 0.71,
  Instagram: 1.05,
  TikTok: 2.63,
};

// Import datasets
const dailyData: Record<SocialMediaPlatform, number> = require('../assets/screen_time_data.json');
const weeklyData: Partial<Record<SocialMediaPlatform, number>> = require('../assets/last_week_data.json');

const socialMediaIcons: Record<SocialMediaPlatform, string> = {
  YouTube: "youtube",
  Twitter: "twitter",
  Facebook: "facebook",
  LinkedIn: "linkedin",
  Instagram: "instagram",
  TikTok: "music-note",
};

const timeFrames = ["Daily", "Weekly", "Monthly", "Yearly"];
const screenWidth = Dimensions.get('window').width;

export default function Statistics() {
  const [selectedTimeFrame, setSelectedTimeFrame] = useState("Daily");

  // Determine which data to use
  const getScreenTimeData = (): Partial<Record<SocialMediaPlatform, number>> => {
    switch (selectedTimeFrame) {
      case "Weekly":
        return weeklyData;
      case "Daily":
      default:
        return dailyData;
    }
  };

  const currentData = getScreenTimeData();
  const data = Object.keys(currentData) as SocialMediaPlatform[];

  const chartData = {
    labels: data,
    datasets: [{
      data: data.map(platform => currentData[platform] ?? 0),
    }],
  };

  const renderHeader = () => (
    <View style={styles.headerRow}>
      <Text style={styles.headerCell}>App Used</Text>
      <Text style={styles.headerCell}>Screen Time</Text>
      <Text style={styles.headerCell}>Carbon Emissions</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.timeFrameContainer}>
        {timeFrames.map((frame) => (
          <TouchableOpacity
            key={frame}
            onPress={() => setSelectedTimeFrame(frame)}
            style={[styles.timeFrameButton, selectedTimeFrame === frame && styles.selectedButton]}
          >
            <Text style={styles.timeFrameText}>{frame}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <BarChart
        data={chartData}
        width={screenWidth + 30}
        height={220}
        chartConfig={{
          backgroundColor: "green",
          backgroundGradientFrom: "green",
          backgroundGradientTo: "green",
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
          barPercentage: 0.5,
          useShadowColorFromDataset: false,
        }}
        verticalLabelRotation={30}
      />

      <View style={styles.tableContainer}>
        <Text style={styles.tableHeader}>App Usage Statistics</Text>
        <FlatList
          data={data}
          keyExtractor={(item) => item}
          ListHeaderComponent={renderHeader}
          contentContainerStyle={styles.flatListContent}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <View style={styles.appCell}>
                <MaterialCommunityIcons name={socialMediaIcons[item]} size={24} color="white" style={styles.icon} />
                <Text style={styles.appText}>{item}</Text>
              </View>
              <Text style={styles.cell}>{currentData[item]} mins</Text>
              <Text style={styles.cell}>
                {(currentData[item]! * (socialMediaEmissions[item] ?? 0)).toFixed(2)} g CO₂
              </Text>
            </View>
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "green",
    padding: 20,
    alignItems: "center",
  },
  timeFrameContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginBottom: 20,
  },
  timeFrameButton: {
    padding: 10,
    backgroundColor: "#4caf50",
    borderRadius: 5,
  },
  selectedButton: {
    backgroundColor: "#2e7d32",
  },
  timeFrameText: {
    color: "white",
    fontWeight: "bold",
  },
  tableContainer: {
    marginTop: 20,
    width: '100%',
  },
  tableHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: 'white',
    textAlign: 'center',
  },
  flatListContent: {
    width: '100%',
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    padding: 10,
  },
  headerCell: {
    flex: 1,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'white',
  },
  row: {
    flexDirection: 'row',
    width: '100%',
    padding: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  cell: {
    flex: 1,
    textAlign: 'center',
    color: 'white',
  },
  appCell: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  icon: {
    marginRight: 8,
  },
  appText: {
    color: 'white',
  },
});







