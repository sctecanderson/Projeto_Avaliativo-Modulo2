import { useState } from "react";
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import BotaoAcao from "../components/BotaoAcao";
import CampoTexto from "../components/CampoTexto";
import MarcaBruscando from "../components/MarcaBruscando";
import { useAuth } from "../contexts/AuthContext";
import { ErroDeCredenciais } from "../services/auth";
import { cores, espaco } from "../theme/tema";

export default function Login() {
  const { entrar } = useAuth();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function enviar() {
    if (email.trim() === "" || senha === "") {
      setErro("Preencha o e-mail e a senha.");
      return;
    }

    setErro("");
    setEnviando(true);

    try {
      await entrar(email, senha);
    } catch (falha) {
      setErro(
        falha instanceof ErroDeCredenciais
          ? falha.message
          : "Não foi possível conectar ao servidor. Tente de novo.",
      );
      setEnviando(false);
    }
  }

  return (
    <KeyboardAvoidingView style={estilos.tela} behavior="padding">
    <ScrollView
      style={estilos.tela}
      contentContainerStyle={estilos.conteudo}
      keyboardShouldPersistTaps="handled"
    >
      <View style={estilos.cabecalho}>
        <Image
          source={require("../../assets/ilustracoes/slide-3.png")}
          style={estilos.ilustracao}
          resizeMode="contain"
          accessibilityIgnoresInvertColors
        />
        <MarcaBruscando altura={52} />
        <Text style={estilos.subtitulo}>
          Perdeu? Bruscando, volta pra você.{"\n"}Entre para publicar achados e perdidos do seu bairro.
        </Text>
      </View>

      <CampoTexto
        rotulo="E-mail"
        value={email}
        onChangeText={setEmail}
        placeholder="voce@exemplo.com"
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="email-address"
      />
      <CampoTexto
        rotulo="Senha"
        value={senha}
        onChangeText={setSenha}
        placeholder="Sua senha"
        secureTextEntry
      />

      {erro !== "" && <Text style={estilos.erro}>{erro}</Text>}

      {enviando ? (
        <ActivityIndicator size="large" color={cores.primaria} />
      ) : (
        <BotaoAcao texto="Entrar" icone="log-in-outline" onPress={enviar} />
      )}
    </ScrollView>
    </KeyboardAvoidingView>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  conteudo: {
    gap: espaco.medio,
    padding: espaco.grande,
  },
  cabecalho: {
    alignItems: "center",
    gap: espaco.pequeno,
    marginBottom: espaco.medio,
  },
  ilustracao: {
    width: 190,
    height: 190,
  },
  titulo: {
    color: cores.texto,
    fontSize: 26,
    fontWeight: "800",
  },
  subtitulo: {
    color: cores.textoSuave,
    textAlign: "center",
  },
  erro: {
    color: cores.erro,
    fontWeight: "600",
    textAlign: "center",
  },
});
