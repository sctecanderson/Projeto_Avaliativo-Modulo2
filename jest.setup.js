// Nos testes não existe o código nativo do Reanimated, então ele é trocado por
// uma versão simples: as animações viram componentes e valores comuns, e o
// comportamento dos componentes (textos, toques, acessibilidade) segue testável.
jest.mock("react-native-reanimated", () => {
  const { View } = require("react-native");

  // Cadeia de animação de entrada: FadeInDown.delay(10).springify() etc.
  const cadeia = new Proxy(function () {}, {
    get: () => cadeia,
    apply: () => cadeia,
  });

  return {
    __esModule: true,
    default: { View },
    View,
    FadeInDown: cadeia,
    LinearTransition: cadeia,
    Easing: { inOut: () => undefined, quad: undefined },
    useSharedValue: (inicial) => ({ value: inicial }),
    useAnimatedStyle: () => ({}),
    useReducedMotion: () => false,
    withSpring: (valor) => valor,
    withTiming: (valor) => valor,
    withRepeat: (valor) => valor,
  };
});
