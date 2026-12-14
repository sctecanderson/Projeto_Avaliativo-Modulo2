import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
} from "react-native";
import BotaoAcao from "../components/BotaoAcao";
import CampoTexto from "../components/CampoTexto";
import { useAuth } from "../contexts/AuthContext";
import { ErroDeCadastro } from "../services/auth";
import { cadastroSchema, FormularioCadastro } from "../schemas/cadastro";
import { cores, espaco } from "../theme/tema";

export default function Cadastro() {
  const { criarConta } = useAuth();
  const [erroGeral, setErroGeral] = useState("");
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormularioCadastro>({
    resolver: zodResolver(cadastroSchema),
    defaultValues: { nome: "", whatsapp: "", email: "", senha: "" },
  });

  async function enviar(dados: FormularioCadastro) {
    setErroGeral("");

    try {
      await criarConta(dados);
    } catch (falha) {
      setErroGeral(
        falha instanceof ErroDeCadastro
          ? falha.message
          : "Não foi possível conectar. Confira a internet e tente de novo.",
      );
    }
  }

  return (
    <KeyboardAvoidingView style={estilos.tela} behavior="padding">
      <ScrollView contentContainerStyle={estilos.conteudo} keyboardShouldPersistTaps="handled">
        <Text style={estilos.subtitulo}>
          Crie sua conta para publicar e falar com quem achou ou perdeu algo em Brusque.
        </Text>

        <Controller
          control={control}
          name="nome"
          render={({ field }) => (
            <CampoTexto
              rotulo="Nome"
              icone="person-outline"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              placeholder="Como quer ser chamado"
              erro={errors.nome?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="whatsapp"
          render={({ field }) => (
            <CampoTexto
              rotulo="WhatsApp"
              icone="logo-whatsapp"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              placeholder="47 99999-0000"
              keyboardType="phone-pad"
              erro={errors.whatsapp?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="email"
          render={({ field }) => (
            <CampoTexto
              rotulo="E-mail"
              icone="mail-outline"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              placeholder="voce@exemplo.com"
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="email-address"
              erro={errors.email?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="senha"
          render={({ field }) => (
            <CampoTexto
              rotulo="Senha"
              icone="lock-closed-outline"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              placeholder="Mínimo de 6 caracteres"
              secureTextEntry
              erro={errors.senha?.message}
            />
          )}
        />

        {erroGeral !== "" && <Text style={estilos.erro}>{erroGeral}</Text>}

        {isSubmitting ? (
          <ActivityIndicator size="large" color={cores.primaria} />
        ) : (
          <BotaoAcao
            texto="Criar conta"
            icone="person-add-outline"
            onPress={handleSubmit(enviar)}
          />
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  conteudo: { gap: espaco.medio, padding: espaco.grande },
  subtitulo: { color: cores.textoSuave, textAlign: "center" },
  erro: { color: cores.erro, fontWeight: "600", textAlign: "center" },
});
