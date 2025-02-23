import { Text, View, Image, StyleSheet } from 'react-native';

export default function Index() {
  return (
    <View style={styles.container}>
      {/* Adding the image */}
      <Image
        source={require('../assets/images/logo.jpg')} // Replace with your image URL
        style={styles.image}
      />
      
      
      {/* Text */}
      <Text style={styles.text}>Green Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'green',
    marginTop: 0, // Set the background to green
  },
  text: {
    color: 'white', // Make text white
    fontSize: 35,
    marginTop: 20, // Adds some space above the text
  },
  image: {
    width: 150, // Set the width of the image
    height: 100, // Set the height of the image
    borderRadius: 100, // Optional: Makes the image circular
  },
});