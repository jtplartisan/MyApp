import React, { useEffect, useState, useContext } from "react";
import { View, StyleSheet, Alert, ScrollView } from "react-native";
import { Card, Text, Button } from "react-native-elements";
import api from "../api/api";
import { AuthContext } from "../context/AuthContext";

export default function MyBookingsScreen({ route }) {
  const { user } = useContext(AuthContext);
  const userId = user?.id || route.params?.userId;

  const [bookings, setBookings] = useState([]);
  const [bikes, setBikes] = useState([]);
  const [filter, setFilter] = useState("Active");

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      const resB = await api.get(`/bookings?userId=${userId}`);
      setBookings(resB.data || []);

      const resBk = await api.get(`/bikes`);
      setBikes(resBk.data || []);
    } catch (err) {
      Alert.alert("Error", "Failed to load bookings");
    }
  };

  const findBike = (id) => bikes.find((b) => b.id === id);

  const cancelBooking = async (booking) => {
    try {
      await api.patch(`/bookings/${booking.id}`, { status: "Cancelled" });
      await api.patch(`/bikes/${booking.bikeId}`, { available: true });
      Alert.alert("Cancelled", "Booking cancelled successfully");
      fetchAll();
    } catch (err) {
      Alert.alert("Error", "Could not cancel booking");
    }
  };

  const filtered = bookings.filter((b) =>
    filter === "Active" ? b.status === "Booked" : b.status === "Cancelled"
  );

  return (
    <View style={styles.container}>
      {/* Tabs */}
      <View style={styles.tabRow}>
        <Button
          title="Active"
          type={filter === "Active" ? "solid" : "outline"}
          onPress={() => setFilter("Active")}
          buttonStyle={styles.tabBtn}
        />
        <Button
          title="Cancelled"
          type={filter === "Cancelled" ? "solid" : "outline"}
          onPress={() => setFilter("Cancelled")}
          buttonStyle={styles.tabBtn}
        />
      </View>

      <ScrollView contentContainerStyle={{ padding: 10 }}>
        {filtered.length === 0 ? (
          <Text style={{ textAlign: "center", marginTop: 20 }}>
            No {filter} bookings
          </Text>
        ) : null}

        {filtered.map((b) => {
          const bike = findBike(b.bikeId);
          if (!bike) return null;

          return (
            <Card key={b.id} containerStyle={styles.card}>
              <Card.Image
                source={{ uri: bike.image }}
                style={{ height: 150, borderRadius: 10 }}
              />
              <Card.Title style={{ fontSize: 18, marginTop: 10 }}>
                {bike.name}
              </Card.Title>
              <Card.Divider />
              <Text>Model: {bike.model}</Text>
              <Text>Days: {b.days}</Text>
              <Text>Total: ₹ {b.totalPrice}</Text>
              <Text style={{ fontWeight: "bold", marginTop: 5 }}>
                Status:{" "}
                <Text
                  style={{
                    color: b.status === "Cancelled" ? "red" : "green",
                  }}
                >
                  {b.status}
                </Text>
              </Text>

              {b.status === "Booked" && (
                <Button
                  title="Cancel Booking"
                  buttonStyle={{ backgroundColor: "red", marginTop: 10 }}
                  onPress={() => cancelBooking(b)}
                />
              )}
            </Card>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
  tabRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    margin: 10,
  },
  tabBtn: { borderRadius: 8, paddingHorizontal: 20 },
  card: {
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3,
  },
});
