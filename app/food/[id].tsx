import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store";
import {
  addToCart,
  decrementCart,
  toggleFavorite,
} from "../../store/foodSlice";

const GREEN = "#4CAF50";

export default function FoodDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const dispatch = useDispatch();

  const item = useSelector((s: RootState) =>
    s.food.items.find((i) => i.id === id)
  );
  const isFav = useSelector((s: RootState) =>
    item ? s.food.favorites.includes(item.id) : false
  );
  const cartLine = useSelector((s: RootState) =>
    item ? s.food.cart.find((l) => l.id === item.id) : undefined
  );
  const quantity = cartLine?.quantity ?? 0;

  if (!item) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>Dish not found</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.heroWrap}>
          <Image source={item.image} style={styles.hero} contentFit="cover" />
          <TouchableOpacity
            style={[styles.iconBtn, styles.backIcon]}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={22} color="#2c3e50" />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.iconBtn, styles.favIcon]}
            onPress={() => dispatch(toggleFavorite(item.id))}
          >
            <Ionicons
              name={isFav ? "heart" : "heart-outline"}
              size={22}
              color={isFav ? "#e74c3c" : "#2c3e50"}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.body}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>{item.name}</Text>
            <Text style={styles.price}>${item.price.toFixed(2)}</Text>
          </View>

          <View style={styles.metaRow}>
            <View style={styles.metaChip}>
              <Ionicons name="star" size={13} color="#f1c40f" />
              <Text style={styles.metaText}>{item.rating}</Text>
            </View>
            <View style={styles.metaChip}>
              <Ionicons name="time-outline" size={13} color={GREEN} />
              <Text style={styles.metaText}>{item.prepMinutes} min</Text>
            </View>
            <View style={styles.metaChip}>
              <Ionicons name="flame-outline" size={13} color="#e67e22" />
              <Text style={styles.metaText}>{item.calories} kcal</Text>
            </View>
          </View>

          <View style={styles.restaurantRow}>
            <Ionicons name="storefront-outline" size={15} color="#999" />
            <Text style={styles.restaurant}>{item.restaurant}</Text>
          </View>

          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{item.description}</Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        {quantity === 0 ? (
          <TouchableOpacity
            style={styles.cta}
            activeOpacity={0.85}
            onPress={() => dispatch(addToCart(item.id))}
          >
            <Ionicons name="cart" size={18} color="#fff" />
            <Text style={styles.ctaText}>Add to cart · ${item.price.toFixed(2)}</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.qtyRow}>
            <View style={styles.qtyStepper}>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => dispatch(decrementCart(item.id))}
              >
                <Ionicons name="remove" size={18} color="#fff" />
              </TouchableOpacity>
              <Text style={styles.qtyText}>{quantity}</Text>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => dispatch(addToCart(item.id))}
              >
                <Ionicons name="add" size={18} color="#fff" />
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              style={styles.viewCart}
              activeOpacity={0.85}
              onPress={() => router.push("/(tabs)/cart")}
            >
              <Text style={styles.viewCartText}>
                View cart · ${(item.price * quantity).toFixed(2)}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  heroWrap: { height: 320, position: "relative" },
  hero: { width: "100%", height: "100%" },
  iconBtn: {
    position: "absolute",
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.92)",
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  backIcon: { top: 50, left: 20 },
  favIcon: { top: 50, right: 20 },

  body: {
    backgroundColor: "#fff",
    marginTop: -20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 120,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1a1a2e",
    flex: 1,
    marginRight: 12,
  },
  price: { fontSize: 20, fontWeight: "900", color: GREEN },
  metaRow: { flexDirection: "row", gap: 10, marginBottom: 14, flexWrap: "wrap" },
  metaChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#f5f5f5",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  metaText: { fontSize: 12, fontWeight: "600", color: "#2c3e50" },
  restaurantRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 20,
  },
  restaurant: { fontSize: 13, color: "#7f8c8d", fontWeight: "500" },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#1a1a2e",
    marginBottom: 8,
  },
  description: { fontSize: 14, color: "#566573", lineHeight: 22 },

  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    paddingBottom: 28,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  cta: {
    backgroundColor: GREEN,
    padding: 16,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  ctaText: { color: "#fff", fontSize: 15, fontWeight: "800" },

  qtyRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  qtyStepper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: GREEN,
    borderRadius: 14,
    padding: 4,
  },
  qtyBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  qtyText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "800",
    minWidth: 24,
    textAlign: "center",
  },
  viewCart: {
    flex: 1,
    backgroundColor: "#1a1a2e",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  viewCartText: { color: "#fff", fontSize: 14, fontWeight: "800" },

  notFound: {
    flex: 1,
    backgroundColor: "#f9f9f9",
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
  },
  notFoundText: { fontSize: 16, color: "#7f8c8d" },
  backBtn: {
    backgroundColor: GREEN,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  backText: { color: "#fff", fontWeight: "700" },
});
