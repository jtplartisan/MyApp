import React, { useEffect, useState, useContext } from 'react';
import { ScrollView, View, Text, StyleSheet, Alert } from 'react-native';
import { Button, Card, Badge, Icon } from 'react-native-elements';
import api from '../api/api';
import { AuthContext } from '../context/AuthContext';

export default function BookingsScreen({ route }) {
  const { user } = useContext(AuthContext);
  const userId = user?.id || route.params?.userId;
  const [bookings, setBookings] = useState([]);
  const [bikes, setBikes] = useState([]);
  const [filter, setFilter] = useState('Active');

  useEffect(() => {
     fetchAll(); }, 
     []);

  const fetchAll = async () => {
    const resB = await api.get(`/bookings?userId=${userId}`);
    setBookings(resB.data || []);
    const resBk = await api.get('/bikes');
    setBikes(resBk.data || []);
  };

  const findBike = (id) => bikes.find(b => b.id === id);
  const cancelBooking = async (booking) => {
    try {
      await api.patch(`/bookings/${booking.id}`, { status: 'Cancelled' });
      await api.patch(`/bikes/${booking.bikeId}`, { available: true });
      Alert.alert('Cancelled', 'Booking cancelled successfully ✅');
      fetchAll();
    } catch (err) {
      Alert.alert('Error','Could not cancel');
    }
  };

  const filtered = bookings.filter(b =>
    (filter === 'Active' ? b.status === 'Booked' : b.status === 'Cancelled')
  );
return (
    <View style={{ flex:1, backgroundColor:'#f5f6fa' }}>
      <View style={styles.tabRow}>
        <Button 
          title="Active"
          type={filter==='Active' ? 'solid' : 'outline'} 
          onPress={() => setFilter('Active')} 
          buttonStyle={[styles.tabBtn, filter==='Active' && { backgroundColor:'#007AFF' }]}
        />
        <Button 
          title="Cancelled" 
          type={filter==='Cancelled' ? 'solid' : 'outline'} 
          onPress={() => setFilter('Cancelled')} 
          buttonStyle={[styles.tabBtn, filter==='Cancelled' && { backgroundColor:'red' }]}
        />
      </View>

      <ScrollView contentContainerStyle={{ padding:10 }}>
        {filtered.length === 0 ? (
          <Text style={{ textAlign:'center', marginTop:30, fontSize:16 }}>
            🚫 No {filter} bookings
          </Text>
        ) : null}

        {filtered.map(b => {
          const bike = findBike(b.bikeId);
          return bike ? (
            <Card key={b.id} containerStyle={styles.card}>
              <Card.Image source={{ uri: bike.image }} style={styles.image} />
              <Card.Title style={styles.cardTitle}>{bike.name}</Card.Title>
              <Card.Divider />

              <Text style={styles.detail}>Model: {bike.model}</Text>
              <Text style={styles.detail}>Days: {b.days || 1}</Text>
              <Text style={styles.detail}>Total: ₹ {b.totalPrice || (b.days ? b.days * bike.price : bike.price)}</Text>

              <Badge
                value={b.status}
                status={b.status === 'Cancelled' ? 'error' : 'success'}
                containerStyle={{ marginTop: 10, alignSelf:'flex-start' }}
              />

              {b.status === 'Booked' && (
                <Button
                  title="Cancel Booking"
                  icon={<Icon name="x-circle" type="feather" color="#fff" />}
                  buttonStyle={styles.cancelBtn}
                  onPress={() => cancelBooking(b)}
                />
              )}
            </Card>
          ) : null;
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  tabRow: { flexDirection:'row', justifyContent:'space-around', margin:15 },
  tabBtn: { borderRadius: 8, width:140 },
  card: { borderRadius:15, shadowColor:'#000', shadowOpacity:0.1, shadowRadius:6 },
  image: { borderRadius:12, height:160 },
  cardTitle: { fontSize:20, marginTop:10 },
  detail: { marginVertical:3, color:'#333' },
  cancelBtn: { backgroundColor:'red', borderRadius:8, marginTop:12 }
});
