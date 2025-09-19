import React from 'react';
import { View, Text } from 'react-native';
import { Card, Button } from 'react-native-elements';

export default function BikeCard({ bike, onPress, onBookPress, showBookBtn = true }) {
  return (
    <Card>
      <Card.Image source={{ uri: bike.image }} 
      style={{ height: 160 }} />
      <Card.Title>{bike.name}</Card.Title>
      <Card.Divider />
      <Text>Model: {bike.model}</Text>
      <Text>₹ {bike.price} / day</Text>
      <Text>Category: {bike.category}</Text>
      <Text>{bike.available ? 'Available' : 'Not Available'}</Text>

      <View style={{ marginTop: 10 }}>
        <Button title="Details"
         onPress={onPress}
          containerStyle={{ marginBottom: 8 }} />
        {showBookBtn && bike.available && (
          <Button title="Book Now"
          onPress={onBookPress} />
        )}
      </View>
    </Card>
  );
}
