import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

export default function EndScreen({ restartGame }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titolo}>
        Partita Finita!
      </Text>

      <TouchableOpacity
        style={styles.bottone}
        onPress={restartGame}
      >
        <Text style={styles.testoBottone}>
          Gioca di nuovo
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#222",
    justifyContent: "center",
    alignItems: "center",
  },

  titolo: {
    fontSize: 35,
    fontWeight: "bold",
    color: "white",
    marginBottom: 40,
  },

  bottone: {
    backgroundColor: "orange",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
  },

  testoBottone: {
    fontSize: 20,
    fontWeight: "bold",
    color: "black",
  },
});