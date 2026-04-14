import React, { useState } from "react";
import {
  Alert,
  ImageBackground,





  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

export default function App() {
  const [nome, setNome] = useState("");
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [resultado, setResultado] = useState("");

  function calcular() {
    if (nome === "" || peso === "" || altura === "") {
      Alert.alert("Erro", "Preencha todos os campos!");
      return;
    }

    const p = parseFloat(peso.replace(",", "."));
    const a = parseFloat(altura.replace(",", "."));

    if (isNaN(p) || isNaN(a)) {
      Alert.alert("Erro", "Digite valores numéricos válidos!");
      return;
    }

    const imc = p / (a * a);
    let classificacao = "";

    if (imc < 18.5) {
      classificacao = "Abaixo do peso";
    } else if (imc < 24.9) {
      classificacao = "Peso Normal";
    } else if (imc < 29.9) {
      classificacao = "Sobrepeso";
    } else {
      classificacao = "Obesidade";
    }

    setResultado(`Olá ${nome}, seu IMC é ${imc.toFixed(2)}\n(${classificacao})`);
    Keyboard.dismiss();
  }

  return (

    <ImageBackground
      source={{ uri: "https://thumbs.dreamstime.com/b/fruto-escalas-da-cozinha-e-ascendente-pr%C3%B3ximo-de-medi%C3%A7%C3%A3o-da-fita-backgro-branco-33873146.jpg" }}
      style={styles.fundo}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.titulo}>Calculadora IMC</Text>

          <TextInput
            style={styles.input}
            placeholder="Seu nome"
            value={nome}
            onChangeText={setNome}
          />

          <TextInput
            style={styles.input}
            placeholder="Peso (ex: 70)"
            keyboardType="numeric"
            value={peso}
            onChangeText={setPeso}
          />

          <TextInput
            style={styles.input}
            placeholder="Altura (ex: 1.75)"
            keyboardType="numeric"
            value={altura}
            onChangeText={setAltura}
          />

          <TouchableOpacity style={styles.botao} onPress={calcular}>
            <Text style={styles.textoBotao}>CALCULAR</Text>
          </TouchableOpacity>

          {resultado !== "" && (
            <View style={styles.areaResultado}>
              <Text style={styles.textoResultado}>{resultado}</Text>
            </View>
          )}
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  fundo: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  card: {
    width: '100%',
    backgroundColor: 'rgba(245, 245, 245, 0.9)',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
  input: {
    width: "100%",
    height: 50,
    backgroundColor: "#FFF",
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#DDD",
  },
  botao: {
    width: "100%",
    height: 50,
    backgroundColor: "#007BFF",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  textoBotao: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
  },
  areaResultado: {
    marginTop: 25,
    alignItems: "center",
  },
  textoResultado: {
    fontSize: 20,
    color: "#007BFF",
    fontWeight: "bold",
    textAlign: "center",
  },
});