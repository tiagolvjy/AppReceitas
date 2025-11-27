import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";
import { RootStackParamList } from "../../navigation/AppStack";

// Tipo da rota para ter acesso aos parâmetros da tela Receita
type ReceitaRouteProp = RouteProp<RootStackParamList, "Receita">;

export default function ReceitaScreen() {
  const route = useRoute<ReceitaRouteProp>(); // pega os parâmetros passados na navegação
  const navigation = useNavigation();
  const { titulo, descricao, imagem, ingredientes = [], preparo = "" } = route.params;

  const [salvo, setSalvo] = useState(false); // estado que indica se a receita já foi salva

  // Carrega o estado da receita salva ao abrir a tela
  useEffect(() => {
    const carregarSalvo = async () => {
      try {
        const stored = await AsyncStorage.getItem("receitasSalvas");
        if (stored) {
          const receitasSalvas = JSON.parse(stored) as string[];
          setSalvo(receitasSalvas.includes(titulo)); // verifica se a receita já está salva
        }
      } catch (err) {
        console.log("Erro ao carregar estado da receita:", err);
      }
    };
    carregarSalvo();
  }, [titulo]);

  // Função para salvar ou remover a receita
  const toggleSalvarReceita = async () => {
    try {
      const stored = await AsyncStorage.getItem("receitasSalvas");
      let receitasSalvas: string[] = stored ? JSON.parse(stored) : [];

      if (salvo) {
        // Remove se já estiver salva
        receitasSalvas = receitasSalvas.filter((t) => t !== titulo);
      } else {
        // Adiciona se não estiver salva
        receitasSalvas.push(titulo);
      }

      await AsyncStorage.setItem("receitasSalvas", JSON.stringify(receitasSalvas));
      setSalvo(!salvo); // atualiza o estado local
    } catch (err) {
      console.log("Erro ao salvar receita:", err);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* 🔙 Botão de voltar */}
      <TouchableOpacity style={styles.voltar} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color="#333" />
        <Text style={styles.textoVoltar}>Voltar</Text>
      </TouchableOpacity>

      {/* Imagem da receita */}
      <Image source={imagem} style={styles.imagem} />

      {/* Título e descrição */}
      <Text style={styles.titulo}>{titulo}</Text>
      <Text style={styles.descricao}>{descricao}</Text>

      {/* Ingredientes */}
      <Text style={styles.subtitulo}>Ingredientes</Text>
      {ingredientes.map((ing, i) => (
        <Text key={i} style={styles.texto}>{`• ${ing}`}</Text>
      ))}

      {/* Modo de preparo */}
      <Text style={styles.subtitulo}>Modo de Preparo</Text>
      <Text style={styles.texto}>{preparo}</Text>

      {/* Botão para salvar ou remover a receita */}
      <TouchableOpacity
        style={[styles.botaoSalvar, { backgroundColor: salvo ? "#999" : "#ff7043" }]}
        onPress={toggleSalvarReceita}
      >
        <Text style={styles.textoBotao}>
          {salvo ? "Receita Salva ❤️" : "Salvar Receita ❤️"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 15 },
  voltar: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  textoVoltar: { fontSize: 16, color: "#333", marginLeft: 5 },
  imagem: { width: "100%", height: 200, borderRadius: 10 },
  titulo: { fontSize: 24, fontWeight: "bold", marginTop: 10, color: "#333" },
  descricao: { fontSize: 16, color: "#666", marginVertical: 10 },
  subtitulo: { fontSize: 18, fontWeight: "bold", marginTop: 15, color: "#444" },
  texto: { fontSize: 16, color: "#555", marginBottom: 5 },
  botaoSalvar: { paddingVertical: 12, borderRadius: 10, alignItems: "center", marginTop: 25 },
  textoBotao: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
