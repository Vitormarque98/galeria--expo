import React, { useState } from "react";
import { View, Text, TextInput, Button, Image, StyleSheet, Alert, ActivityIndicator } from "react-native";
import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import { insertPhoto } from "../repositories/photosRepository"; 

export default function AddPhotoScreen({ navigation }) {
  const [title, setTitle] = useState("");
  const [imageUri, setImageUri] = useState(null);
  const [location, setLocation] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const handlePickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (!permissionResult.granted) {
      return Alert.alert("Aviso", "Permissão de galeria negada.");
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'], 
      allowsEditing: true,
      quality: 0.8, 
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
      await fetchLocation(); 
    }
  };

  const fetchLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      return Alert.alert("Aviso", "Localização negada. Salvando sem GPS.");
    }

    try {
      const currentLocation = await Location.getCurrentPositionAsync({});
      setLocation({
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const handleSave = () => {
    if (!title.trim() || !imageUri) {
      return Alert.alert("Atenção", "Informe título e imagem.");
    }

    setIsSaving(true);

    try {
      insertPhoto(
        title, 
        imageUri, 
        location?.latitude || null, 
        location?.longitude || null
      );

      setTitle("");
      setImageUri(null);
      setLocation(null);
      navigation.navigate("Galeria");
      
    } catch (error) {
      console.error(error);
      Alert.alert("Erro", "Falha ao salvar no banco.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Título da Imagem</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite o título..."
        value={title}
        onChangeText={setTitle}
      />

      <View style={styles.buttonContainer}>
        <Button title="Escolher Imagem" onPress={handlePickImage} />
      </View>

      {imageUri && (
        <View style={styles.previewContainer}>
          <Image source={{ uri: imageUri }} style={styles.imagePreview} />
          {location && (
            <Text style={styles.locationText}>
              Lat: {location.latitude.toFixed(4)} | Lng: {location.longitude.toFixed(4)}
            </Text>
          )}
        </View>
      )}

      <View style={styles.saveButtonContainer}>
        {isSaving ? (
          <ActivityIndicator size="large" color="#0000ff" />
        ) : (
          <Button title="Salvar" onPress={handleSave} color="#28a745" />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  label: { fontSize: 16, fontWeight: "bold", marginBottom: 8 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 12, borderRadius: 8, marginBottom: 20 },
  buttonContainer: { marginBottom: 20 },
  previewContainer: { alignItems: "center", marginBottom: 20 },
  imagePreview: { width: "100%", height: 250, borderRadius: 8, marginBottom: 10 },
  locationText: { fontSize: 14, color: "#555" },
  saveButtonContainer: { marginTop: "auto", marginBottom: 20 }
});