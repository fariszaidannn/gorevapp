import { useState } from "react";
import { View, Text, TextInput, Pressable, FlatList, StyleSheet } from "react-native";
import GorevSatiri from "../components/GorevSatiri";

const ORNEK_GOREVLER = [
  { id: "1", baslik: "React Native kursunu bitir", tamamlandi: true },
  { id: "2", baslik: "Flexbox alıştırmaları yap", tamamlandi: false },
  { id: "3", baslik: "Dönem projesi fikri bul", tamamlandi: false },
];

export default function Index() {
  const [gorevler, setGorevler] = useState(ORNEK_GOREVLER);
  const [yeniBaslik, setYeniBaslik] = useState("");

  const ekle = () => {
    const baslik = yeniBaslik.trim();
    if (baslik === "") return;
    const yeni = { id: Date.now().toString(), baslik, tamamlandi: false };
    setGorevler((onceki) => [yeni, ...onceki]);
    setYeniBaslik("");
  };

  const durumDegistir = (id) => {
    setGorevler((onceki) =>
      onceki.map((g) => (g.id === id ? { ...g, tamamlandi: !g.tamamlandi } : g))
    );
  };

  const sil = (id) => {
    setGorevler((onceki) => onceki.filter((g) => g.id !== id));
  };

  const tamamlanan = gorevler.filter((g) => g.tamamlandi).length;

  return (
    <View style={styles.ekran}>
      <Text style={styles.baslik}>Görevlerim</Text>

      <View style={styles.icerik}>
        <View style={styles.ekleSatiri}>
          <TextInput
            style={styles.girdi}
            value={yeniBaslik}
            onChangeText={setYeniBaslik}
            placeholder="Yeni görev yaz..."
            placeholderTextColor="#94a3b8"
            onSubmitEditing={ekle}
          />
          <Pressable onPress={ekle} style={styles.ekleButonu}>
            <Text style={styles.ekleYazisi}>Ekle</Text>
          </Pressable>
        </View>

        <Text style={styles.sayac}>
          {gorevler.length} görevden {tamamlanan} tanesi tamamlandı
        </Text>

        <FlatList
          style={styles.liste}
          data={gorevler}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <GorevSatiri gorev={item} onToggle={durumDegistir} onSil={sil} />
          )}
          ItemSeparatorComponent={() => <View style={styles.ayirici} />}
          ListEmptyComponent={<Text style={styles.bosYazi}>Hiç görev yok.</Text>}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: "#ffffff" },
  baslik: {
    paddingVertical: 14,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "600",
    color: "#0f172a",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  icerik: { flex: 1, backgroundColor: "#f1f5f9", padding: 16 },
  ekleSatiri: { flexDirection: "row", gap: 8 },
  girdi: {
    flex: 1,
    height: 48,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 16,
  },
  ekleButonu: {
    height: 48,
    paddingHorizontal: 18,
    borderRadius: 10,
    backgroundColor: "#1e4a7a",
    justifyContent: "center",
  },
  ekleYazisi: { color: "#ffffff", fontSize: 16, fontWeight: "700" },
  sayac: { marginTop: 14, marginBottom: 10, fontSize: 14, color: "#64748b" },
  liste: { flexGrow: 0, backgroundColor: "#ffffff", borderRadius: 12 },
  ayirici: { height: 1, backgroundColor: "#e2e8f0", marginLeft: 48 },
  bosYazi: { padding: 24, textAlign: "center", color: "#94a3b8" },
});
