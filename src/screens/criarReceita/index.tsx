// Importa o AsyncStorage para salvar as receitas localmente no dispositivo
import AsyncStorage from "@react-native-async-storage/async-storage";
// Importa funções de navegação
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
// Importa o ImagePicker do Expo para tirar foto com a câmera
import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
// Importa componentes básicos do React Native
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity
} from "react-native";
import type { RootStackParamList } from "../../navigation/AppStack";

// Define o tipo de navegação para o stack principal
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

// Tela principal para criar nova receita
export default function CriarReceitaScreen() {
  const navigation = useNavigation<NavigationProp>();

  // Estados para armazenar os dados digitados pelo usuário
  const [imagem, setImagem] = useState<string | null>(null);
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [modoPreparo, setModoPreparo] = useState("");

  // Função para abrir a câmera e tirar foto do prato
  const abrirCamera = async () => {
    // Solicita permissão de uso da câmera
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permissão necessária", "É necessário permitir o uso da câmera.");
      return;
    }

    // Abre a câmera e captura a imagem
    const resultado = await ImagePicker.launchCameraAsync({
      allowsEditing: true, // permite recortar a foto
      aspect: [4, 3], // formato padrão
      quality: 0.5, // qualidade média para não pesar no armazenamento
    });

    // Se o usuário tirou uma foto, salva a URI da imagem
    if (!resultado.canceled) {
      setImagem(resultado.assets[0].uri);
    }
  };

  // Função para salvar a receita localmente no AsyncStorage
  const salvarReceita = async () => {
    // Verifica se os campos obrigatórios estão preenchidos
    if (!titulo || !descricao || !modoPreparo) {
      Alert.alert("Atenção", "Preencha todos os campos.");
      return;
    }

    try {
      // Cria o objeto com os dados da nova receita
      const novasReceitas = {
        id: Date.now().toString(), // gera ID único baseado na hora atual
        titulo,
        descricao,
        modoPreparo,
        imagem,
        ingredientes: [], // futuramente pode ser expandido
      };

      // Busca as receitas já salvas anteriormente
      const stored = await AsyncStorage.getItem("minhasReceitas");
      const receitasExistentes = stored ? JSON.parse(stored) : [];

      // Adiciona a nova receita no início da lista
      await AsyncStorage.setItem(
        "minhasReceitas",
        JSON.stringify([novasReceitas, ...receitasExistentes])
      );

      // Mensagem de sucesso e limpeza dos campos
      Alert.alert("Sucesso", "Receita salva com sucesso!");
      setImagem(null);
      setTitulo("");
      setDescricao("");
      setModoPreparo("");
    } catch (err) {
      console.log("Erro ao salvar receita:", err);
      Alert.alert("Erro", "Não foi possível salvar a receita.");
    }
  };

  // Interface da tela
  return (
    <ScrollView style={styles.container}>
      {/* Botão para voltar à tela anterior */}
      <TouchableOpacity style={styles.botaoVoltar} onPress={() => navigation.goBack()}>
        <Text style={styles.textoVoltar}>← Voltar</Text>
      </TouchableOpacity>

      <Text style={styles.titulo}>Criar Nova Receita 🍳</Text>

      {/* Se já tirou foto, mostra imagem; caso contrário, botão para tirar foto */}
      <TouchableOpacity style={styles.botaoImagem} onPress={abrirCamera}>
        {imagem ? (
          <Image source={{ uri: imagem }} style={styles.imagem} />
        ) : (
          <Text style={styles.botaoTexto}>Tirar Foto do Prato</Text>
        )}
      </TouchableOpacity>

      {/* Campo para o nome da receita */}
      <TextInput
        placeholder="Nome da receita"
        placeholderTextColor="#000"
        style={styles.input}
        value={titulo}
        onChangeText={setTitulo}
      />

      {/* Campo para descrição breve */}
      <TextInput
        placeholder="Descrição"
        placeholderTextColor="#000"
        style={[styles.input, { height: 60 }]}
        value={descricao}
        onChangeText={setDescricao}
        multiline
      />

      {/* Campo para modo de preparo / ingredientes */}
      <TextInput
        placeholder="Modo de preparo / ingredientes"
        placeholderTextColor="#000"
        style={[styles.input, { height: 120 }]}
        value={modoPreparo}
        onChangeText={setModoPreparo}
        multiline
      />

      {/* Botão para salvar os dados */}
      <TouchableOpacity style={styles.botaoSalvar} onPress={salvarReceita}>
        <Text style={styles.textoBotao}>Salvar Receita</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// Estilos da tela
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#fff",
  },
  botaoVoltar: {
    marginBottom: 10,
  },
  textoVoltar: {
    fontSize: 16,
    color: "#ff7043",
    fontWeight: "bold",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
    textAlign: "center",
  },
  botaoImagem: {
    backgroundColor: "#ff7043",
    height: 150,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
    overflow: "hidden",
  },
  botaoTexto: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  imagem: {
    width: "100%",
    height: "100%",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    fontSize: 16,
    color: "#000",
  },
  botaoSalvar: {
    backgroundColor: "#ff7043",
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 30,
  },
  textoBotao: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
