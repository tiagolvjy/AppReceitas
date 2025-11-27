// Importa o conjunto de ícones Ionicons (usados nas abas inferiores)
import { Ionicons } from '@expo/vector-icons';

// Importa o criador do Bottom Tab Navigator (menu inferior de abas)
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';

// Importa as telas que serão exibidas dentro das abas principais do app
import ExplorarScreen from '../screens/explorar';
import FeedScreen from '../screens/feed';
import MinhasReceitasScreen from '../screens/minhasReceitas';

// Define os tipos das rotas dentro das abas principais (HomeTabs)
export type HomeTabsParamList = {
  Feed: undefined;
  Explorar: undefined;
  MinhasReceitas: undefined;
};

// Cria o componente de navegação por abas (Tab Navigator) com tipagem
const Tab = createBottomTabNavigator<HomeTabsParamList>();

// Componente responsável por gerenciar as abas principais do aplicativo
export default function HomeTabs() {
  return (
    // Configuração do Tab Navigator
    <Tab.Navigator
      screenOptions={({ route }) => ({
        // Remove o cabeçalho superior padrão das telas
        headerShown: false,

        // Exibe os nomes das abas
        tabBarShowLabel: true,

        // Define a cor do ícone ativo e inativo
        tabBarActiveTintColor: '#ff914d',   // Cor quando a aba está selecionada
        tabBarInactiveTintColor: '#888',    // Cor quando a aba está desativada

        // Estilização da barra inferior
        tabBarStyle: {
          backgroundColor: '#1e1e1e',       // Cor de fundo escura
          borderTopWidth: 0,                // Remove a borda superior
          paddingBottom: 5,                 // Espaçamento inferior
          height: 60,                       // Altura da barra
        },

        // Define os ícones exibidos em cada aba
        tabBarIcon: ({ color, size }) => {
          let iconName: string = 'home';

          // Define o ícone de acordo com o nome da rota
          if (route.name === 'Feed') iconName = 'home';
          else if (route.name === 'Explorar') iconName = 'search';
          else if (route.name === 'MinhasReceitas') iconName = 'book';

          // Retorna o ícone correspondente
          return <Ionicons name={iconName as any} size={size} color={color} />;
        },
      })}
    >
      {/* Aba principal de Feed (receitas recentes ou publicações) */}
      <Tab.Screen name="Feed" component={FeedScreen} />

      {/* Aba de Explorar (busca e descoberta de novas receitas) */}
      <Tab.Screen name="Explorar" component={ExplorarScreen} />

      {/* Aba com as receitas criadas ou salvas pelo usuário */}
      <Tab.Screen name="MinhasReceitas" component={MinhasReceitasScreen} />
    </Tab.Navigator>
  );
}
