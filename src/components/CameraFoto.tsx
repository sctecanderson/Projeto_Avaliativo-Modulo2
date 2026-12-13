import { CameraView, useCameraPermissions } from "expo-camera";
import { useRef, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { cores, espaco, raio } from "../theme/tema";
import BotaoAcao from "./BotaoAcao";

type CameraFotoProps = {
  aoTirar: (uri: string) => void;
  aoCancelar: () => void;
};

export default function CameraFoto({ aoTirar, aoCancelar }: CameraFotoProps) {
  const camera = useRef<CameraView>(null);
  const [permissao, pedirPermissao] = useCameraPermissions();
  const [pronta, setPronta] = useState(false);

  async function tirarFoto() {
    if (!pronta) {
      return;
    }

    const resultado = await camera.current?.takePictureAsync({ quality: 0.5 });

    if (resultado?.uri) {
      aoTirar(resultado.uri);
    }
  }

  if (!permissao) {
    return <View style={estilos.tela} />;
  }

  if (!permissao.granted) {
    return (
      <View style={estilos.tela}>
        <Text style={estilos.texto}>
          {permissao.canAskAgain
            ? "Precisamos da câmera para tirar a foto do objeto."
            : "A câmera está bloqueada. Libere nas configurações do aparelho ou publique sem foto."}
        </Text>
        {permissao.canAskAgain && (
          <BotaoAcao texto="Permitir câmera" icone="camera-outline" onPress={pedirPermissao} />
        )}
        <BotaoAcao texto="Voltar sem foto" variante="contorno" onPress={aoCancelar} />
      </View>
    );
  }

  return (
    <View style={estilos.tela}>
      <CameraView
        ref={camera}
        style={estilos.camera}
        facing="back"
        onCameraReady={() => setPronta(true)}
      />
      <BotaoAcao texto="Tirar foto" icone="camera" onPress={tirarFoto} />
      <BotaoAcao texto="Cancelar" variante="contorno" onPress={aoCancelar} />
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    justifyContent: "flex-end",
    gap: espaco.pequeno + 4,
    padding: espaco.medio,
    backgroundColor: cores.texto,
  },
  camera: {
    flex: 1,
    borderRadius: raio.medio,
    overflow: "hidden",
  },
  texto: {
    color: cores.textoSobrePrimaria,
    fontSize: 16,
    textAlign: "center",
  },
});
