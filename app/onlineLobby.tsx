import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Dimensions,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function OnlineLobbyScreen() {
  const router = useRouter();
  const [nome, setNome] = useState("");
  const [salaId, setSalaId] = useState("");

  const entrarNoJogoOnline = () => {
    if (!nome.trim() || !salaId.trim()) {
      Alert.alert("Opa!", "Por favor, digite seu nome e o código da sala.");
      return;
    }

    // Navega para a tela do jogo passando os dados coletados
    router.push({
      pathname: "/GameOnlineScreen",
      params: {
        salaId: salaId.trim().toUpperCase(), // Deixa a sala em caixa alta para padronizar
        nome: nome.trim(),
        modo: "classico", // Modo clássico travado aqui
      },
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <Text style={styles.logo}>🃏 UNO MULTIPLAYER 🃏</Text>
      <Text style={styles.subtitle}>Configuração da Partida</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Seu Apelido:</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Huandy"
          placeholderTextColor="#999"
          value={nome}
          onChangeText={setNome}
        />

        <Text style={styles.label}>Código da Sala:</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: UNIFEI123"
          placeholderTextColor="#999"
          value={salaId}
          onChangeText={setSalaId}
          autoCapitalize="characters"
        />

        <TouchableOpacity style={styles.button} onPress={entrarNoJogoOnline}>
          <Text style={styles.buttonText}>Conectar e Jogar</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.btnVoltar}
        onPress={() => router.push("/")}
      >
        <Text style={styles.btnVoltarText}>Voltar para o Menu Principal</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  logo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 30,
  },
  card: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: "#fff",
    padding: 24,
    borderRadius: 15,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  label: {
    color: "#333",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 10,
  },
  input: {
    backgroundColor: "#f9f9f9",
    color: "#333",
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#34C759", // Verde combinando com o botão da index
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 15,
    elevation: 2,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  btnVoltar: {
    marginTop: 25,
  },
  btnVoltarText: {
    color: "#007AFF",
    fontSize: 14,
            textDecorationLine: "underline",
  },
});
