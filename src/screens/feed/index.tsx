// Importa hooks de navegação
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
// Importa React e componentes do React Native
import React from "react";
import { FlatList, Image, StyleSheet, Text, TouchableOpacity } from "react-native";
// Importa a tipagem do stack de navegação
import { RootStackParamList } from "../../navigation/AppStack";

// Define o tipo de cada receita
type ReceitaItem = {
  id: string;
  titulo: string;
  descricao: string;
  imagem: any;
  ingredientes: string[];
  preparo: string;
};

// Define a navegação para a tela de detalhes da receita
type NavigationProp = NativeStackNavigationProp<RootStackParamList, "Receita">;

// Componente principal da tela Feed
export default function FeedScreen() {
  const navigation = useNavigation<NavigationProp>();

  // Lista de receitas exibidas no feed
  const receitas: ReceitaItem[] = [
    {
      id: "1",
      titulo: "Bolo de Cenoura",
      descricao: "🥕 Bolo de Cenoura Fofinho com Cobertura de Chocolate", 
      imagem: require("../../../assets/images/bolo-de-cenoura.jpg"),
      ingredientes: [
        "3 cenouras", "2 colheres (sopa) de leite", "1 xícara de óleo", "3 ovos", 
        "2 xícaras (chá) de açúcar", "2 e ½ xícaras (chá) de farinha de trigo", 
        "1 colher (sopa) de fermento químico em pó"
      ],
      preparo: "\nPreaqueça o forno a 180 °C e unte uma forma média com manteiga e farinha.\n\nNo liquidificador, bata as cenouras picadas, os ovos e o óleo até obter um creme liso.\n\nEm uma tigela, misture o açúcar e a farinha.\n\nAdicione a mistura do liquidificador e mexa até ficar homogêneo.\n\nAcrescente o fermento e misture delicadamente com uma colher ou fouet.\n\nDespeje a massa na forma e leve ao forno por cerca de 35 a 45 minutos, ou até dourar e passar no teste do palito.\n\nCobertura\n\nEm uma panela, misture o açúcar, o chocolate, a manteiga e o leite.\n\nLeve ao fogo médio, mexendo sempre, até formar uma calda brilhante e levemente grossa.\n\nDespeje sobre o bolo ainda quente, espalhando bem para formar uma casquinha crocante.",
    },
    {
      id: "2",
      titulo: "Lasanha Caseira",
      descricao: "🍝 Lasanha Caseira Tradicional com Molho Branco e Bolonhesa",
      imagem: require("../../../assets/images/lasanha-caseira.jpg"),
      ingredientes: ["Massa de lasanha", "Carne moída", "Molho", "Queijo"],
      preparo: "Monte as camadas e asse até dourar.",
    },
    {
      id: "3",
      titulo: "Bolo de Macaxeira",
      descricao: "Bolo suculento de macaxeira.",
      imagem: require("../../../assets/images/bolo-de-macaxeira.jpg"),
      ingredientes: ["1 kg de macaxeira", "3 ovos", "1 pitada de sal", "Coco ralado a gosto (opcional)", "3 colheres (sopa) de manteiga (ou margarina)"],
      preparo: "\nPreaqueça o forno a 180 °C e unte uma forma média com manteiga e farinha.\n\nNo liquidificador, bata as cenouras picadas, os ovos e o óleo até obter um creme liso.\n\nEm uma tigela, misture o açúcar e a farinha.\n\nAdicione a mistura do liquidificador e mexa até ficar homogêneo.\n\nAcrescente o fermento e misture delicadamente com uma colher ou fouet.",
    },
    {
      id: "4",
      titulo: "Bolo de Banana",
      descricao: "Bolo suculento de banana.",
      imagem: require("../../../assets/images/bolo-de-banana.jpg"),
      ingredientes: ["4 bananas maduras", "3 ovos", "1 ½ xícara (chá) de farinha de trigo", "1 colher (sopa) de fermento químico em pó", "1 colher (chá) de canela em pó (opcional)"],
      preparo: "\nPreaqueça o forno a 180 °C e unte uma forma média com manteiga e farinha.\n\nNo liquidificador, bata as cenouras picadas, os ovos e o óleo até obter um creme liso.\n\nEm uma tigela, misture o açúcar e a farinha.\n\nAdicione a mistura do liquidificador e mexa até ficar homogêneo.\n\nAcrescente o fermento e misture delicadamente com uma colher ou fouet.",
    },
  ];

  return (
    // FlatList para renderizar a lista de receitas
    <FlatList
      data={receitas}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        // Cada card é clicável e leva para a tela de detalhes da receita
        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate("Receita", item)}
        >
          <Image source={item.imagem} style={styles.imagem} />
          <Text style={styles.titulo}>{item.titulo}</Text>
          <Text style={styles.descricao}>{item.descricao}</Text>
        </TouchableOpacity>
      )}
      contentContainerStyle={{ padding: 15 }}
    />
  );
}

// Estilos do Feed
const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },
  imagem: {
    width: "100%",
    height: 150,
    borderRadius: 8,
  },
  titulo: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 8,
  },
  descricao: {
    color: "#555",
    marginTop: 4,
  },
});
