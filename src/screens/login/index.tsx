// Importações necessárias
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import {
  Dimensions,
  ImageBackground,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Button } from "react-native-elements";
import { AuthStackParamList } from "../../navigation/AuthStack";
import { InputRound } from "./components";

// Tipagem das props do componente (navegação da stack de autenticação)
type Props = NativeStackScreenProps<AuthStackParamList, "Login">;

const { width, height } = Dimensions.get("window");

// Componente principal da tela de Login
export default function LoginScreen({ navigation }: Props) {
  // Estados para armazenar email e senha digitados
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  // Função de login
  const logar = () => {
    // Validação: campos obrigatórios
    if (!email.trim() || !senha.trim()) {
      alert("Digite o email e senha para continuar.");
      return;
    }

    // Login simulado (para testes)
    if (email === "teste@teste.com" && senha === "teste123") {
      // Redireciona para a tela principal e limpa histórico de navegação
      navigation.reset({
        index: 0,
        routes: [{ name: "HomeTabs" as never }],
      });
    } else {
      alert("Email ou Senha incorretos. Tente novamente.");
    }
  };

  return (
    // Imagem de fundo
    <ImageBackground
      source={require("../../../assets/images/background.jpeg")}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar style="light" />
      <View style={styles.overlay}>
        {/* Logo do App */}
        <Text style={styles.logo}>AppReceitas</Text>

        {/* Input para email */}
        <InputRound
          placeholder="Digite seu email"
          icone="person"
          onChangeText={setEmail}
        />

        {/* Input para senha */}
        <InputRound
          placeholder="Digite sua senha"
          icone="lock"
          senha
          onChangeText={setSenha}
        />

        {/* Botão de entrar */}
        <Button
          title="Entrar"
          buttonStyle={styles.button}
          titleStyle={styles.buttonTitle}
          onPress={logar}
        />

        {/* Link para cadastro */}
        <Text
          style={styles.cadastrar}
          onPress={() => navigation.navigate("Cadastro")}
        >
          Não possui conta?{" "}
          <Text style={styles.cadastrarLink}>Clique aqui</Text> para se cadastrar
        </Text>
      </View>
    </ImageBackground>
  );
}

// Estilos do Login
const styles = StyleSheet.create({
  background: { flex: 1, width: "100%", height: "100%" },
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "stretch",
    backgroundColor: "rgba(0,0,0,0.4)", // efeito de escurecimento
    paddingHorizontal: 30,
  },
  logo: {
    color: "#fff",
    fontSize: 48,
    textAlign: "center",
    fontWeight: "bold",
    marginBottom: 50,
  },
  button: {
    backgroundColor: "#FF7A00",
    borderRadius: 30,
    marginTop: 20,
    paddingVertical: 14,
    shadowColor: "#000",
  },
  buttonTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
  },
  cadastrar: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 16,
    marginTop: 30,
    textAlign: "center",
  },
  cadastrarLink: {
    textDecorationLine: "underline",
    color: "#FF7A00",
    fontWeight: "600",
  },
});
