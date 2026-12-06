
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import theme from "../theme/theme";

export default function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Back!</Text>
      <Text style={styles.subtitle}>Your dashboard</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.lg,
    borderRadius: theme.radius.medium,
  },
  title: {
    color: theme.colors.white,
    fontSize: theme.fontSize.heading,
    fontWeight: "bold",
  },
  subtitle: {
    color: theme.colors.white,
    fontSize: theme.fontSize.small,
    marginTop: theme.spacing.xs,
  },
});
