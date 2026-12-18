import { Stack } from "expo-router";

export default function RootLayout() {
  // Sayfanın kendi "Görevlerim" başlığı var; Stack'in "index" yazan başlığını gizliyoruz.
  return <Stack screenOptions={{ headerShown: false }} />;
}
