// Importa a função para criar uma pilha de navegação nativa (Stack Navigator)
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

// Importa as telas que farão parte do fluxo de autenticação
import CadastroScreen from "../screens/cadastro";
import LoginScreen from "../screens/login";

// Define os tipos das rotas da pilha de autenticação
// Cada rota é identificada por um nome e pode receber parâmetros (aqui, ambas são undefined)
export type AuthStackParamList = {
  Login: undefined;
  Cadastro: undefined;
};

// Cria uma instância do Stack Navigator tipada com as rotas definidas acima
const Stack = createNativeStackNavigator<AuthStackParamList>();

// Componente responsável por gerenciar o fluxo de telas de autenticação
export default function AuthStack() {
  return (
    // Stack.Navigator define o container da navegação em pilha
    // "headerShown: false" remove o cabeçalho padrão das telas
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* Tela inicial de Login */}
      <Stack.Screen name="Login" component={LoginScreen} />

      {/* Tela de Cadastro do usuário */}
      <Stack.Screen name="Cadastro" component={CadastroScreen} />
    </Stack.Navigator>
  );
}
