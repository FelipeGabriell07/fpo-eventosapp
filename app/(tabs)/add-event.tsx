import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { router } from "expo-router";
import { EventItem } from "./types";

export default function AddEvent() {
const [name, setName] = useState("");

function handleRegister() {
    if (!name.trim()) {
      Alert.alert("Erro", "Digite o nome do evento.");
      return;
 }

 router.back();
  }
 return (
    <View style={styles.container}>
  <Text style={styles.label}>Nome do evento</Text>

<TextInput
        style={styles.input}
        placeholder="Digite aqui..."
        value={name}
        onChangeText={setName}
    />

 <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Salvar Evento</Text>
   </TouchableOpacity>
    </View>
 );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  label: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#0b3d0b",
    padding: 15,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 18,
  },
});
