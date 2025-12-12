import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Link, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View, Image } from "react-native";

type EventType = {
  id: string;
  name: string;
  date: string;
};

export default function Home() {
  const [events, setEvents] = useState<EventType[]>([]);

  useFocusEffect(
    useCallback(() => {
      async function loadEvents() {
        const stored = await AsyncStorage.getItem("events");
        setEvents(stored ? JSON.parse(stored) : []);
      }
      loadEvents();
    }, [])
  );
  async function removeEvent(id: string) {
    const filtered = events.filter((event) => event.id !== id);
    setEvents(filtered);
    await AsyncStorage.setItem("events", JSON.stringify(filtered));
  }
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Events App</Text>
      <Image
        source={require("../../assets/images/logo-fpo.png")}
        style={{
          width: 120,
          height: 120,
          alignSelf: "center",
          marginVertical: 20,
        }}
      />
      <Link href="/add-event" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Registrar Evento</Text>
        </TouchableOpacity>
      </Link>

 <FlatList
      data={events}
    keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.eventItem}>
          <Text style={styles.eventText}>
          {item.name} - {item.date}
           </Text>
          <TouchableOpacity onPress={() => removeEvent(item.id)}>
          <Ionicons name="trash-outline" size={22} color="#900" />
         </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f2f2f2" },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
    color: "#0b3d0b",
  },
  button: {
    backgroundColor: "#0b3d0b",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
    fontWeight: "600",
  },
  eventItem: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  eventText: { fontSize: 16 },
});
