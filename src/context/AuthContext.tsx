import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useEffect, useState } from 'react';

// 🔒 Tipo que define o formato do contexto de autenticação
// Ele informa quais dados e funções estarão disponíveis para os componentes que usam esse contexto
type AuthContextType = {
  logado: boolean; // indica se o usuário está logado
  logar: (usuario: any) => Promise<void>; // função para efetuar login
  deslogar: () => Promise<void>; // função para efetuar logout
};

// 🧩 Cria o contexto de autenticação com valores padrão
// Esses valores são substituídos pelo AuthProvider quando o app é executado
export const AuthContext = createContext<AuthContextType>({
  logado: false,
  logar: async () => {},
  deslogar: async () => {},
});

// 🏠 Componente que fornece (Provider) o contexto para o restante do app
// Envolve toda a aplicação para que qualquer tela possa acessar as informações de login
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  // Estado que guarda se o usuário está logado ou não
  const [logado, setLogado] = useState<boolean>(false);

  // 🔍 Efeito executado ao abrir o app
  // Verifica se há um usuário salvo no AsyncStorage e atualiza o estado "logado"
  useEffect(() => {
    const verificarLogin = async () => {
      const usuario = await AsyncStorage.getItem('usuarioLogado');
      setLogado(!!usuario); // se houver usuário salvo, define logado = true
    };
    verificarLogin();
  }, []);

  // 🔑 Função para logar o usuário
  // Salva os dados no AsyncStorage e define o estado como logado
  const logar = async (usuario: any) => {
    await AsyncStorage.setItem('usuarioLogado', JSON.stringify(usuario));
    setLogado(true);
  };

  // 🚪 Função para deslogar o usuário
  // Remove os dados do AsyncStorage e define o estado como deslogado
  const deslogar = async () => {
    await AsyncStorage.removeItem('usuarioLogado');
    setLogado(false);
  };

  // 🔁 Torna as funções e o estado disponíveis para todos os componentes filhos
  return (
    <AuthContext.Provider value={{ logado, logar, deslogar }}>
      {children}
    </AuthContext.Provider>
  );
};
