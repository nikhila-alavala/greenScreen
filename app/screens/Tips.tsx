import React, { useState } from "react";
import { Wifi, Video, Smartphone, Sun, Moon, Battery, Leaf } from "lucide-react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const Tips = () => {
  const [tip, setTip] = useState<{ title: string; description: string } | null>(null);

  const handleIconClick = (newTip: { title: string; description: string }) => {
    setTip(newTip);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Click an Icon for a Tip!</Text>

      <View style={styles.grid}>
        <View style={styles.box}>
          <TouchableOpacity
            onPress={() =>
              handleIconClick({
                title: "Adjust Screen Brightness",
                description:
                  "Lowering your screen brightness or enabling dark mode can reduce energy usage, especially on OLED screens.",
              })
            }
          >
            <Sun size={50} color="orange" />
          </TouchableOpacity>
        </View>

        <View style={styles.box}>
          <TouchableOpacity
            onPress={() =>
              handleIconClick({
                title: "Limit Background App Usage",
                description:
                  "Close social media apps when not in use to prevent them from running in the background and consuming power.",
              })
            }
          >
            <Smartphone size={50} color="gray" />
          </TouchableOpacity>
        </View>

        <View style={styles.box}>
          <TouchableOpacity
            onPress={() =>
              handleIconClick({
                title: "Optimize Video Settings",
                description:
                  "Streaming in lower resolutions (e.g., 720p instead of 1080p) can save bandwidth and reduce device power consumption.",
              })
            }
          >
            <Video size={50} color="purple" />
          </TouchableOpacity>
        </View>

        <View style={styles.box}>
          <TouchableOpacity
            onPress={() =>
              handleIconClick({
                title: "Use Wi-Fi Instead of Mobile Data",
                description:
                  "Wi-Fi generally consumes less power than cellular data, extending battery life and reducing network strain.",
              })
            }
          >
            <Wifi size={50} color="blue" />
          </TouchableOpacity>
        </View>

        {/* New Tips */}
        <View style={styles.box}>
          <TouchableOpacity
            onPress={() =>
              handleIconClick({
                title: "Enable Battery Saver Mode",
                description:
                  "Most devices have a battery saver mode that limits background activity and optimizes performance for efficiency.",
              })
            }
          >
            <Battery size={50} color="orange" />
          </TouchableOpacity>
        </View>

        <View style={styles.box}>
          <TouchableOpacity
            onPress={() =>
              handleIconClick({
                title: "Schedule Screen-Free Time",
                description:
                  "Taking breaks from social media not only reduces energy use but also improves mental well-being.",
              })
            }
          >
            <Leaf size={50} color="green" />
          </TouchableOpacity>
        </View>
      </View>

      {tip && (
        <View style={styles.tipContainer}>
          <Text style={styles.tipTitle}>{tip.title}</Text>
          <Text style={styles.tipDescription}>{tip.description}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    backgroundColor: "green",
    padding: 20,
  },
  title: {
    fontSize: 20,
    marginBottom: 20,
    fontWeight: "bold",
    color: "white",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    width: "90%",
  },
  box: {
    width: "45%",
    height: 100,
    backgroundColor: "white",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
    padding: 10,
  },
  tipContainer: {
    marginTop: 20,
    padding: 20,
    backgroundColor: "white",
    borderRadius: 10,
    width: "80%",
    alignItems: "center",
  },
  tipTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "green",
  },
  tipDescription: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
  },
});

export default Tips;
