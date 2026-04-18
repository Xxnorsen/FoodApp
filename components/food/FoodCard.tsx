import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { addToCart, FoodItem, toggleFavorite } from "../../store/foodSlice";

export default function FoodCard({ item }: { item: FoodItem }) {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const favorites = useSelector((state: RootState) => state.food.favorites);
  const isFav = favorites.includes(item.id);

  return (
    <Pressable
      style={styles.card}
      onPress={() => router.push(`/food/${item.id}` as any)}
    >
      <View style={styles.imageWrap}>
        <Image source={item.image} style={styles.image} contentFit="cover" />
        <TouchableOpacity
          style={styles.favBtn}
          onPress={(e) => {
            e.stopPropagation();
            dispatch(toggleFavorite(item.id));
          }}
          activeOpacity={0.8}
        >
          <Ionicons
            name={isFav ? "heart" : "heart-outline"}
            size={18}
            color={isFav ? "#e74c3c" : "#fff"}
          />
        </TouchableOpacity>
        <View style={styles.categoryBadge}>
          <Image source={item.categoryIcon} style={styles.categoryIcon} contentFit="contain" />
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.row}>
          <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
          <Text style={styles.price}>${item.price.toFixed(2)}</Text>
        </View>

        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>

        <View style={styles.footer}>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={13} color="#f1c40f" />
            <Text style={styles.rating}>{item.rating}</Text>
          </View>
          <View style={styles.restaurantRow}>
            <Ionicons name="storefront-outline" size={13} color="#999" />
            <Text style={styles.restaurant} numberOfLines={1}>
              {item.restaurant}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.orderBtn}
            activeOpacity={0.8}
            onPress={(e) => {
              e.stopPropagation();
              dispatch(addToCart(item.id));
            }}
          >
            <Ionicons name="add" size={14} color="#fff" />
            <Text style={styles.orderText}>Add</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    overflow: "hidden",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  imageWrap: { height: 180, position: "relative" },
  image: { width: "100%", height: "100%" },
  favBtn: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(0,0,0,0.35)",
    borderRadius: 20,
    padding: 6,
  },
  categoryBadge: {
    position: "absolute",
    bottom: 10,
    left: 10,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 20,
    padding: 5,
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
  },
  categoryIcon: { width: 22, height: 22 },
  body: { padding: 14 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 5,
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2c3e50",
    flex: 1,
    marginRight: 8,
  },
  price: { fontSize: 16, fontWeight: "800", color: "#4CAF50" },
  description: { fontSize: 12, color: "#7f8c8d", lineHeight: 18, marginBottom: 12 },
  footer: { flexDirection: "row", alignItems: "center", gap: 8 },
  ratingRow: { flexDirection: "row", alignItems: "center", gap: 3 },
  rating: { fontSize: 12, fontWeight: "700", color: "#2c3e50" },
  restaurantRow: { flexDirection: "row", alignItems: "center", gap: 4, flex: 1 },
  restaurant: { fontSize: 11, color: "#999", flex: 1 },
  orderBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    backgroundColor: "#4CAF50",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },
  orderText: { color: "#fff", fontSize: 12, fontWeight: "800" },
});
