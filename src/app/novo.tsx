import { zodResolver } from "@hookform/resolvers/zod";
import { Ionicons } from "@expo/vector-icons";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useRef, useState } from "react";
import { Controller, FieldErrors, useForm } from "react-hook-form";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  ScrollViewInstance,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import BotaoAcao from "../components/BotaoAcao";
import CameraFoto from "../components/CameraFoto";
import CampoTexto from "../components/CampoTexto";
import CartaoDeEscolha from "../components/CartaoDeEscolha";
import SecaoDoFormulario from "../components/SecaoDoFormulario";
import ToqueAnimado from "../components/ToqueAnimado";
import { useAuth } from "../contexts/AuthContext";
import { useItens } from "../contexts/ItensContext";
import { useLocalizacao } from "../hooks/useLocalizacao";
import { FormularioItem, itemSchema } from "../schemas/item";
import { escolherFotoDoItem } from "../services/fotos";
import { atualizarItem, criarItem } from "../services/itens";
import { vibrarSucesso } from "../services/vibracao";
import { cores, espaco, raio, sombra } from "../theme/tema";
import { CATEGORIAS } from "../types";
import { ICONE_DA_CATEGORIA } from "../utils/categorias";
import { montarNovoItem } from "../utils/novoItem";
import { ehDono } from "../utils/permissoes";

const ESPACO_DA_GRADE = espaco.pequeno + 2;

const MENSAGEM_DE_FALHA_AO_PUBLICAR =
  "Não foi possível publicar. Verifique a conexão e tente de novo.";
const MENSAGEM_DE_FALHA_AO_SALVAR =
  "Não foi possível salvar. Verifique a conexão e tente de novo.";

