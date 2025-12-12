import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { EventItem as EventType } from "./types";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  item: EventType;
  onDelete: (id: string) => void;
};

export default function EventItem({ item, onDelete }: Props) {
  return (
    <View style={styles.item}>
      <Text style={styles.text}>
        {item.name} - {item.date}
      </Text>

      <TouchableOpacity onPress={() => onDelete(item.id)}>
        <Ionicons name="trash" size={22} color="gray" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 8,
    alignItems: "center",
  },
  text: {
    fontSize: 16,
    color: "#333",
  },
});
