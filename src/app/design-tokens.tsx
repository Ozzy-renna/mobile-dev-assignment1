
import React from "react";
import { View, StyleSheet } from "react-native";

import Header from "../components/Header";
import ProfileCard from "../components/ProfileCard";
import ActionButton from "../components/ActionButton";
import theme from "../theme/theme";

export default function DesignTokens() {
  return (
    <View style={styles.container}>
      <Header />
      <ProfileCard />
      <ActionButton />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.md,
    paddingTop: 60,
  },
});
