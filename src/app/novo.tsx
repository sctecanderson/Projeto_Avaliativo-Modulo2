import { zodResolver } from "@hookform/resolvers/zod";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import BotaoAcao from "../components/BotaoAcao";
import CameraFoto from "../components/CameraFoto";
import CampoTexto from "../components/CampoTexto";
import Chip from "../components/Chip";
import { useAuth } from "../contexts/AuthContext";
import { useItens } from "../contexts/ItensContext";
import { useLocalizacao } from "../hooks/useLocalizacao";
import { FormularioItem, itemSchema } from "../schemas/item";
import { criarItem } from "../services/itens";
import { vibrarSucesso } from "../services/vibracao";
import { cores, espaco, raio } from "../theme/tema";
import { CATEGORIAS } from "../types";
import { montarNovoItem } from "../utils/novoItem";

const MENSAGEM_DE_FALHA_AO_PUBLICAR =
  "Não foi possível publicar. Verifique a conexão e tente de novo.";

export default function Novo() {
  const router = useRouter();
  const { usuario } = useAuth();
  const { recarregar } = useItens();
  const { coordenada, buscando, aviso, marcarLocalizacao, removerLocalizacao } =
    useLocalizacao();

  const [foto, setFoto] = useState<string | null>(null);
  const [tirandoFoto, setTirandoFoto] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [erroDeEnvio, setErroDeEnvio] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormularioItem>({
    resolver: zodResolver(itemSchema),
    defaultValues: { titulo: "", descricao: "", local: "" },
  });

  async function publicar(formulario: FormularioItem) {
    if (!usuario) {
      return;
    }

    setEnviando(true);
    setErroDeEnvio(null);

    try {
      await criarItem(montarNovoItem(formulario, usuario, foto, coordenada));
      vibrarSucesso();
      await recarregar();
      router.back();
    } catch {
      setErroDeEnvio(MENSAGEM_DE_FALHA_AO_PUBLICAR);
      setEnviando(false);
    }
  }

  if (tirandoFoto) {
    return (
      <CameraFoto
        aoTirar={(uri) => {
          setFoto(uri);
          setTirandoFoto(false);
        }}
        aoCancelar={() => setTirandoFoto(false)}
      />
    );
  }

  return (
    <ScrollView
      style={estilos.tela}
      contentContainerStyle={estilos.conteudo}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={estilos.rotulo}>O que aconteceu?</Text>
      <Controller
        control={control}
        name="tipo"
        render={({ field: { value, onChange } }) => (
          <View style={estilos.linhaDeChips}>
            <Chip texto="Perdi" ativo={value === "perdido"} onPress={() => onChange("perdido")} />
            <Chip texto="Achei" ativo={value === "achado"} onPress={() => onChange("achado")} />
          </View>
        )}
      />
      {errors.tipo && <Text style={estilos.erro}>{errors.tipo.message}</Text>}

      <Controller
        control={control}
        name="titulo"
        render={({ field: { value, onChange, onBlur } }) => (
          <CampoTexto
            rotulo="Título"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            placeholder="Ex.: Chave com chaveiro azul"
            erro={errors.titulo?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="descricao"
        render={({ field: { value, onChange, onBlur } }) => (
          <CampoTexto
            rotulo="Descrição"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            placeholder="Cor, tamanho, marcas, onde estava..."
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            style={estilos.campoGrande}
            erro={errors.descricao?.message}
          />
        )}
      />

      <Text style={estilos.rotulo}>Categoria</Text>
      <Controller
        control={control}
        name="categoria"
        render={({ field: { value, onChange } }) => (
          <View style={estilos.linhaDeChips}>
            {CATEGORIAS.map((categoria) => (
              <Chip
                key={categoria}
                texto={categoria}
                ativo={value === categoria}
                onPress={() => onChange(categoria)}
              />
            ))}
          </View>
        )}
      />
      {errors.categoria && (
        <Text style={estilos.erro}>{errors.categoria.message}</Text>
      )}

      <Controller
        control={control}
        name="local"
        render={({ field: { value, onChange, onBlur } }) => (
          <CampoTexto
            rotulo="Onde?"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            placeholder="Ex.: Praça Barão de Schneeburg, Centro"
            erro={errors.local?.message}
          />
        )}
      />

      <View style={estilos.bloco}>
        <Text style={estilos.rotulo}>Foto (opcional)</Text>
        {foto ? (
          <>
            <Image source={{ uri: foto }} style={estilos.miniatura} />
            <BotaoAcao
              texto="Remover foto"
              icone="trash-outline"
              variante="contorno"
              cor={cores.erro}
              onPress={() => setFoto(null)}
            />
          </>
        ) : (
          <BotaoAcao
            texto="Tirar foto"
            icone="camera-outline"
            variante="contorno"
            onPress={() => setTirandoFoto(true)}
          />
        )}
      </View>

      <View style={estilos.bloco}>
        <Text style={estilos.rotulo}>Localização (opcional)</Text>
        {coordenada && (
          <View style={estilos.localizacaoMarcada}>
            <Ionicons name="checkmark-circle" size={20} color={cores.achado} />
            <Text style={estilos.textoDaLocalizacao}>
              Localização marcada ({coordenada.latitude.toFixed(5)},{" "}
              {coordenada.longitude.toFixed(5)})
            </Text>
          </View>
        )}
        {aviso && <Text style={estilos.erro}>{aviso}</Text>}
        {buscando ? (
          <ActivityIndicator color={cores.primaria} />
        ) : coordenada ? (
          <BotaoAcao
            texto="Remover localização"
            icone="close-circle-outline"
            variante="contorno"
            cor={cores.erro}
            onPress={removerLocalizacao}
          />
        ) : (
          <BotaoAcao
            texto="Usar minha localização"
            icone="locate-outline"
            variante="contorno"
            onPress={marcarLocalizacao}
          />
        )}
      </View>

      {erroDeEnvio && <Text style={estilos.erroDeEnvio}>{erroDeEnvio}</Text>}

      {enviando ? (
        <ActivityIndicator size="large" color={cores.primaria} />
      ) : (
        <BotaoAcao
          texto="Publicar"
          icone="paper-plane-outline"
          onPress={handleSubmit(publicar)}
        />
      )}
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  conteudo: {
    gap: espaco.medio,
    padding: espaco.medio,
    paddingBottom: espaco.grande * 2,
  },
  rotulo: {
    color: cores.texto,
    fontWeight: "700",
  },
  linhaDeChips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: espaco.pequeno,
  },
  campoGrande: {
    minHeight: 100,
  },
  bloco: {
    gap: espaco.pequeno,
    padding: espaco.medio,
    borderRadius: raio.medio,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.superficie,
  },
  miniatura: {
    width: "100%",
    height: 180,
    borderRadius: raio.pequeno,
  },
  localizacaoMarcada: {
    flexDirection: "row",
    alignItems: "center",
    gap: espaco.pequeno,
  },
  textoDaLocalizacao: {
    flex: 1,
    color: cores.texto,
  },
  erro: {
    color: cores.erro,
    fontSize: 13,
  },
  erroDeEnvio: {
    color: cores.erro,
    fontWeight: "600",
    textAlign: "center",
  },
});
