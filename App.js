import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";

export default function App() {
  // criar estados (memória)
  // email guarda o texto e setEmail altera esse texto
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const realizarLogin = () => {
    if (email === '' || senha === '') {
      Alert.alert(
        "Atenção!",
        "Preencha todos os campos, não deixando campos nulos."
      );
    } else {
      Alert.alert(
        "Login realizado com sucesso",
        `Bem-vindo, ${email}`
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>ÁREA DE LOGIN</Text>

      <TextInput
        placeholder="Digite seu email"
        style={styles.input}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <TextInput
        placeholder="Digite sua senha"
        style={styles.input}
        secureTextEntry={true} // transforma o texto em asteriscos
        onChangeText={setSenha}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={realizarLogin}
      >
        <Text style={styles.textoBotao}>Enviar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  titulo: {
    fontSize: 22,
    marginBottom: 20,
    fontWeight: "bold",
  },
  input: {
    width: "100%",
    height: 45,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 15,
  },
  botao: {
    backgroundColor: "#007bff",
    paddingVertical: 12,
    paddingHorizontal: 60,
    borderRadius: 10,
  },
  
  textoBotao: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
