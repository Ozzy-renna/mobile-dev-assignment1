
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  FlatList,
  StyleSheet,
  Pressable,
} from "react-native";

const data = Array.from({ length: 1000 }, (_, index) => ({
  id: String(index + 1),
  title: `List Item ${index + 1}`,
}));

export default function ListPerformance() {
  const [mode, setMode] = useState<"scroll" | "flat">("flat");

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>List Performance Test</Text>
      <Text style={styles.subtitle}>1,000 items comparison</Text>

      <View style={styles.buttons}>
        <Pressable
          style={[styles.button, mode === "scroll" && styles.active]}
          onPress={() => setMode("scroll")}
        >
          <Text style={styles.buttonText}>ScrollView</Text>
        </Pressable>

        <Pressable
          style={[styles.button, mode === "flat" && styles.active]}
          onPress={() => setMode("flat")}
        >
          <Text style={styles.buttonText}>FlatList</Text>
        </Pressable>
      </View>

      <Text style={styles.status}>
        Currently using: {mode === "flat" ? "FlatList" : "ScrollView"}
      </Text>

      {mode === "scroll" ? (
        <ScrollView>
          {data.map((item) => (
            <View key={item.id} style={styles.item}>
              <Text>{item.title}</Text>
            </View>
          ))}
        </ScrollView>
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text>{item.title}</Text>
            </View>
          )}
          initialNumToRender={15}
          maxToRenderPerBatch={15}
          windowSize={5}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F6FA",
    padding: 16,
    paddingTop: 55,
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#777",
    marginTop: 5,
    marginBottom: 20,
  },
  buttons: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 15,
  },
  button: {
    flex: 1,
    padding: 13,
    backgroundColor: "#DDD",
    borderRadius: 8,
    alignItems: "center",
  },
  active: {
    backgroundColor: "#3157D5",
  },
  buttonText: {
    color: "#111",
    fontWeight: "600",
  },
  status: {
    marginBottom: 12,
    fontWeight: "600",
  },
  item: {
    backgroundColor: "white",
    padding: 18,
    marginBottom: 8,
    borderRadius: 8,
  },
});
