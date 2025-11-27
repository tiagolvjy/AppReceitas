import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { Formik } from "formik";
import React from "react";
import {
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
} from "react-native";
import { Button } from "react-native-elements";
import * as Yup from "yup";
import { RootStackParamList } from "../../navigation/AppStack";
import { InputRound } from "../login/components";

type Props = NativeStackScreenProps<RootStackParamList, "Cadastro">;

export default function CadastroScreen({ navigation }: Props) {
  // Esquema de validação dos campos com Yup
  const validationSchema = Yup.object().shape({
    nome: Yup.string().required("Digite seu nome"),
    email: Yup.string().email("Email inválido").required("Digite seu email"),
    senha: Yup.string()
      .min(6, "A senha deve ter no mínimo 6 caracteres")
      .required("Digite sua senha"),
    confirmarSenha: Yup.string()
      .oneOf([Yup.ref("senha"), undefined], "As senhas não coincidem")
      .required("Confirme sua senha"),
  });

  // Função chamada ao enviar o formulário de cadastro
  const handleSubmit = (values: any) => {
    alert(`Cadastro realizado!\nNome: ${values.nome}\nEmail: ${values.email}`);
    navigation.navigate("Login"); // redireciona para a tela de login
  };

  return (
    // Imagem de fundo e configuração do layout principal
    <ImageBackground
      source={require("../../../assets/images/background.jpeg")}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar style="light" translucent backgroundColor="transparent" />

      {/* Garante que o teclado não sobreponha os campos no iOS/Android */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView contentContainerStyle={styles.overlay}>
          <Text style={styles.logo}>Cadastro</Text>

          {/* Formulário controlado pelo Formik */}
          <Formik
            initialValues={{
              nome: "",
              email: "",
              senha: "",
              confirmarSenha: "",
            }}
            onSubmit={handleSubmit}
            validationSchema={validationSchema}
          >
            {({
              handleChange,
              handleSubmit,
              values,
              errors,
              touched,
              handleBlur,
            }) => (
              <>
                {/* Campo de nome */}
                <InputRound
                  placeholder="Nome"
                  icone="person"
                  texto={touched.nome && errors.nome ? errors.nome : undefined}
                  onChangeText={handleChange("nome")}
                  onBlur={handleBlur("nome")}
                />
                {/* Campo de email */}
                <InputRound
                  placeholder="Email"
                  icone="email"
                  texto={touched.email && errors.email ? errors.email : undefined}
                  onChangeText={handleChange("email")}
                  onBlur={handleBlur("email")}
                />
                {/* Campo de senha */}
                <InputRound
                  placeholder="Senha"
                  icone="lock"
                  senha
                  texto={touched.senha && errors.senha ? errors.senha : undefined}
                  onChangeText={handleChange("senha")}
                  onBlur={handleBlur("senha")}
                />
                {/* Campo de confirmação de senha */}
                <InputRound
                  placeholder="Confirmar Senha"
                  icone="lock"
                  senha
                  texto={
                    touched.confirmarSenha && errors.confirmarSenha
                      ? errors.confirmarSenha
                      : undefined
                  }
                  onChangeText={handleChange("confirmarSenha")}
                  onBlur={handleBlur("confirmarSenha")}
                />

                {/* Botão principal de cadastro */}
                <Button
                  title="Cadastrar"
                  buttonStyle={styles.button}
                  titleStyle={styles.buttonTitle}
                  onPress={handleSubmit as any}
                />

                {/* Link para voltar ao login */}
                <Text
                  style={styles.loginLink}
                  onPress={() => navigation.navigate("Login")}
                >
                  Já possui conta?{" "}
                  <Text style={styles.loginLinkHighlight}>Faça login</Text>
                </Text>
              </>
            )}
          </Formik>
        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

// Estilização da tela
const styles = StyleSheet.create({
  background: { flex: 1, width: "100%", height: "100%" },
  overlay: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "stretch",
    backgroundColor: "rgba(0,0,0,0.4)",
    paddingHorizontal: 30,
    paddingVertical: 40,
  },
  logo: {
    color: "#fff",
    fontSize: 46,
    textAlign: "center",
    fontWeight: "bold",
    marginBottom: 40,
  },
  button: {
    borderRadius: 30,
    marginTop: 20,
    backgroundColor: "#FF7A00",
    paddingVertical: 14,
  },
  buttonTitle: { fontSize: 18, fontWeight: "600", color: "#fff" },
  loginLink: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 16,
    marginTop: 30,
    textAlign: "center",
  },
  loginLinkHighlight: {
    color: "#FF7A00",
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});
