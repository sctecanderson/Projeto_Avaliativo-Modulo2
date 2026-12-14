import * as Haptics from "expo-haptics";
import type { ReactNode } from "react";
import { Pressable, PressableProps, StyleProp, ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

type ToqueAnimadoProps = Omit<PressableProps, "style" | "children"> & {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  // Estilo do contêiner de fora (ex.: flex: 1 para dividir uma linha).
  estiloExterno?: StyleProp<ViewStyle>;
  // Quanto o elemento "afunda" ao ser tocado (1 = nada).
  escala?: number;
  vibrar?: boolean;
};

const MOLA = { damping: 18, stiffness: 320, mass: 0.6 };

// Todo toque do app passa por aqui: o elemento encolhe levemente com uma mola
// e solta uma vibração curta. Quem tem "reduzir movimento" ligado não vê a mola.
export default function ToqueAnimado({
  children,
  style,
  estiloExterno,
  escala = 0.97,
  vibrar = false,
  onPressIn,
  onPressOut,
  onPress,
  ...resto
}: ToqueAnimadoProps) {
  const reduzir = useReducedMotion();
  const valor = useSharedValue(1);

  const estiloAnimado = useAnimatedStyle(() => ({
    transform: [{ scale: valor.value }],
  }));

  return (
    <Pressable
      {...resto}
      style={estiloExterno}
      onPress={(evento) => {
        if (vibrar) {
          Haptics.selectionAsync().catch(() => undefined);
        }
        onPress?.(evento);
      }}
      onPressIn={(evento) => {
        if (!reduzir) {
          valor.value = withSpring(escala, MOLA);
        }
        onPressIn?.(evento);
      }}
      onPressOut={(evento) => {
        valor.value = withSpring(1, MOLA);
        onPressOut?.(evento);
      }}
    >
      <Animated.View style={[style, estiloAnimado]}>{children}</Animated.View>
    </Pressable>
  );
}
