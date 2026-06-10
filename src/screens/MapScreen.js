import React, { useState, useCallback } from "react";
import { View, StyleSheet, Text } from "react-native";
import MapView, { Marker, Callout } from "react-native-maps";
import { useFocusEffect } from "@react-navigation/native";
import { listPhotos } from "../repositories/photosRepository";

export default function MapScreen() {
  const [photos, setPhotos] = useState([]);

  useFocusEffect(
    useCallback(() => {
      const data = listPhotos();
      setPhotos(data.filter(p => p.latitude && p.longitude));
    }, [])
  );

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: -23.5505,
          longitude: -46.6333,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
      >
        {photos.map((photo) => (
          <Marker
            key={photo.id}
            coordinate={{
              latitude: photo.latitude,
              longitude: photo.longitude,
            }}
          >
            <Callout>
              <View style={styles.callout}>
                <Text style={styles.calloutTitle}>{photo.title}</Text>
                <Text>{new Date(photo.created_at).toLocaleDateString('pt-BR')}</Text>
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { width: "100%", height: "100%" },
  callout: { width: 150, padding: 5 },
  calloutTitle: { fontWeight: "bold", marginBottom: 5 }
});