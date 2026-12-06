
import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";
import theme from "../theme/theme";

export default function ActionButton() {
  return (
    <Pressable style={styles.button}>
      <Text style={styles.buttonText}>Get Started</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.md,
    borderRadius: theme.radius.medium,
    alignItems: "center",
  },
  buttonText: {
    color: theme.colors.white,
    fontSize: theme.fontSize.medium,
    fontWeight: "bold",
  },
});
