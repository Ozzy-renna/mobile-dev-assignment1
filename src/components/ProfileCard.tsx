
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import theme from "../theme/theme";

export default function ProfileCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>Ozioma</Text>
      <Text style={styles.description}>
        Software Engineering Student
      </Text>
      <Text style={styles.status}>Active Student</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.lg,
    borderRadius: theme.radius.large,
    marginVertical: theme.spacing.md,
  },
  name: {
    color: theme.colors.text,
    fontSize: theme.fontSize.large,
    fontWeight: "bold",
  },
  description: {
    color: theme.colors.muted,
    fontSize: theme.fontSize.medium,
    marginTop: theme.spacing.sm,
  },
  status: {
    color: theme.colors.success,
    fontSize: theme.fontSize.small,
    marginTop: theme.spacing.md,
  },
});
