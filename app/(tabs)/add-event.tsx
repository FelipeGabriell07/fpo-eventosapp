import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

export default function AddEvent() {
  const [eventName, setEventName] = useState("");

 async function saveEvent() {
    if (!eventName.trim()) return;

    const stored = await AsyncStorage.getItem("events");
    const events = stored ? JSON.parse(stored) : [];

    const newEvent = {
 id: Date.now().toString(),
 name: eventName,
     date: new Date().toLocaleDateString("pt-BR"),
    };

await AsyncStorage.setItem("events", JSON.stringify([...events, newEvent]));

  router.back(); 
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Adicionar Evento</Text>

  <TextInput
    style={styles.input}
   placeholder="Nome do evento"
    value={eventName}
  onChangeText={setEventName}
      />

  <TouchableOpacity style={styles.button} onPress={saveEvent}>
  <Text style={styles.buttonText}>Salvar Evento</Text>
</TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#0b3d0b",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },
  button: {
    backgroundColor: "#0b3d0b",
    padding: 15,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
    fontWeight: "600",
  },
});
