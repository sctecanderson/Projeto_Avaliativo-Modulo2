import * as Haptics from "expo-haptics";

// A vibração é só um agrado: se o aparelho não suportar, o app segue normal.
export async function vibrarSucesso() {
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  } catch {
    // sem vibração neste aparelho
  }
}
