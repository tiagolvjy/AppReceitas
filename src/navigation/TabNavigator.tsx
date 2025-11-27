// src/navigation/TabNavigator.tsx

import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import ExplorarScreen from '../screens/explorar';
import FeedScreen from '../screens/feed';

// Define os nomes das rotas do menu inferior (tabs)
export type TabParamList = {
  Feed: undefined;
  Explorar: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

export default function TabNavigator() {
  return (
    // Criação do menu de navegação inferior do aplicativo
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false, // oculta o cabeçalho superior
        tabBarActiveTintColor: '#ff7043', // cor do ícone ativo
        tabBarInactiveTintColor: '#999', // cor do ícone inativo
        tabBarStyle: { backgroundColor: '#fff', paddingBottom: 5, height: 60 },

        // Define ícones de acordo com a tela selecionada
        tabBarIcon: ({ color, size }) => {
          let iconName = 'home'; // ícone padrão
          if (route.name === 'Feed') iconName = 'home';
          else if (route.name === 'Explorar') iconName = 'search';
          // Retorna o ícone usando o Ionicons
          return <Ionicons name={iconName as any} size={size} color={color} />;
        },
      })}
    >
      {/* Define as telas associadas a cada aba */}
      <Tab.Screen name="Feed" component={FeedScreen} />
      <Tab.Screen name="Explorar" component={ExplorarScreen} />
    </Tab.Navigator>
  );
}
