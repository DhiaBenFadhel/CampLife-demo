import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Modal,
  Button,
  ScrollView,
} from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";

export default function App() {
  const [selectedSpot, setSelectedSpot] = useState(null);

  const spots = [
    {
      id: 1,
      name: "Cap Serrat Forest",
      latitude: 37.166,
      longitude: 9.216,
      location: "Bizerte",
      description: "Coastal forest with hiking trails and sea view.",
      fireRisk: "Low",
      humidity: "60%",
      temp: "25°C",
    },
    {
      id: 2,
      name: "Sejnane Hills Camp",
      latitude: 37.058,
      longitude: 9.238,
      location: "Sejnane - Bizerte",
      description: "Peaceful forest hills ideal for camping.",
      fireRisk: "Medium",
      humidity: "52%",
      temp: "22°C",
    },
    {
      id: 3,
      name: "Ichkeul National Park",
      latitude: 37.165,
      longitude: 9.673,
      location: "Bizerte",
      description: "UNESCO lake reserve with wildlife and camping areas.",
      fireRisk: "Low",
      humidity: "70%",
      temp: "21°C",
    },
    {
      id: 4,
      name: "Mateur Forest Zone",
      latitude: 37.04,
      longitude: 9.666,
      location: "Mateur - Bizerte",
      description: "Dense forest area with calm camping spots.",
      fireRisk: "Medium",
      humidity: "55%",
      temp: "23°C",
    },
    {
      id: 5,
      name: "Ras Angela Coastal Camp",
      latitude: 37.349,
      longitude: 9.753,
      location: "Bizerte North",
      description: "Northernmost point of Africa with wild camping vibe.",
      fireRisk: "Low",
      humidity: "65%",
      temp: "24°C",
    },
    {
      id: 6,
      name: "Metline Mountain Forest",
      latitude: 37.22996883673959,
      longitude: 10.016698756072532,
      location: "Metline - Bizerte",
      description:"Mountain forest area with panoramic sea view and calm hiking trails.",
      fireRisk: "Low",
      humidity: "58%",
      temp: "23°C",
    },
    {
      id: 7,
      name: "Ras Jebel Coastal Forest",
      latitude: 37.22858172674559,
      longitude: 10.137918881979832,
      location: "Ras Jebel - Bizerte",
      description:
        "Coastal forest near Ras Jebel with wild camping atmosphere and sea breeze.",
      fireRisk: "Medium",
      humidity: "62%",
      temp: "24°C",
    },
  ];

  return (
    <View style={{ flex: 1 }}>
      {/* 🌲 HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🏕 CampLife</Text>
        <Text style={styles.headerSub}>Bizerte Camping Network</Text>
      </View>

      {/* 🌍 MAP */}
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={{
          latitude: 37.2,
          longitude: 9.4,
          latitudeDelta: 0.8,
          longitudeDelta: 0.8,
        }}
      >
        {spots.map((spot) => (
          <Marker
            key={spot.id}
            coordinate={{
              latitude: spot.latitude,
              longitude: spot.longitude,
            }}
            title={spot.name}
            description={spot.location}
            onPress={() => setSelectedSpot(spot)}
          />
        ))}
      </MapView>

      {/* 📍 MODAL */}
      <Modal visible={!!selectedSpot} transparent={true} animationType="fade">
        {selectedSpot && (
          <View style={styles.overlay}>
            {/* CARD */}
            <View style={styles.modalCard}>
              {/* ❌ CLOSE BUTTON */}
              <Text
                onPress={() => setSelectedSpot(null)}
                style={styles.closeBtn}
              >
                ✕
              </Text>

              <Text style={styles.title}>{selectedSpot.name}</Text>

              <Text style={styles.location}>📍 {selectedSpot.location}</Text>

              <Text style={styles.desc}>{selectedSpot.description}</Text>

              <View style={styles.statsRow}>
                <Text style={styles.badge}>
                  🔥Fire Risk: {selectedSpot.fireRisk}
                </Text>
                <Text style={styles.badge}>
                  💧Humidity: {selectedSpot.humidity}
                </Text>
                <Text style={styles.badge}>
                  🌡Temperature: {selectedSpot.temp}
                </Text>
              </View>

              <Text style={styles.safe}>✅ Verified Camping Zone</Text>

              <Button
                title="Book This Spot"
                onPress={() => alert("Booked ✅")}
              />
            </View>
          </View>
        )}
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },

  /* HEADER */
  header: {
    position: "absolute",
    top: 0,
    width: "100%",
    zIndex: 1000,
    backgroundColor: "rgba(10,10,10,0.85)",
    paddingTop: 50,
    paddingBottom: 15,
    alignItems: "center",
  },

  headerTitle: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },

  headerSub: {
    color: "#ccc",
    fontSize: 12,
  },

  /* MODAL */
  modal: {
    padding: 20,
    justifyContent: "center",
    position: "relative",
    marginTop: 150,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },

  location: {
    color: "gray",
    marginBottom: 10,
  },

  desc: {
    fontSize: 16,
    marginBottom: 5,
  },

  statsRow: {
    flexDirection: "column",
    width: "100%",
    marginVertical: 10,
    padding: 10,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },

  badge: {
    backgroundColor: "#eee",
    padding: 18,
    borderRadius: 10,
    fontSize: 20,
    marginBottom: 8,
  },

  safe: {
    color: "green",
    fontWeight: "bold",
    marginBottom: 10,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalCard: {
    width: "90%",
    backgroundColor: "white",
    borderRadius: 20,
    padding: 20,
    elevation: 10,
  },

  closeBtn: {
    position: "absolute",
    top: 10,
    right: 15,
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
    zIndex: 10,
  },
});
