import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import { clearCart } from "../store/foodSlice";

const GREEN = "#4CAF50";
const DELIVERY_FEE = 2.99;

type PaymentMethod = "card" | "cash" | "apple";

const PAYMENT_OPTIONS: { id: PaymentMethod; label: string; icon: any }[] = [
  { id: "card", label: "Credit Card", icon: "card-outline" },
  { id: "cash", label: "Cash on delivery", icon: "cash-outline" },
  { id: "apple", label: "Apple Pay", icon: "logo-apple" },
];

export default function CheckoutScreen() {
  const router = useRouter();
  const dispatch = useDispatch();
  const items = useSelector((s: RootState) => s.food.items);
  const cart = useSelector((s: RootState) => s.food.cart);
  const email = useSelector((s: RootState) => s.auth.currentUserEmail);

  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [payment, setPayment] = useState<PaymentMethod>("card");
  const [submitting, setSubmitting] = useState(false);

  const subtotal = cart.reduce((sum, line) => {
    const item = items.find((i) => i.id === line.id);
    return sum + (item ? item.price * line.quantity : 0);
  }, 0);
  const total = subtotal + DELIVERY_FEE;
  const count = cart.reduce((s, l) => s + l.quantity, 0);

  const placeOrder = async () => {
    if (!address.trim()) {
      if (Platform.OS === "web") window.alert("Please enter a delivery address.");
      else Alert.alert("Address required", "Please enter a delivery address.");
      return;
    }
    setSubmitting(true);
    const orderTotal = total.toFixed(2);
    const orderAddress = address.trim();
    setTimeout(() => {
      setSubmitting(false);
      dispatch(clearCart());
      router.replace({
        pathname: "/tracking",
        params: { total: orderTotal, address: orderAddress },
      });
    }, 600);
  };

  if (cart.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
            <Ionicons name="close" size={22} color="#2c3e50" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Checkout</Text>
          <View style={styles.iconBtn} />
        </View>
        <View style={styles.empty}>
          <Ionicons name="cart-outline" size={50} color="#ccc" />
          <Text style={styles.emptyText}>Your cart is empty</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
          <Ionicons name="close" size={22} color="#2c3e50" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={styles.iconBtn} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Deliver to</Text>
          <Text style={styles.sectionSub}>{email ?? "—"}</Text>
          <View style={styles.inputWrap}>
            <Ionicons name="location" size={18} color={GREEN} />
            <TextInput
              style={styles.input}
              placeholder="Street, number, city..."
              placeholderTextColor="#bbb"
              value={address}
              onChangeText={setAddress}
              multiline
            />
          </View>
          <View style={styles.inputWrap}>
            <Ionicons name="create-outline" size={18} color={GREEN} />
            <TextInput
              style={styles.input}
              placeholder="Delivery notes (optional)"
              placeholderTextColor="#bbb"
              value={notes}
              onChangeText={setNotes}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment method</Text>
          {PAYMENT_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt.id}
              style={[styles.payOpt, payment === opt.id && styles.payOptActive]}
              onPress={() => setPayment(opt.id)}
              activeOpacity={0.8}
            >
              <Ionicons name={opt.icon} size={20} color={GREEN} />
              <Text style={styles.payLabel}>{opt.label}</Text>
              <View
                style={[
                  styles.radio,
                  payment === opt.id && styles.radioActive,
                ]}
              >
                {payment === opt.id && (
                  <Ionicons name="checkmark" size={12} color="#fff" />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order summary</Text>
          <View style={styles.sumRow}>
            <Text style={styles.sumLabel}>Items ({count})</Text>
            <Text style={styles.sumValue}>${subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.sumRow}>
            <Text style={styles.sumLabel}>Delivery</Text>
            <Text style={styles.sumValue}>${DELIVERY_FEE.toFixed(2)}</Text>
          </View>
          <View style={[styles.sumRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.place, submitting && styles.placeDisabled]}
          activeOpacity={0.85}
          onPress={placeOrder}
          disabled={submitting}
        >
          <Text style={styles.placeText}>
            {submitting ? "Placing order..." : `Place order · $${total.toFixed(2)}`}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  iconBtn: { width: 40, height: 40, justifyContent: "center", alignItems: "center" },
  headerTitle: { fontSize: 17, fontWeight: "800", color: "#1a1a2e" },

  scroll: { padding: 16, paddingBottom: 120 },
  section: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 14, fontWeight: "800", color: "#1a1a2e", marginBottom: 10 },
  sectionSub: { fontSize: 12, color: "#7f8c8d", marginBottom: 10 },

  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 10,
    marginBottom: 8,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: "#2c3e50",
    minHeight: 24,
  },

  payOpt: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#eee",
    gap: 12,
    marginBottom: 8,
  },
  payOptActive: { borderColor: GREEN, backgroundColor: "#E8F5E9" },
  payLabel: { flex: 1, fontSize: 14, color: "#2c3e50", fontWeight: "600" },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#ddd",
    justifyContent: "center",
    alignItems: "center",
  },
  radioActive: { backgroundColor: GREEN, borderColor: GREEN },

  sumRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  sumLabel: { fontSize: 13, color: "#7f8c8d" },
  sumValue: { fontSize: 13, fontWeight: "600", color: "#2c3e50" },
  totalRow: {
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  totalLabel: { fontSize: 15, fontWeight: "800", color: "#1a1a2e" },
  totalValue: { fontSize: 18, fontWeight: "900", color: GREEN },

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
  place: {
    backgroundColor: GREEN,
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  placeDisabled: { opacity: 0.6 },
  placeText: { color: "#fff", fontSize: 15, fontWeight: "800" },

  empty: { flex: 1, alignItems: "center", justifyContent: "center", gap: 10 },
  emptyText: { color: "#7f8c8d", fontSize: 14 },
});
