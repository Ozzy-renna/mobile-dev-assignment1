
import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
} from "react-native";

const images = [
  {
    id: "1",
    title: "Renewable Energy",
    description: "Exploring sustainable energy sources.",
    source: require("../../assets/images/windmill.png"),
  },
  {
    id: "2",
    title: "Power Generation",
    description: "Understanding modern power plants.",
    source: require("../../assets/images/factory.png"),
  },
  {
    id: "3",
    title: "Green House",
    description: "Understanding Green house effect",
    source: require("../../assets/images/solar.png"),
  },
  {
    id: "4",
    title: "Large Scale Solar anels",
    description: "Exploring how the sun produces a large amount of energy",
    source: require("../../assets/images/industry.png"),
  },
  {
    id: "5",
    title: "Solar Energy",
    description: "Understanding how sun produces energy",
    source: require("../../assets/images/house.png"),
  },
];

export default function FlexboxLayout() {
  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          Energy Insights
        </Text>
        <Text style={styles.headerSubtitle}>
          Discover the future of energy
        </Text>
      </View>

      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionTitle}>
          Our Energy Projects
        </Text>

        <Text style={styles.sectionDescription}>
          Explore different energy sources and power
          generation projects.
        </Text>

        {images.map((item) => (
          <View key={item.id} style={styles.card}>

            {item.source ? (
              <Image
                source={item.source}
                style={styles.image}
                resizeMode="cover"
              />
            ) : (
              <View style={styles.placeholder}>
                <Text style={styles.placeholderIcon}>+</Text>
                <Text style={styles.placeholderText}>
                  Image {item.id} goes here
                </Text>
              </View>
            )}

            <View style={styles.cardInfo}>
              <Text style={styles.cardTitle}>
                {item.title}
              </Text>

              <Text style={styles.cardDescription}>
                {item.description}
              </Text>
            </View>

          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerItem}>Home</Text>
        <Text style={styles.footerItem}>Projects</Text>
        <Text style={styles.footerItem}>About</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F8",
  },


  header: {
    backgroundColor: "#153B35",
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 25,
  },

  headerTitle: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  headerSubtitle: {
    fontSize: 14,
    color: "#D5E6DF",
    marginTop: 6,
  },

  
  body: {
    flex: 1,
  },

  bodyContent: {
    padding: 16,
    paddingBottom: 25,
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#153B35",
    marginBottom: 7,
  },

  sectionDescription: {
    fontSize: 14,
    color: "#777777",
    marginBottom: 18,
    lineHeight: 21,
  },

  
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    marginBottom: 18,
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: 190,
  },

  cardInfo: {
    padding: 15,
  },

  cardTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#222222",
  },

  cardDescription: {
    fontSize: 13,
    color: "#777777",
    marginTop: 6,
  },

 
  placeholder: {
    height: 190,
    backgroundColor: "#E1E9E5",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#B7C9BF",
    borderStyle: "dashed",
  },

  placeholderIcon: {
    fontSize: 35,
    color: "#477568",
  },

  placeholderText: {
    color: "#477568",
    fontSize: 13,
    marginTop: 5,
  },

  
  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#153B35",
    paddingVertical: 19,
  },

  footerItem: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
});
