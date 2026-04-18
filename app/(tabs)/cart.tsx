import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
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
  removeFromCart,
} from "../../store/foodSlice";

const GREEN = "#4CAF50";
const DELIVERY_FEE = 2.99;

export default function CartScreen() {
  const router = useRouter();
  const dispatch = useDispatch();
  const items = useSelector((s: RootState) => s.food.items);
  const cart = useSelector((s: RootState) => s.food.cart);

  const lines = cart
    .map((line) => {
      const item = items.find((i) => i.id === line.id);
      return item ? { item, quantity: line.quantity } : null;
    })
    .filter((l): l is { item: (typeof items)[0]; quantity: number } => l !== null);

  const subtotal = lines.reduce((sum, l) => sum + l.item.price * l.quantity, 0);
  const total = lines.length > 0 ? subtotal + DELIVERY_FEE : 0;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Your Cart</Text>
        <Text style={styles.sub}>
          {lines.length} {lines.length === 1 ? "item" : "items"}
        </Text>
      </View>

      {lines.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="cart-outline" size={60} color="#ccc" />
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptyText}>
            Add something delicious to get started.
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
        <>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scroll}
          >
            {lines.map(({ item, quantity }) => (
              <View key={item.id} style={styles.line}>
                <Image source={item.image} style={styles.lineImage} contentFit="cover" />
                <View style={styles.lineBody}>
                  <Text style={styles.lineName} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text style={styles.lineMeta} numberOfLines={1}>
                    {item.restaurant}
                  </Text>
                  <View style={styles.lineBottom}>
                    <Text style={styles.linePrice}>
                      ${(item.price * quantity).toFixed(2)}
                    </Text>
                    <View style={styles.qtyStepper}>
                      <TouchableOpacity
                        style={styles.qtyBtn}
                        onPress={() => dispatch(decrementCart(item.id))}
                      >
                        <Ionicons name="remove" size={14} color="#fff" />
                      </TouchableOpacity>
                      <Text style={styles.qtyText}>{quantity}</Text>
                      <TouchableOpacity
                        style={styles.qtyBtn}
                        onPress={() => dispatch(addToCart(item.id))}
                      >
                        <Ionicons name="add" size={14} color="#fff" />
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
                <TouchableOpacity
                  style={styles.deleteBtn}
                  onPress={() => dispatch(removeFromCart(item.id))}
                >
                  <Ionicons name="trash-outline" size={18} color="#e74c3c" />
                </TouchableOpacity>
              </View>
            ))}

            <View style={styles.summary}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Subtotal</Text>
                <Text style={styles.summaryValue}>${subtotal.toFixed(2)}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Delivery</Text>
                <Text style={styles.summaryValue}>${DELIVERY_FEE.toFixed(2)}</Text>
              </View>
              <View style={[styles.summaryRow, styles.totalRow]}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
              </View>
            </View>
          </ScrollView>

          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.checkout}
              activeOpacity={0.85}
              onPress={() => router.push("/checkout")}
            >
              <Text style={styles.checkoutText}>
                Checkout · ${total.toFixed(2)}
              </Text>
              <Ionicons name="arrow-forward" size={18} color="#fff" />
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  header: { paddingHorizontal: 20, paddingTop: 55, paddingBottom: 16 },
  title: { fontSize: 26, fontWeight: "800", color: "#1a1a2e" },
  sub: { fontSize: 13, color: "#7f8c8d", marginTop: 4 },
  scroll: { paddingHorizontal: 16, paddingBottom: 120 },

  line: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 14,
    marginBottom: 10,
    gap: 12,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  lineImage: { width: 72, height: 72, borderRadius: 10 },
  lineBody: { flex: 1, justifyContent: "space-between", minHeight: 72 },
  lineName: { fontSize: 14, fontWeight: "800", color: "#1a1a2e" },
  lineMeta: { fontSize: 11, color: "#95a5a6", marginTop: 2 },
  lineBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
  },
  linePrice: { fontSize: 15, fontWeight: "800", color: GREEN },
  qtyStepper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: GREEN,
    borderRadius: 10,
    padding: 2,
  },
  qtyBtn: {
    width: 26,
    height: 26,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  qtyText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "800",
    minWidth: 20,
    textAlign: "center",
  },
  deleteBtn: { padding: 8 },

  summary: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 14,
    marginTop: 10,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  summaryLabel: { fontSize: 13, color: "#7f8c8d" },
  summaryValue: { fontSize: 13, fontWeight: "600", color: "#2c3e50" },
  totalRow: {
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  totalLabel: { fontSize: 16, fontWeight: "800", color: "#1a1a2e" },
  totalValue: { fontSize: 18, fontWeight: "900", color: GREEN },

  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    paddingBottom: 90,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  checkout: {
    backgroundColor: GREEN,
    padding: 16,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  checkoutText: { color: "#fff", fontSize: 15, fontWeight: "800" },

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
  ctaText: { color: "#fff", fontWeight: "700" },
});