// Publica um anúncio novo ou, quando vem o "id", edita um que já existe.
export default function Novo() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const { width } = useWindowDimensions();
  // 3 cartões por linha: largura da tela menos as margens da tela e do cartão
  // do passo, dividida em 3 com o espaço entre eles. Em pixels exatos.
  const larguraDaCelula = Math.floor(
    (width - espaco.medio * 2 - (espaco.medio + 2) * 2 - ESPACO_DA_GRADE * 2) / 3,
  );
  const { usuario } = useAuth();
  const { itens, recarregar } = useItens();
  // O anúncio em edição é lido uma vez, para preencher o formulário.
  const [original] = useState(() =>
    itens.find((item) => item.id === id && ehDono(usuario, item)),
  );
  const { coordenada, buscando, aviso, marcarLocalizacao, removerLocalizacao } =
    useLocalizacao(original?.coordenada);

  const [foto, setFoto] = useState<string | null>(original?.foto || null);
  const [tirandoFoto, setTirandoFoto] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [erroDeEnvio, setErroDeEnvio] = useState<string | null>(null);
  const [avisoDoFormulario, setAvisoDoFormulario] = useState<string | null>(null);
  const rolagem = useRef<ScrollViewInstance>(null);
  const posicoes = useRef<Record<number, number>>({});

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormularioItem>({
    resolver: zodResolver(itemSchema),
    defaultValues: original
      ? {
          tipo: original.tipo,
          titulo: original.titulo,
          descricao: original.descricao,
          categoria: original.categoria,
          local: original.local,
        }
      : { titulo: "", descricao: "", local: "" },
  });

  // Quando falta algo, a pessoa vê a lista do que falta embaixo (perto do botão)
  // e a tela rola até o primeiro passo com problema.
  function aoFalharNaValidacao(erros: FieldErrors<FormularioItem>) {
    const campos: [keyof FormularioItem, string, number][] = [
      ["tipo", "se perdeu ou achou", 1],
      ["titulo", "título", 2],
      ["descricao", "descrição", 2],
      ["categoria", "categoria", 3],
      ["local", "local", 4],
    ];
    const comErro = campos.filter(([campo]) => erros[campo]);

    setErroDeEnvio(null);
    setAvisoDoFormulario(`Falta preencher: ${comErro.map(([, nome]) => nome).join(", ")}.`);

    if (comErro.length > 0) {
      const y = posicoes.current[comErro[0][2]] ?? 0;
      rolagem.current?.scrollTo({ y: Math.max(y - 8, 0), animated: true });
    }
  }

  async function publicar(formulario: FormularioItem) {
    if (!usuario) {
      return;
    }

    setAvisoDoFormulario(null);
    setEnviando(true);
    setErroDeEnvio(null);

    try {
      const dados = montarNovoItem(formulario, usuario, foto, coordenada);

      if (original) {
        await atualizarItem(original.id, dados);
      } else {
        await criarItem(dados);
      }

      vibrarSucesso();
      await recarregar();
      router.back();
    } catch {
      setErroDeEnvio(original ? MENSAGEM_DE_FALHA_AO_SALVAR : MENSAGEM_DE_FALHA_AO_PUBLICAR);
      setEnviando(false);
    }
  }

  async function escolherFoto() {
    try {
      const uri = await escolherFotoDoItem();

      if (uri) {
        setFoto(uri);
      }
    } catch {
      setErroDeEnvio("Não foi possível abrir a galeria.");
    }
  }

  if (id && !original) {
    return (
      <View style={[estilos.tela, estilos.semAnuncio]}>
        <Text style={estilos.textoSemFoto}>Este anúncio não está disponível para edição.</Text>
      </View>
    );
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
    <View style={estilos.tela}>
      {original && <Stack.Screen options={{ title: "Editar anúncio" }} />}
      <ScrollView
        ref={rolagem}
        contentContainerStyle={estilos.conteudo}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <SecaoDoFormulario
          numero={1}
          aoMedir={(y) => (posicoes.current[1] = y)}
          titulo="O que aconteceu?"
          dica="Escolha uma opção para começar"
        >
          <Controller
            control={control}
            name="tipo"
            render={({ field: { value, onChange } }) => (
              <View style={estilos.linhaDeEscolhas}>
                <CartaoDeEscolha
                  tamanho="grande"
                  icone="sad-outline"
                  titulo="Perdi"
                  subtitulo="Quero reencontrar"
                  cor={cores.perdido}
                  ativo={value === "perdido"}
                  onPress={() => onChange("perdido")}
                />
                <CartaoDeEscolha
                  tamanho="grande"
                  icone="happy-outline"
                  titulo="Achei"
                  subtitulo="Quero devolver"
                  cor={cores.achado}
                  ativo={value === "achado"}
                  onPress={() => onChange("achado")}
                />
              </View>
            )}
          />
          {errors.tipo && <Text style={estilos.erro}>{errors.tipo.message}</Text>}
        </SecaoDoFormulario>

        <SecaoDoFormulario
          numero={2}
          aoMedir={(y) => (posicoes.current[2] = y)}
          titulo="Conte os detalhes"
          dica="Quanto mais claro, mais fácil de reconhecer"
        >
          <Controller
            control={control}
            name="titulo"
            render={({ field: { value, onChange, onBlur } }) => (
              <CampoTexto
                rotulo="Título"
                icone="pricetag-outline"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                limite={50}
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
                icone="document-text-outline"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                limite={300}
                placeholder="Cor, tamanho, marcas, onde estava..."
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                style={estilos.campoGrande}
                erro={errors.descricao?.message}
              />
            )}
          />
        </SecaoDoFormulario>

        <SecaoDoFormulario
          numero={3}
          aoMedir={(y) => (posicoes.current[3] = y)}
          titulo="Categoria"
          dica="O que é o item?"
        >
          <Controller
            control={control}
            name="categoria"
            render={({ field: { value, onChange } }) => (
              <View style={estilos.grade}>
                {CATEGORIAS.map((categoria) => (
                  <View key={categoria} style={{ width: larguraDaCelula }}>
                    <CartaoDeEscolha
                      icone={ICONE_DA_CATEGORIA[categoria]}
                      titulo={categoria}
                      cor={cores.primaria}
                      ativo={value === categoria}
                      onPress={() => onChange(categoria)}
                    />
                  </View>
                ))}
              </View>
            )}
          />
          {errors.categoria && (
            <Text style={estilos.erro}>{errors.categoria.message}</Text>
          )}
        </SecaoDoFormulario>

        <SecaoDoFormulario
          numero={4}
          aoMedir={(y) => (posicoes.current[4] = y)}
          titulo="Onde foi?"
          dica="Digite o lugar e, se quiser, marque no mapa"
        >
          <Controller
            control={control}
            name="local"
            render={({ field: { value, onChange, onBlur } }) => (
              <CampoTexto
                rotulo="Local"
                icone="location-outline"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                placeholder="Ex.: Praça Barão de Schneeburg, Centro"
                erro={errors.local?.message}
              />
            )}
          />

          {coordenada && (
            <View style={estilos.localizacaoMarcada}>
              <Ionicons name="checkmark-circle" size={20} color={cores.achado} />
              <Text style={estilos.textoDaLocalizacao}>
                Marcado no mapa ({coordenada.latitude.toFixed(4)},{" "}
                {coordenada.longitude.toFixed(4)})
              </Text>
            </View>
          )}
          {aviso && <Text style={estilos.erro}>{aviso}</Text>}
          {buscando ? (
            <ActivityIndicator color={cores.primaria} />
          ) : coordenada ? (
            <BotaoAcao
              texto="Remover do mapa"
              icone="close-circle-outline"
              variante="contorno"
              cor={cores.erro}
              onPress={removerLocalizacao}
            />
          ) : (
            <BotaoAcao
              texto="Marcar minha localização"
              icone="locate-outline"
              variante="contorno"
              onPress={marcarLocalizacao}
            />
          )}
        </SecaoDoFormulario>

        <SecaoDoFormulario
          numero={5}
          aoMedir={(y) => (posicoes.current[5] = y)}
          titulo="Foto (opcional)"
          dica="Uma foto ajuda muito a reconhecer"
        >
          {foto ? (
            <View>
              <Image source={{ uri: foto }} style={estilos.miniatura} />
              <ToqueAnimado
                onPress={() => setFoto(null)}
                accessibilityRole="button"
                accessibilityLabel="Remover foto"
                estiloExterno={estilos.removerFoto}
                style={estilos.botaoRemover}
              >
                <Ionicons name="trash-outline" size={18} color={cores.textoSobrePrimaria} />
              </ToqueAnimado>
            </View>
          ) : (
            <View style={estilos.semFoto}>
              <Ionicons name="image-outline" size={40} color={cores.prata} />
              <Text style={estilos.textoSemFoto}>Nenhuma foto ainda</Text>
            </View>
          )}
          <View style={estilos.linhaDeEscolhas}>
            <View style={estilos.metade}>
              <BotaoAcao
                texto="Câmera"
                icone="camera-outline"
                variante="contorno"
                onPress={() => setTirandoFoto(true)}
              />
            </View>
            <View style={estilos.metade}>
              <BotaoAcao
                texto="Galeria"
                icone="images-outline"
                variante="contorno"
                onPress={escolherFoto}
              />
            </View>
          </View>
        </SecaoDoFormulario>

      </ScrollView>

      <View style={estilos.rodape}>
        {(avisoDoFormulario || erroDeEnvio) && (
          <View style={estilos.avisoDoRodape} accessibilityLiveRegion="polite">
            <Ionicons name="alert-circle" size={18} color={cores.erro} />
            <Text style={estilos.textoDoAviso}>{avisoDoFormulario ?? erroDeEnvio}</Text>
          </View>
        )}
        {enviando ? (
          <ActivityIndicator size="large" color={cores.primaria} />
        ) : (
          <BotaoAcao
            texto={original ? "Salvar alterações" : "Publicar no mural"}
            icone={original ? "save-outline" : "paper-plane-outline"}
            onPress={handleSubmit(publicar, aoFalharNaValidacao)}
          />
        )}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  semAnuncio: {
    alignItems: "center",
    justifyContent: "center",
    padding: espaco.medio,
  },
  conteudo: {
    gap: espaco.medio,
    padding: espaco.medio,
    paddingBottom: espaco.grande,
  },
  linhaDeEscolhas: {
    flexDirection: "row",
    gap: espaco.pequeno + 4,
  },
  metade: {
    flex: 1,
  },
  grade: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: ESPACO_DA_GRADE,
  },
  campoGrande: {
    minHeight: 96,
  },
  miniatura: {
    width: "100%",
    height: 190,
    borderRadius: raio.medio,
  },
  removerFoto: {
    position: "absolute",
    top: espaco.pequeno,
    right: espaco.pequeno,
  },
  botaoRemover: {
    alignItems: "center",
    justifyContent: "center",
    width: 36,
    height: 36,
    borderRadius: raio.pilula,
    backgroundColor: "rgba(0,0,0,0.55)",
  },
  semFoto: {
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    height: 120,
    borderRadius: raio.medio,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: cores.borda,
    backgroundColor: cores.fundo,
  },
  textoSemFoto: {
    color: cores.textoSuave,
    fontSize: 13,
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
  avisoDoRodape: {
    flexDirection: "row",
    alignItems: "center",
    gap: espaco.pequeno,
    marginBottom: espaco.pequeno + 4,
    padding: espaco.pequeno + 4,
    borderRadius: raio.medio,
    backgroundColor: "#FDECEA",
  },
  textoDoAviso: {
    flex: 1,
    color: cores.erro,
    fontWeight: "700",
  },
  rodape: {
    padding: espaco.medio,
    borderTopLeftRadius: raio.grande,
    borderTopRightRadius: raio.grande,
    backgroundColor: cores.superficie,
    ...sombra.forte,
  },
});
