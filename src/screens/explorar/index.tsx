// Importa o AsyncStorage para salvar e recuperar os favoritos localmente
import AsyncStorage from "@react-native-async-storage/async-storage";
// Importa a navegação entre telas
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
// Importa React e hooks para estado e efeitos
import React, { useEffect, useState } from "react";
// Importa componentes visuais do React Native
import {
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import type { RootStackParamList } from "../../navigation/AppStack";

// Pega a largura da tela do dispositivo (usado para dimensionar os cards)
const { width } = Dimensions.get("window");

// Lista fixa de receitas populares (dados de exemplo)
const receitasPopulares = [
  {
    id: "1",
    titulo: "Panqueca Doce",
    descricao: "Deliciosa e fácil de preparar!",
    imagem: require("../../../assets/images/panqueca-doce.jpg"),
    ingredientes: ["2 ovos", "1 xícara de farinha", "1 xícara de leite", "açúcar a gosto"],
    preparo: "Misture tudo e frite pequenas porções até dourar dos dois lados.",
  },
  {
    id: "2",
    titulo: "Pizza Caseira",
    descricao: "Massa fofinha e sabor irresistível.",
    imagem: require("../../../assets/images/pizza-caseira.jpg"),
    ingredientes: ["2 xícaras de farinha", "1 ovo", "1 colher de fermento", "molho e queijo"],
    preparo: "Misture os ingredientes, abra a massa e leve ao forno por 25 minutos.",
  },
  {
    id: "3",
    titulo: "Brownie de Chocolate",
    descricao: "Crocante por fora e molhadinho por dentro.",
    imagem: require("../../../assets/images/brownie.jpg"),
    ingredientes: ["200g chocolate", "3 ovos", "1 xícara de açúcar", "1/2 xícara de farinha"],
    preparo: "Derreta o chocolate, adicione os ingredientes e asse por 30 minutos.",
  },
  {
    id: "4",
    titulo: "Bolo de Morango",
    descricao: "Delicioso bolo de morango.",
    imagem: require("../../../assets/images/bolo-de-morango.jpg"),
    ingredientes: [
      "200g chocolate",
      "3 ovos",
      "1 xícara de açúcar",
      "1/2 xícara de farinha",
      "10 morangos frescos",
    ],
    preparo: "Adicione os ingredientes e asse por 30 minutos.",
  },
];

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

// Componente principal da tela "Explorar"
export default function ExplorarScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [favoritos, setFavoritos] = useState<string[]>([]); // IDs das receitas marcadas como favoritas
  const [searchQuery, setSearchQuery] = useState(""); // Texto digitado na busca

  // Carrega os favoritos armazenados no AsyncStorage quando a tela inicia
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

  // Alterna o estado de favorito (adiciona ou remove da lista)
  const toggleFavorito = async (id: string) => {
    let novosFavoritos: string[];

    // Se já é favorito, remove; senão, adiciona
    if (favoritos.includes(id)) {
      novosFavoritos = favoritos.filter((fid) => fid !== id);
    } else {
      novosFavoritos = [...favoritos, id];
    }

    // Atualiza o estado local e salva no AsyncStorage
    setFavoritos(novosFavoritos);
    try {
      await AsyncStorage.setItem("favoritos", JSON.stringify(novosFavoritos));
    } catch (err) {
      console.log("Erro ao salvar favoritos:", err);
    }
  };

  // Filtra as receitas pelo texto digitado na busca
  const receitasFiltradas = receitasPopulares.filter((r) =>
    r.titulo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* Campo de pesquisa */}
      <TextInput
        style={styles.inputSearch}
        placeholder="Pesquisar receitas..."
        placeholderTextColor={"#000"}
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      {/* Título da seção */}
      <Text style={styles.titulo}>🍳 Receitas Populares</Text>

      {/* Lista de receitas em formato de grade (2 colunas) */}
      <FlatList
        data={receitasFiltradas}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.linha}
        renderItem={({ item }) => {
          const isFav = favoritos.includes(item.id); // Verifica se é favorito

          return (
            <TouchableOpacity
              style={styles.card}
              // Ao clicar em uma receita, abre a tela de detalhes
              onPress={() =>
                navigation.navigate("Receita", {
                  titulo: item.titulo,
                  descricao: item.descricao,
                  imagem: item.imagem,
                  ingredientes: item.ingredientes,
                  preparo: item.preparo,
                })
              }
            >
              {/* Imagem do prato */}
              <Image source={item.imagem} style={styles.imagem} />

              {/* Conteúdo do card (nome e descrição) */}
              <View style={styles.cardConteudo}>
                <Text style={styles.texto}>{item.titulo}</Text>
                <Text style={styles.descricao} numberOfLines={2}>
                  {item.descricao}
                </Text>
              </View>

              {/* Ícone de favorito (coração) */}
              <TouchableOpacity
                style={styles.botaoFavorito}
                onPress={() => toggleFavorito(item.id)}
              >
                <Text style={{ fontSize: 22 }}>{isFav ? "❤️" : "🤍"}</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

// Estilos da tela
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingTop: 50,
    paddingHorizontal: 10,
  },
  inputSearch: {
    height: 40,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 10,
    backgroundColor: "#fff",
    color: "#000",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
    textAlign: "center",
  },
  linha: {
    justifyContent: "space-between",
  },
  card: {
    width: (width - 40) / 2, // Define metade da largura da tela
    backgroundColor: "#fff",
    borderRadius: 15,
    marginBottom: 20,
    overflow: "hidden",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5, // sombra no Android
  },
  imagem: {
    width: "100%",
    height: 130,
  },
  cardConteudo: {
    padding: 10,
    alignItems: "center",
  },
  texto: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
  },
  descricao: {
    fontSize: 13,
    color: "#777",
    textAlign: "center",
    marginTop: 4,
  },
  botaoFavorito: {
    position: "absolute",
    top: 8,
    right: 10,
  },
});
