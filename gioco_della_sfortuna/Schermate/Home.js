import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";

export default function HomeScreen({ vaiGameScreen }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titolo}>
        Gioco della Sfortuna
      </Text>

      <Image
        source={{uri : "https://amicidicasa.it/wp-content/uploads/2022/12/elenco-razze-gatti-scaled.jpg"}}
        style={styles.immagine}
      />

      <TouchableOpacity
        style={styles.bottone}
        onPress={vaiGameScreen}
      >
        <Text style={styles.testoBottone}>
          GIOCA
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1e1e1e",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  titolo: {
    fontSize: 35,
    fontWeight: "bold",
    color: "orange",
    marginBottom: 30,
  },

  immagine: {
    width: 250,
    height: 250,
    marginBottom: 40,
    borderRadius: 20,
  },

  bottone: {
    backgroundColor: "orange",
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 15,
  },

  testoBottone: {
    fontSize: 22,
    fontWeight: "bold",
    color: "black",
  },
});