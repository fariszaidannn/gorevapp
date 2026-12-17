import { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";

export default function GorevSatiri({ gorev, onToggle, onSil }) {
  const [acik, setAcik] = useState(false); // satırın kendi state'i

  return (
    <View style={styles.kapsayici}>
      <View style={styles.satir}>
        <Pressable style={styles.solTaraf} onPress={() => onToggle(gorev.id)}>
          <View style={[styles.kutu, gorev.tamamlandi && styles.kutuDolu]}>
            {gorev.tamamlandi && <Text style={styles.tik}>✓</Text>}
          </View>
          <Text
            style={[styles.metin, gorev.tamamlandi && styles.metinTamam]}
            numberOfLines={1}
          >
            {gorev.baslik}
          </Text>
        </Pressable>

        <Pressable onPress={() => setAcik(!acik)} style={styles.ikonButonu}>
          <Text style={styles.noktalar}>⋯</Text>
        </Pressable>

        <Pressable onPress={() => onSil(gorev.id)} style={styles.ikonButonu}>
          <Text style={styles.cop}>🗑️</Text>
        </Pressable>
      </View>

      {acik && <Text style={styles.detay}>Görev no: {gorev.id}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: { paddingHorizontal: 12, paddingVertical: 14 },
  satir: { flexDirection: "row", alignItems: "center" },
  solTaraf: { flex: 1, flexDirection: "row", alignItems: "center" },
  kutu: {
    width: 22,
    height: 22,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: "#1e4a7a",
    marginRight: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  kutuDolu: { backgroundColor: "#2563eb", borderColor: "#2563eb" },
  tik: { color: "#ffffff", fontSize: 14, fontWeight: "700" },
  metin: { flex: 1, fontSize: 16, color: "#0f172a" },
  metinTamam: { color: "#94a3b8", textDecorationLine: "line-through" },
  ikonButonu: { paddingHorizontal: 8 },
  noktalar: { fontSize: 20, color: "#334155", fontWeight: "700" },
  cop: { fontSize: 18 },
  detay: { marginTop: 8, marginLeft: 34, fontSize: 13, color: "#64748b" },
});
