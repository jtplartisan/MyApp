import React, { useEffect, useState, useContext } from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { Button, SearchBar, Card, Text, Icon } from 'react-native-elements';
import api from '../api/api';
import { AuthContext } from '../context/AuthContext';

export default function BikeListScreen({ navigation }) {
  const { user } = useContext(AuthContext);
  const [bikes, setBikes] = useState([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    fetchBikes();
  }, []);

  const fetchBikes = async () => {
    const res = await api.get('/bikes');
    setBikes(res.data);
  };

  const onDetails = (bike) => {
    navigation.navigate('Details', { bikeId: bike.id });
  };

  const onBook = (bike) => {
    navigation.navigate('Details', { bikeId: bike.id });
  };

  const filtered = bikes.filter(b =>
    (b.name + ' ' + b.model).toLowerCase().includes(query.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <SearchBar
        placeholder="Search bikes..."
        value={query}
        onChangeText={setQuery}
        platform="ios"
        containerStyle={styles.searchContainer}
        inputContainerStyle={{ backgroundColor: '#fff' }}
      />

      <Button
        title="My Bookings"
        icon={<Icon name="list" type="feather" color="#fff" />}
        onPress={() => navigation.navigate('Bookings', { userId: user?.id })}
        buttonStyle={styles.bookingBtn}
        containerStyle={{ marginHorizontal: 20, marginBottom: 10 }}
      />

      <ScrollView contentContainerStyle={{ padding: 10 }}>
        {filtered.map(b => (
          <Card key={b.id} containerStyle={styles.card}>
            <Card.Image source={{ uri: b.image }} style={styles.image} />
            <Card.Title style={styles.cardTitle}>{b.name}</Card.Title>
            <Text style={styles.model}>{b.model}</Text>
            <Text style={styles.price}>₹ {b.price}/day</Text>

            <View style={styles.btnRow}>
              <Button
                title="Details"
                type="outline"
                buttonStyle={styles.detailBtn}
                onPress={() => onDetails(b)}
              />
              <Button
                title="Book Now"
                icon={<Icon name="check-circle" type="feather" color="#fff" />}
                buttonStyle={styles.bookBtn}
                onPress={() => onBook(b)}
              />
            </View>
          </Card>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
     flex: 1, 
     backgroundColor: '#f5f6fa'
     },
  searchContainer: {
     backgroundColor: 'transparent',
      paddingHorizontal: 10 
    },
  bookingBtn: { 
    backgroundColor: '#007AFF',
     borderRadius: 10 
    },
  card: {
     borderRadius: 15, 
     shadowColor: '#000', 
     shadowOpacity: 0.1,
      shadowRadius: 8
     },
  image: {
     borderRadius: 12,
      height: 180
     },
  cardTitle: {
     fontSize: 20,
      marginTop: 10
     },
  model: { 
    color: '#555',
    marginVertical: 3 
  },
  price: { 
    fontWeight: 'bold', 
    color: '#2ecc71',
     marginBottom: 10 
    },
  btnRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between',
     marginTop: 10 
    },
  detailBtn: { 
    borderRadius: 8,
     borderColor: '#007AFF'
     },
  bookBtn: { 
    backgroundColor: '#28a745',
     borderRadius: 8,
      paddingHorizontal: 15
     }
});
