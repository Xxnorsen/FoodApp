import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSelector } from "react-redux";
import FoodCard from "../../components/food/FoodCard";
import { RootState } from "../../store";

export default function FavoritesScreen() {
  const router = useRouter();
  const items = useSelector((s: RootState) => s.food.items);
  const favorites = useSelector((s: RootState) => s.food.favorites);
  const favItems = items.filter((i) => favorites.includes(i.id));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Favorites</Text>
        <Text style={styles.sub}>
          {favItems.length} saved {favItems.length === 1 ? "dish" : "dishes"}
        </Text>
      </View>

      {favItems.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="heart-outline" size={60} color="#ccc" />
          <Text style={styles.emptyTitle}>No favorites yet</Text>
          <Text style={styles.emptyText}>
            Tap the heart on any dish to save it here.
          </Text>
          <TouchableOpacity
            style={styles.cta}
            onPress={() => router.push("/(tabs)")}
            activeOpacity={0.85}
          >
            <Text style={styles.ctaText}>Browse dishes</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
        >
          {favItems.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const GREEN = "#4CAF50";
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  header: {
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 16,
  },
  title: { fontSize: 26, fontWeight: "800", color: "#1a1a2e" },
  sub: { fontSize: 13, color: "#7f8c8d", marginTop: 4 },
  scroll: { paddingBottom: 100, paddingTop: 8 },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
    gap: 12,
  },
  emptyTitle: { fontSize: 18, fontWeight: "800", color: "#2c3e50" },
  emptyText: { fontSize: 13, color: "#95a5a6", textAlign: "center" },
  cta: {
    marginTop: 16,
    backgroundColor: GREEN,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  ctaText: { color: "#fff", fontWeight: "800" },
});
