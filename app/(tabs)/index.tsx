import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useState } from "react";
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSelector } from "react-redux";
import { RootState } from "../../store";
import { FoodItem } from "../../store/foodSlice";

const GREEN = "#228b22";

const CATEGORIES = [
  { id: "all",     label: "All",      icon: require("../../assets/Icons/hot-pot.png") },
  { id: "ramen",   label: "Pasta",    icon: require("../../assets/Icons/ramen.png") },
  { id: "hot-pot", label: "Hot Dish", icon: require("../../assets/Icons/hot-pot.png") },
  { id: "salad",   label: "Salad",    icon: require("../../assets/Icons/salad.png") },
];

function CategoryChip({
  cat,
  active,
  onPress,
}: {
  cat: (typeof CATEGORIES)[0];
  active: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={[styles.catCard, active && styles.catCardActive]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Image source={cat.icon} style={styles.catIcon} contentFit="contain" />
      <Text style={[styles.catLabel, active && styles.catLabelActive]}>
        {cat.label}
      </Text>
      <View style={[styles.catArrow, active && styles.catArrowActive]}>
        <Ionicons name="chevron-forward" size={12} color={active ? "#fff" : GREEN} />
      </View>
    </TouchableOpacity>
  );
}

function PopularCard({ item }: { item: FoodItem }) {
  return (
    <View style={styles.popCard}>
      <View style={styles.popLeft}>
        <View style={styles.topBadge}>
          <Ionicons name="star" size={11} color={GREEN} />
          <Text style={styles.topText}>top of the week</Text>
        </View>
        <Text style={styles.popName}>{item.name}</Text>
        <Text style={styles.popMeta}>{item.description.split(" ").slice(0, 4).join(" ")}…</Text>
        <View style={styles.popFooter}>
          <TouchableOpacity style={styles.addBtn} activeOpacity={0.8}>
            <Ionicons name="add" size={20} color="#fff" />
          </TouchableOpacity>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={13} color={GREEN} />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
        </View>
      </View>
      <Image source={item.image} style={styles.popImage} contentFit="cover" />
    </View>
  );
}

export default function HomeScreen() {
  const items = useSelector((state: RootState) => state.food.items);
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  const filtered: FoodItem[] = items.filter((i) => {
    const matchCat = activeCategory === "all" || i.category === activeCategory;
    const matchSearch = i.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={20} color="#888" />
          </View>
          <View style={styles.headerTitle}>
            <Text style={styles.headerSub}>Food</Text>
            <Text style={styles.headerMain}>Delivery</Text>
          </View>
          <TouchableOpacity style={styles.menuBtn}>
            <Ionicons name="menu" size={24} color="#2c3e50" />
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color="#bbb" style={{ marginRight: 8 }} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search..."
            placeholderTextColor="#bbb"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* Categories */}
        <Text style={styles.sectionTitle}>Categories</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.catList}
        >
          {CATEGORIES.map((cat) => (
            <CategoryChip
              key={cat.id}
              cat={cat}
              active={activeCategory === cat.id}
              onPress={() => setActiveCategory(cat.id)}
            />
          ))}
        </ScrollView>

        {/* Popular */}
        <Text style={styles.sectionTitle}>Popular</Text>
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <PopularCard item={item} />}
          scrollEnabled={false}
        />

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  scroll: { paddingBottom: 100 },

  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 16,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#e0e0e0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  headerTitle: { flex: 1 },
  headerSub: { fontSize: 12, color: "#999", fontWeight: "500" },
  headerMain: { fontSize: 26, fontWeight: "800", color: "#1a1a2e" },
  menuBtn: { padding: 4 },

  // Search
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginBottom: 24,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },
  searchInput: { flex: 1, fontSize: 14, color: "#2c3e50" },

  // Section title
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1a1a2e",
    marginHorizontal: 20,
    marginBottom: 14,
  },

  // Categories
  catList: {
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 28,
  },
  catCard: {
    width: 90,
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },
  catCardActive: {
    backgroundColor: GREEN,
  },
  catIcon: {
    width: 36,
    height: 36,
    marginBottom: 8,
  },
  catLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#2c3e50",
    marginBottom: 8,
    textAlign: "center",
  },
  catLabelActive: { color: "#fff" },
  catArrow: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#e8f5e8",
    justifyContent: "center",
    alignItems: "center",
  },
  catArrowActive: {
    backgroundColor: "rgba(255,255,255,0.35)",
  },

  // Popular cards
  popCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 18,
    marginHorizontal: 20,
    marginBottom: 14,
    padding: 16,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    overflow: "hidden",
  },
  popLeft: { flex: 1, justifyContent: "space-between", paddingRight: 12 },
  topBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 6,
  },
  topText: { fontSize: 11, color: "#999", fontWeight: "500" },
  popName: {
    fontSize: 16,
    fontWeight: "800",
    color: "#1a1a2e",
    marginBottom: 4,
    lineHeight: 20,
  },
  popMeta: { fontSize: 11, color: "#aaa", marginBottom: 12 },
  popFooter: { flexDirection: "row", alignItems: "center", gap: 12 },
  addBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: GREEN,
    justifyContent: "center",
    alignItems: "center",
  },
  ratingRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  ratingText: { fontSize: 13, fontWeight: "700", color: "#1a1a2e" },
  popImage: {
    width: 110,
    height: 110,
    borderRadius: 14,
  },
});
