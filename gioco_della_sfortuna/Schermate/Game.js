import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";


import datiCarte from "../Carte/carte";

export default function GameScreen({ vaiEndScreen }) {
  const [errori, setErrori] = useState(0);

  const [carte, setCarte] = useState(
    [...datiCarte]
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .sort((a, b) => a.sfortuna - b.sfortuna)
  );

  const [cartaNuova, setCartaNuova] = useState(
    datiCarte.find(
      (carta) =>
        !carte?.some((c) => c.id === carta.id)
    )
  );

  function scegli(posizione) {
    let giusta = 0;

    for (let i = 0; i < carte.length; i++) {
      if (cartaNuova.sfortuna > carte[i].sfortuna) {
        giusta++;
      }
    }

    if (posizione === giusta) {
      let nuoveCarte = [...carte];

      nuoveCarte.splice(posizione, 0, cartaNuova);

      nuoveCarte.sort(
        (a, b) => a.sfortuna - b.sfortuna
      );

      setCarte(nuoveCarte);

      if (nuoveCarte.length === 6) {
        vaiEndScreen(true);
        return;
      }

      let disponibile = datiCarte.find(
        (carta) =>
          !nuoveCarte.some((c) => c.id === carta.id)
      );

      setCartaNuova(disponibile);
    } else {
      let nuoviErrori = errori + 1;

      setErrori(nuoviErrori);

      if (nuoviErrori === 3) {
        vaiEndScreen(false);
      }
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titolo}>
        Gioco della Sfortuna
      </Text>

      <Text style={styles.testo}>
        Errori: {errori}/3
      </Text>

      <Text style={styles.testo}>
        Carte: {carte.length}/6
      </Text>

      {cartaNuova && (
        <View style={styles.carta}>
          <Image
            source={cartaNuova.image}
            style={styles.img}
          />
          <Text>{cartaNuova.title}</Text>
        </View>
      )}

      <TouchableOpacity
        style={styles.bottone}
        onPress={() => scegli(0)}
      >
        <Text>Metti Qui</Text>
      </TouchableOpacity>

      {carte.map((carta, index) => (
        <View key={carta.id}>
          <View style={styles.carta}>
            <Image
              source={carta.image}
              style={styles.img}
            />
            <Text>{carta.title}</Text>
            <Text>{carta.sfortuna}</Text>
          </View>

          <TouchableOpacity
            style={styles.bottone}
            onPress={() => scegli(index + 1)}
          >
            <Text>Metti Qui</Text>
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },

  titolo: {
    fontSize: 30,
    textAlign: "center",
    marginBottom: 20,
  },

  testo: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 10,
  },

  carta: {
    alignItems: "center",
    marginVertical: 10,
  },

  img: {
    width: 180,
    height: 120,
  },

  bottone: {
    backgroundColor: "orange",
    padding: 10,
    alignItems: "center",
    marginBottom: 10,
  },
});