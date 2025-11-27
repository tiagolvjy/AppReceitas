import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import CadastroScreen from "../screens/cadastro";
import CriarReceitaScreen from "../screens/criarReceita";
import LoginScreen from "../screens/login";
import MinhasReceitasScreen from "../screens/minhasReceitas";
import ReceitaScreen from "../screens/receita";
import HomeTabs from "./HomeTabs";

// 🧭 Define os tipos de telas (rotas) disponíveis no app
// Isso ajuda o TypeScript a entender quais parâmetros cada tela pode receber
export type RootStackParamList = {
  Login: undefined; // Tela de login, sem parâmetros
  Cadastro: undefined; // Tela de cadastro
  HomeTabs: undefined; // Navegação principal com abas (Home, Favoritos, etc)
  Receita: { // Tela de exibição de uma receita específica
    titulo: string;
    descricao: string;
    imagem: any;
    ingredientes: string[];
    preparo: string;
  };
  MinhasReceitas: undefined; // Tela que lista receitas criadas pelo usuário
  CriarReceita: undefined; // Tela para adicionar uma nova receita
};

// 🔧 Cria o Stack Navigator (navegação em pilha)
// Ele controla a navegação entre as telas em formato de “pilha” (empilhando telas)
const Stack = createNativeStackNavigator<RootStackParamList>();

// 🚀 Componente principal responsável pela navegação entre as telas
export default function AppStack() {
  return (
    // O Stack.Navigator define o grupo de telas e suas configurações
    <Stack.Navigator 
      screenOptions={{ headerShown: false }} // Oculta o cabeçalho padrão
      initialRouteName="Login" // Tela inicial ao abrir o app
    >
      {/* 🔹 Cada Stack.Screen é uma tela do app */}
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Cadastro" component={CadastroScreen} />
      <Stack.Screen name="HomeTabs" component={HomeTabs} />
      <Stack.Screen name="Receita" component={ReceitaScreen} />
      <Stack.Screen name="MinhasReceitas" component={MinhasReceitasScreen} />
      <Stack.Screen name="CriarReceita" component={CriarReceitaScreen} />
    </Stack.Navigator>
  );
}
