
import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Link } from "expo-router";

const assignments = [
  { title: "1. List Performance", route: "/list-performance" },
  { title: "2. Flexbox Layout", route: "/flexbox-layout" },
  { title: "3. Platform Styling", route: "/platform-styling" },
  { title: "4. Design Token System", route: "/design-tokens" },
];

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>React Native Assignments</Text>
      <Text style={styles.subtitle}>
        Select an assignment to explore.
      </Text>

      {assignments.map((item) => (
        <Link key={item.route} href={item.route as any} asChild>
          <Pressable style={styles.card}>
            <Text style={styles.cardText}>{item.title}</Text>
            <Text style={styles.arrow}>→</Text>
          </Pressable>
        </Link>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F5F9",
    padding: 20,
    paddingTop: 70,
  },
  heading: {
    fontSize: 25,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#777",
    marginTop: 8,
    marginBottom: 30,
  },
  card: {
    backgroundColor: "white",
    padding: 22,
    borderRadius: 12,
    marginBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardText: {
    fontSize: 16,
    fontWeight: "600",
  },
  arrow: {
    fontSize: 22,
    color: "#3157D5",
  },
});

