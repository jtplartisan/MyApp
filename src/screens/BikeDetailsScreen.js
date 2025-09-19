import React, { useEffect, useState, useContext } from 'react';
import { View, StyleSheet, Alert, Modal } from 'react-native';
import { Image, Button, Input, Text, Card, Divider, Icon } from 'react-native-elements';
import api from '../api/api';
import { AuthContext } from '../context/AuthContext';

export default function BikeDetailsScreen({ route, navigation }) {
  const { bikeId } = route.params;
  const [bike, setBike] = useState(null);
  const [days, setDays] = useState('1');
  const { user } = useContext(AuthContext);
  const [paymentVisible, setPaymentVisible] = useState(false);
  const [successVisible, setSuccessVisible] = useState(false);
  const [lastBooking, setLastBooking] = useState(null);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const res = await api.get(`/bikes/${bikeId}`);
    setBike(res.data);
  };

  const handleBook = () => {
    if (!user)
      return Alert.alert('Login required', 'Please login/register first');
    if (!days || isNaN(days) || Number(days) <= 0)
      return Alert.alert('Invalid days', 'Enter correct number');

    setPaymentVisible(true);
  };

  const handlePaymentSuccess = async () => {
    try {
      const booking = {
        bikeId: bike.id,
        userId: user.id,
        status: "Booked",
        date: new Date().toISOString(),
        days: Number(days),
        totalPrice: Number(days) * bike.price,
        paymentId: "MOCK_" + Math.floor(Math.random() * 1000000)
      };

      await api.post('/bookings', booking);
      await api.patch(`/bikes/${bike.id}`, { available: false });

      setLastBooking(booking);
      setPaymentVisible(false);
      setSuccessVisible(true);
    } catch (err) {
      Alert.alert('Error', 'Booking failed');
      setPaymentVisible(false);
    }
  };

  if (!bike)
    return (
      <View style={styles.loadingContainer}>
        <Text h4>Loading...</Text>
      </View>
    );

  return (
    <View style={styles.container}>
      <Card containerStyle={styles.card}>
        <Image
          source={{ uri: bike.image }}
          style={styles.image}
          PlaceholderContent={<Text>⏳</Text>}
        />
        <Card.Title style={styles.title}>{bike.name}</Card.Title>
        <Divider style={{ marginVertical: 10 }} />
        <View style={styles.infoRow}>
          <Icon name="motorcycle" type="font-awesome" color="#007bff" />
          <Text style={styles.infoText}>Model: {bike.model}</Text>
        </View>
        <View style={styles.infoRow}>
          <Icon name="tag" type="font-awesome" color="#28a745" />
          <Text style={styles.infoText}>Category: {bike.category}</Text>
        </View>
        <View style={styles.infoRow}>
          <Icon name="rupee" type="font-awesome" color="#e67e22" />
          <Text style={styles.infoText}>Price: ₹ {bike.price} / day</Text>
        </View>

        <Text style={styles.desc}>{bike.description}</Text>

        <Input
          keyboardType="numeric"
          placeholder="Days to book"
          value={days.toString()}
          onChangeText={setDays}
          containerStyle={styles.input}
          leftIcon={<Icon name="calendar" type="font-awesome" color="#007bff" />}
        />

        <Button
          title={`Book Now (₹ ${Number(days || 1) * bike.price})`}
          onPress={handleBook}
          buttonStyle={styles.bookButton}
          icon={<Icon name="shopping-cart" type="font-awesome" color="white" style={{ marginRight: 8 }} />}
        />
      </Card>
      <Modal visible={paymentVisible} animationType="slide" transparent>
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            <Text h4 style={{ marginBottom: 15, color: '#007bff' }}>
              Pay now 💳
            </Text>
            <Text style={styles.modalText}>Bike: {bike.name}</Text>
            <Text style={styles.modalText}>Amount: ₹ {Number(days) * bike.price}</Text>
            <Button
              title="Confirm Payment"
              onPress={handlePaymentSuccess}
              buttonStyle={styles.payButton}
              icon={<Icon name="credit-card" type="font-awesome" color="white" style={{ marginRight: 6 }} />}
            />
            <Button
              title="Cancel"
              type="outline"
              onPress={() => setPaymentVisible(false)}
              containerStyle={{ marginTop: 12 }}
              buttonStyle={{ borderColor: '#dc3545' }}
              titleStyle={{ color: '#dc3545' }}
              icon={<Icon name="times" type="font-awesome" color="#dc3545" style={{ marginRight: 6 }} />}
            />
          </View>
        </View>
      </Modal>
      <Modal visible={successVisible} animationType="fade" transparent>
        <View style={styles.modalContainer}>
          <View style={styles.successBox}>
            <Icon name="check-circle" type="font-awesome" color="green" size={50} />
            <Text h4 style={{ color: 'green', marginVertical: 10 }}>Payment Successful!</Text>
            {lastBooking && (
              <>
                <Text style={styles.modalText}>Booking ID: {lastBooking.id}</Text>
                <Text style={styles.modalText}>Payment ID: {lastBooking.paymentId}</Text>
                <Text style={styles.modalText}>Total: ₹ {lastBooking.totalPrice}</Text>
              </>
            )}
            <Button
              title="Go to My Bookings"
              onPress={() => {
                setSuccessVisible(false);
                navigation.navigate("Bookings", { userId: user.id });
              }}
              containerStyle={{ marginTop: 20 }}
              buttonStyle={styles.bookingsButton}
              icon={<Icon name="list" type="font-awesome" color="white" style={{ marginRight: 6 }} />}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 12,
     backgroundColor: '#f1f3f6'
     },
  loadingContainer: {
     flex: 1, 
     justifyContent: 'center', 
     alignItems: 'center'
     },
  card: { 
    borderRadius: 15,
     padding: 15,
      elevation: 4, 
      shadowColor: '#000' 
    },
  image: {
     width: '100%', 
     height: 220, 
     borderRadius: 12
     },
  title: {
     fontSize: 22,
      marginTop: 12, 
      fontWeight: 'bold',
       color: '#2c3e50' 
      },
  infoRow: { 
    flexDirection: 'row', 
    alignItems: 'center',
     marginVertical: 4
     },
  infoText: {
     marginLeft: 8,
      fontSize: 16,
       color: '#333' 
    },
  desc: { 
    marginTop: 10,
     fontSize: 15, 
     color: '#555'
     },
  input: { marginTop: 10 },
  bookButton: { backgroundColor: '#007bff', borderRadius: 10, marginTop: 12 },
  modalContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalBox: { backgroundColor: 'white', padding: 25, borderRadius: 15, width: '85%', alignItems: 'center', elevation: 8 },
  modalText: { fontSize: 16, marginVertical: 4, color: '#444' },
  payButton: { backgroundColor: '#28a745', borderRadius: 10, marginTop: 20, paddingHorizontal: 25 },
  successBox: { backgroundColor: 'white', padding: 25, borderRadius: 15, width: '85%', alignItems: 'center', elevation: 8 },
  bookingsButton: { backgroundColor: '#007bff', borderRadius: 10, paddingHorizontal: 25 },
});
