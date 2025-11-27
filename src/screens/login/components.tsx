import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Input } from 'react-native-elements';

// Tipagem das props do componente InputRound
interface InputRoundProps {
  texto?: string; // Texto acima do input (opcional)
  icone: string; // Nome do ícone a ser exibido dentro do input
  placeholder: string; // Texto de placeholder
  senha?: boolean; // Define se o input é do tipo senha
  onChangeText(texto: string): void; // Função chamada ao alterar o valor
  onBlur?: any; // Evento de perda de foco (opcional)
}

// Componente InputRound
export function InputRound(props: InputRoundProps) {
  return (
    <View style={{ marginBottom: 15 }}>
      {/* Exibe o texto acima do input, se houver */}
      {props.texto && <Text style={styles.texto}>{props.texto}</Text>}

      {/* Input customizado usando react-native-elements */}
      <Input
        onBlur={props.onBlur}
        placeholder={props.placeholder} // Placeholder do input
        leftIcon={{ name: props.icone, color: 'white' }} // Ícone à esquerda
        placeholderTextColor="white" // Cor do placeholder
        inputContainerStyle={styles.containerInput} // Estilo do container do input
        onChangeText={props.onChangeText} // Função chamada ao digitar
        secureTextEntry={props.senha} // Se true, oculta o texto (senha)
        inputStyle={{ color: 'white' }} // Cor do texto digitado
      />
    </View>
  );
}

// Estilos do componente
const styles = StyleSheet.create({
  texto: {
    fontSize: 18,
    color: 'white',
    marginBottom: 5,
  },
  containerInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)', // Fundo semi-transparente
    borderRadius: 30, // Bordas arredondadas
    paddingHorizontal: 15, // Espaçamento interno horizontal
    paddingVertical: 5, // Espaçamento interno vertical
  },
});
