import { useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { Link } from "expo-router";
import EventItem from "./EventItem";
import { EventItem as EventType } from "./types";

export default function Home() {
  const [events, setEvents] = useState<EventType[]>([
    { id: "1", name: "Conexão Acadêmica", date: "04/11/2025" },
    { id: "2", name: "Conexão Acadêmica", date: "04/11/2025" },
  ]);

function removeEvent(id: string) {
    setEvents(events.filter((e) => e.id !== id));
  }

return (
   <View style={styles.container}>
    <Text style={styles.title}>Events App</Text>

     <Link href="/add-event" asChild>
      <TouchableOpacity style={styles.button}>
      <Text style={styles.buttonText}>Registrar Evento</Text>
       </TouchableOpacity>
   </Link>

   <FlatList
      data={events}
       keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <EventItem item={item} onDelete={removeEvent} />
        )}
        style={{ width: "100%", marginTop: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f0f0f0",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 20,
    color: "#0b3d0b",
  },
  button: {
    marginTop: 20,
    backgroundColor: "#0b3d0b",
    padding: 15,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
  },
});
