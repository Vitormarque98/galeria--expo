import React, { useState, useCallback } from "react";
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity, Alert, TextInput, Modal, Button } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { listPhotos, deletePhoto, searchPhotosByTitle, updatePhotoTitle } from "../repositories/photosRepository";

export default function GalleryScreen() {
  const [photos, setPhotos] = useState([]);
  const [searchText, setSearchText] = useState("");
  
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [editingPhotoId, setEditingPhotoId] = useState(null);
  const [newTitle, setNewTitle] = useState("");

  useFocusEffect(
    useCallback(() => {
      loadPhotos(searchText);
    }, [searchText])
  );

  const loadPhotos = (term = "") => {
    if (term.trim() === "") {
      setPhotos(listPhotos());
    } else {
      setPhotos(searchPhotosByTitle(term));
    }
  };

  const handleDelete = (id) => {
    Alert.alert("Excluir", "Deseja apagar esta foto?", [
      { text: "Cancelar", style: "cancel" },
      { 
        text: "Excluir", 
        style: "destructive", 
        onPress: () => {
          deletePhoto(id);
          loadPhotos(searchText);
        } 
      }
    ]);
  };

  const openEditModal = (photo) => {
    setEditingPhotoId(photo.id);
    setNewTitle(photo.title);
    setIsEditModalVisible(true);
  };

  const handleSaveEdit = () => {
    if (newTitle.trim() === "") return Alert.alert("Aviso", "Título inválido.");
    
    updatePhotoTitle(editingPhotoId, newTitle);
    setIsEditModalVisible(false);
    loadPhotos(searchText);
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Buscar foto..."
        value={searchText}
        onChangeText={setSearchText}
      />

      <FlatList
        data={photos}
        keyExtractor={(item) => String(item.id)}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {searchText ? "Nenhuma foto encontrada." : "Galeria vazia."}
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image_uri }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.date}>{new Date(item.created_at).toLocaleDateString('pt-BR')}</Text>
              {item.latitude && (
                <Text style={styles.coords}>{item.latitude.toFixed(4)}, {item.longitude.toFixed(4)}</Text>
              )}
            </View>
            
            <View style={styles.actionButtons}>
              <TouchableOpacity style={[styles.btn, styles.editBtn]} onPress={() => openEditModal(item)}>
                <Text style={styles.btnText}>Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.btn, styles.deleteBtn]} onPress={() => handleDelete(item.id)}>
                <Text style={styles.btnText}>Apagar</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <Modal visible={isEditModalVisible} transparent={true} animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Editar Título</Text>
            <TextInput
              style={styles.modalInput}
              value={newTitle}
              onChangeText={setNewTitle}
              autoFocus={true}
            />
            <View style={styles.modalButtons}>
              <Button title="Cancelar" color="#999" onPress={() => setIsEditModalVisible(false)} />
              <Button title="Salvar" color="#007bff" onPress={handleSaveEdit} />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5", padding: 10 },
  searchInput: { backgroundColor: "#fff", padding: 12, borderRadius: 8, borderWidth: 1, borderColor: "#ddd", marginBottom: 15 },
  card: { backgroundColor: "#fff", borderRadius: 10, marginBottom: 15, overflow: "hidden", elevation: 2 },
  image: { width: "100%", height: 200 },
  info: { padding: 10 },
  title: { fontSize: 18, fontWeight: "bold" },
  date: { color: "#666", fontSize: 12 },
  coords: { color: "#007bff", fontSize: 12, marginTop: 4 },
  actionButtons: { flexDirection: "row", borderTopWidth: 1, borderColor: "#eee" },
  btn: { flex: 1, padding: 12, alignItems: "center" },
  editBtn: { backgroundColor: "#f8f9fa" },
  deleteBtn: { backgroundColor: "#ffebee" },
  btnText: { fontWeight: "bold", color: "#333" },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", padding: 20 },
  modalContent: { backgroundColor: "#fff", padding: 20, borderRadius: 10 },
  modalTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 15 },
  modalInput: { borderWidth: 1, borderColor: "#ccc", padding: 10, borderRadius: 8, marginBottom: 20 },
  modalButtons: { flexDirection: "row", justifyContent: "space-between" }
});