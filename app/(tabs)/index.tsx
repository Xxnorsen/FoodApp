import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import FoodCard from "../../components/food/FoodCard";
import { RootState } from "../../store";
import { addToCart, FoodItem } from "../../store/foodSlice";

const GREEN = "#4CAF50";

const CATEGORIES = [
  { id: "all", label: "All", icon: require("../../assets/Icons/hot-pot.png") },
  { id: "ramen", label: "Pasta", icon: require("../../assets/Icons/ramen.png") },
  { id: "hot-pot", label: "Hot Dish", icon: require("../../assets/Icons/hot-pot.png") },
  { id: "salad", label: "Salad", icon: require("../../assets/Icons/salad.png") },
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
        <Ionicons
          name="chevron-forward"
          size={12}
          color={active ? "#fff" : GREEN}
        />
      </View>
    </TouchableOpacity>
  );
}

function PopularCard({ item }: { item: FoodItem }) {
  const router = useRouter();
  const dispatch = useDispatch();
  return (
    <Pressable
      style={styles.popCard}
      onPress={() => router.push(`/food/${item.id}` as any)}
    >
      <View style={styles.popLeft}>
        <View style={styles.topBadge}>
          <Ionicons name="star" size={11} color={GREEN} />
          <Text style={styles.topText}>top of the week</Text>
        </View>
        <Text style={styles.popName} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.popMeta} numberOfLines={1}>
          {item.restaurant} · {item.prepMinutes} min
        </Text>
        <View style={styles.popFooter}>
          <TouchableOpacity
            style={styles.addBtn}
            activeOpacity={0.8}
            onPress={(e) => {
              e.stopPropagation();
              dispatch(addToCart(item.id));
            }}
          >
            <Ionicons name="add" size={20} color="#fff" />
          </TouchableOpacity>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={13} color={GREEN} />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
          <Text style={styles.popPrice}>${item.price.toFixed(2)}</Text>
        </View>
      </View>
      <Image source={item.image} style={styles.popImage} contentFit="cover" />
    </Pressable>
  );
}

export default function HomeScreen() {
  const items = useSelector((state: RootState) => state.food.items);
  const cartCount = useSelector((s: RootState) =>
    s.food.cart.reduce((sum, line) => sum + line.quantity, 0)
  );
  const userEmail = useSelector(
    (state: RootState) => state.auth.currentUserEmail
  );
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  const topPicks = useMemo(
    () => [...items].sort((a, b) => b.rating - a.rating).slice(0, 5),
    [items]
  );

  const filtered = useMemo(
    () =>
      items.filter((i) => {
        const matchCat =
          activeCategory === "all" || i.category === activeCategory;
        const matchSearch =
          i.name.toLowerCase().includes(search.toLowerCase()) ||
          i.restaurant.toLowerCase().includes(search.toLowerCase());
        return matchCat && matchSearch;
      }),
    [items, activeCategory, search]
  );

  const firstName = userEmail?.split("@")[0] ?? "there";

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={20} color="#1a1a2e" />
          </View>
          <View style={styles.headerTitle}>
            <Text style={styles.headerSub}>Hi, {firstName} 👋</Text>
            <Text style={styles.headerMain}>What's for dinner?</Text>
          </View>
          <TouchableOpacity
            style={styles.cartBtn}
            onPress={() => router.push("/(tabs)/cart")}
            activeOpacity={0.8}
          >
            <Ionicons name="cart-outline" size={22} color="#1a1a2e" />
            {cartCount > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{cartCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.searchBar}>
          <Ionicons
            name="search"
            size={18}
            color="#bbb"
            style={{ marginRight: 8 }}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search dishes or restaurants..."
            placeholderTextColor="#bbb"
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch("")}>
              <Ionicons name="close-circle" size={18} color="#bbb" />
            </TouchableOpacity>
          )}
        </View>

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

        {search.length === 0 && activeCategory === "all" && (
          <>
            <View style={styles.sectionRow}>
              <Text style={styles.sectionTitle}>Top picks</Text>
            </View>
            <FlatList
              data={topPicks}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => <PopularCard item={item} />}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.popList}
            />
          </>
        )}

        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>
            {search.length > 0
              ? `Results (${filtered.length})`
              : activeCategory === "all"
              ? "All dishes"
              : CATEGORIES.find((c) => c.id === activeCategory)?.label}
          </Text>
        </View>

        {filtered.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons name="search" size={40} color="#ccc" />
            <Text style={styles.emptyText}>No dishes found</Text>
          </View>
        ) : (
          filtered.map((item) => <FoodCard key={item.id} item={item} />)
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  scroll: { paddingBottom: 100 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 16,
    backgroundColor: GREEN,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  headerTitle: { flex: 1 },
  headerSub: { fontSize: 12, color: "rgba(255,255,255,0.85)", fontWeight: "500" },
  headerMain: { fontSize: 22, fontWeight: "800", color: "#fff" },
  cartBtn: {
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  cartBadge: {
    position: "absolute",
    top: 0,
    right: 0,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#1a1a2e",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 4,
  },
  cartBadgeText: { color: "#fff", fontSize: 10, fontWeight: "700" },

  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 16,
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

  sectionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 20,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1a1a2e",
    marginHorizontal: 20,
    marginBottom: 14,
  },

  catList: { paddingHorizontal: 20, gap: 12, marginBottom: 28 },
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
  catCardActive: { backgroundColor: GREEN },
  catIcon: { width: 36, height: 36, marginBottom: 8 },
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
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
  },
  catArrowActive: { backgroundColor: "rgba(255,255,255,0.45)" },

  popList: { paddingHorizontal: 20, gap: 14, paddingBottom: 20 },
  popCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 18,
    width: 300,
    marginRight: 14,
    padding: 14,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    overflow: "hidden",
  },
  popLeft: { flex: 1, justifyContent: "space-between", paddingRight: 10 },
  topBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 6,
  },
  topText: { fontSize: 11, color: "#999", fontWeight: "500" },
  popName: { fontSize: 15, fontWeight: "800", color: "#1a1a2e", marginBottom: 4 },
  popMeta: { fontSize: 11, color: "#aaa", marginBottom: 12 },
  popFooter: { flexDirection: "row", alignItems: "center", gap: 8 },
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
  popPrice: {
    marginLeft: "auto",
    fontSize: 14,
    fontWeight: "800",
    color: "#1a1a2e",
  },
  popImage: { width: 100, height: 100, borderRadius: 14 },

  empty: { alignItems: "center", padding: 40, gap: 12 },
  emptyText: { color: "#999", fontSize: 14 },
});
