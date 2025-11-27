import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React, { useEffect, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import type { RootStackParamList } from "../../navigation/AppStack";

const { width } = Dimensions.get("window"); // largura da tela para calcular os cards

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function MinhasReceitasScreen() {
  const navigation = useNavigation<NavigationProp>();

  const [favoritos, setFavoritos] = useState<string[]>([]); // lista de IDs de receitas favoritas
  const [receitasUsuario, setReceitasUsuario] = useState<any[]>([]); // lista de receitas salvas pelo usuário

  // Carregar favoritos do AsyncStorage ao montar o componente
  useEffect(() => {
    const loadFavoritos = async () => {
      try {
        const stored = await AsyncStorage.getItem("favoritos");
        if (stored) setFavoritos(JSON.parse(stored));
      } catch (err) {
        console.log("Erro ao carregar favoritos:", err);
      }
    };
    loadFavoritos();
  }, []);

  // Atualizar receitas ao focar na tela (quando o usuário retorna à tela)
  useFocusEffect(
    React.useCallback(() => {
      const carregarReceitas = async () => {
        try {
          const stored = await AsyncStorage.getItem("minhasReceitas");
          setReceitasUsuario(stored ? JSON.parse(stored) : []);
        } catch (err) {
          console.log("Erro ao carregar receitas:", err);
        }
      };
      carregarReceitas();
    }, [])
  );

  // Adicionar ou remover receita dos favoritos
  const toggleFavorito = async (id: string) => {
    const novosFavoritos = favoritos.includes(id)
      ? favoritos.filter((fid) => fid !== id) // remover se já estiver
      : [...favoritos, id]; // adicionar se não estiver
    setFavoritos(novosFavoritos);
    await AsyncStorage.setItem("favoritos", JSON.stringify(novosFavoritos));
  };

  // Navegar para tela de login (botão "Sair")
  const handleSair = () => {
    navigation.navigate("Login" as never);
  };

  // Renderiza cada card de receita
  const renderItem = ({ item }: { item: any }) => {
    const isFav = favoritos.includes(item.id);

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          navigation.navigate("Receita", {
            titulo: item.titulo,
            descricao: item.descricao,
            imagem: item.imagem
              ? { uri: item.imagem } // se imagem do usuário for URI
              : require("../../../assets/images/background.jpeg"), // fallback
            ingredientes: item.ingredientes || [],
            preparo: item.modoPreparo || "",
          })
        }
      >
        {/* Imagem da receita */}
        <Image
          source={
            typeof item.imagem === "string" ? { uri: item.imagem } : item.imagem
          }
          style={styles.imagem}
        />

        {/* Conteúdo do card */}
        <View style={styles.cardConteudo}>
          <Text style={styles.texto}>{item.titulo}</Text>
          <Text style={styles.descricao} numberOfLines={2}>
            {item.descricao}
          </Text>
        </View>

        {/* Botão de favoritar */}
        <TouchableOpacity
          style={styles.botaoFavorito}
          onPress={() => toggleFavorito(item.id)}
        >
          <Text style={{ fontSize: 22 }}>{isFav ? "❤️" : "🤍"}</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Botão sair no topo direito */}
      <TouchableOpacity style={styles.botaoSair} onPress={handleSair}>
        <Text style={styles.textoSair}>Sair</Text>
      </TouchableOpacity>

      {/* Título da tela */}
      <Text style={styles.titulo}>🍴 Minhas Receitas</Text>

      {/* Se não houver receitas */}
      {receitasUsuario.length === 0 ? (
        <View style={styles.semReceitasContainer}>
          <Text style={styles.semReceitasTexto}>
            Você ainda não tem receitas. Clique no "+" para criar a primeira!
          </Text>
        </View>
      ) : (
        <FlatList
          data={receitasUsuario}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.linha}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 120 }}
        />
      )}

      {/* Botão flutuante para criar nova receita */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate("CriarReceita")}
      >
        <Text style={styles.fabTexto}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5", paddingTop: 50 },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
    textAlign: "center",
  },
  linha: { justifyContent: "space-between" },
  card: {
    width: (width - 40) / 2, // dois cards por linha
    backgroundColor: "#fff",
    borderRadius: 15,
    marginBottom: 20,
    overflow: "hidden",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  imagem: { width: "100%", height: 130 },
  cardConteudo: { padding: 10, alignItems: "center" },
  texto: { fontSize: 16, fontWeight: "bold", color: "#333" },
  descricao: { fontSize: 13, color: "#777", textAlign: "center", marginTop: 4 },
  botaoFavorito: { position: "absolute", top: 8, right: 10 },
  fab: {
    position: "absolute",
    bottom: 25,
    right: 25,
    backgroundColor: "#ff7043",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  fabTexto: { fontSize: 36, color: "#fff", fontWeight: "bold" },
  botaoSair: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#ff7043",
    borderRadius: 15,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  textoSair: { color: "#ffffffff", fontSize: 14, fontWeight: "bold" },
  semReceitasContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 50,
  },
  semReceitasTexto: { color: "#777", fontSize: 16, textAlign: "center" },
});
