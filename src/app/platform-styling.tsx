
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Platform,
} from "react-native";

export default function PlatformStyling() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Platform Styling</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Premium Card</Text>
        <Text style={styles.description}>
          This card uses platform-specific shadow styling.
        </Text>

        <Text style={styles.platform}>
          Running on: {Platform.OS.toUpperCase()}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F5F9",
    padding: 20,
    paddingTop: 65,
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
  },
  card: {
    backgroundColor: "white",
    padding: 25,
    borderRadius: 15,

    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: {
          width: 0,
          height: 5,
        },
        shadowOpacity: 0.2,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
      default: {},
    }),
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  description: {
    color: "#777",
    marginTop: 10,
    lineHeight: 22,
  },
  platform: {
    marginTop: 20,
    color: "#3157D5",
    fontWeight: "bold",
  },
});
