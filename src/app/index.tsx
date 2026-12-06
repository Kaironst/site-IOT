import { useState } from "react";
import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";

export default function Index() {
  const [isConnected, setIsConnected] = useState(false);
  const [currentStatus, setCurrentStatus] = useState("Waiting for elevator...");
  const [message, setMessage] = useState("No new messages.");
  const [selectedFloor, setSelectedFloor] = useState<number | null>(null);

  const selectFloor = (floor: number) => {
    setSelectedFloor(floor);

    // TODO: Publish the selected floor to your MQTT broker
    console.log(`Requested floor: ${floor}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Elevador.Container</Text>
      <Text style={styles.subtitle}>Elevator Control Panel</Text>

      {/* MQTT CONNECTION */}
      <View style={styles.connectionContainer}>
        <View
          style={[
            styles.connectionIndicator,
            { backgroundColor: isConnected ? "#22c55e" : "#ef4444" },
          ]}
        />
        <Text style={styles.connectionText}>
          {isConnected ? "Connected to MQTT" : "Disconnected from MQTT"}
        </Text>
      </View>

      {/* CURRENT STATUS */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>CURRENT STATUS</Text>
        <Text style={styles.statusText}>{currentStatus}</Text>
      </View>

      {/* INFORMATION / ERRORS */}
      <View style={styles.messageCard}>
        <Text style={styles.sectionTitle}>LOGS</Text>
        <Text style={styles.messageText}>{message}</Text>
      </View>

      {/* FLOOR SELECTION */}
      <Text style={styles.floorTitle}>SELECT YOUR DESTINATION</Text>

      <View style={styles.floorContainer}>
        <TouchableOpacity
          style={[
            styles.floorButton,
            selectedFloor === 1 && styles.selectedButton,
          ]}
          onPress={() => selectFloor(1)}
          activeOpacity={0.7}
        >
          <Text style={styles.floorNumber}>1</Text>
          <Text style={styles.floorLabel}>FIRST FLOOR</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.floorButton,
            selectedFloor === 2 && styles.selectedButton,
          ]}
          onPress={() => selectFloor(2)}
          activeOpacity={0.7}
        >
          <Text style={styles.floorNumber}>2</Text>
          <Text style={styles.floorLabel}>SECOND FLOOR</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>
        Elevator Monitoring System
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101827",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ffffff",
  },
  subtitle: {
    fontSize: 14,
    color: "#94a3b8",
    marginTop: 6,
    marginBottom: 30,
  },
  connectionContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1e293b",
    padding: 14,
    borderRadius: 12,
    width: "100%",
    marginBottom: 20,
  },
  connectionIndicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  connectionText: {
    color: "#ffffff",
    fontSize: 14,
  },
  card: {
    backgroundColor: "#1e293b",
    width: "100%",
    padding: 22,
    borderRadius: 16,
    marginBottom: 16,
    alignItems: "center",
  },
  sectionTitle: {
    color: "#94a3b8",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 1.5,
    marginBottom: 14,
  },
  statusText: {
    color: "#38bdf8",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },
  messageCard: {
    backgroundColor: "#1e293b",
    width: "100%",
    minHeight: 110,
    padding: 22,
    borderRadius: 16,
    marginBottom: 30,
  },
  messageText: {
    color: "#e2e8f0",
    fontSize: 15,
    textAlign: "center",
  },
  floorTitle: {
    color: "#94a3b8",
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 16,
    letterSpacing: 1,
  },
  floorContainer: {
    flexDirection: "row",
    width: "100%",
    gap: 16,
  },
  floorButton: {
    flex: 1,
    backgroundColor: "#2563eb",
    paddingVertical: 25,
    borderRadius: 16,
    alignItems: "center",
  },
  selectedButton: {
    backgroundColor: "#0ea5e9",
    borderWidth: 2,
    borderColor: "#7dd3fc",
  },
  floorNumber: {
    color: "#ffffff",
    fontSize: 36,
    fontWeight: "bold",
  },
  floorLabel: {
    color: "#ffffff",
    fontSize: 11,
    fontWeight: "bold",
    marginTop: 5,
  },
  footer: {
    color: "#475569",
    fontSize: 12,
    marginTop: 35,
  },
});
