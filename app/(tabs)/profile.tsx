import { Ionicons } from "@expo/vector-icons";
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store";
import { logout } from "../../store/authSlice";

const GREEN = "#4CAF50";

const MENU_ITEMS = [
  { icon: "receipt-outline" as const, label: "Orders", hint: "Past orders & receipts" },
  { icon: "location-outline" as const, label: "Addresses", hint: "Manage delivery addresses" },
  { icon: "card-outline" as const, label: "Payment methods", hint: "Cards & wallets" },
  { icon: "notifications-outline" as const, label: "Notifications", hint: "Alerts & promos" },
  { icon: "help-circle-outline" as const, label: "Help & support", hint: "FAQ, contact us" },
  { icon: "information-circle-outline" as const, label: "About", hint: "App version 1.0.0" },
];

export default function ProfileScreen() {
  const dispatch = useDispatch();
  const email = useSelector((s: RootState) => s.auth.currentUserEmail);
  const favorites = useSelector((s: RootState) => s.food.favorites.length);
  const cartCount = useSelector((s: RootState) =>
    s.food.cart.reduce((a, l) => a + l.quantity, 0)
  );

  const firstName = email?.split("@")[0] ?? "Guest";

  const confirmLogout = () => {
    if (Platform.OS === "web") {
      const ok = window.confirm("Are you sure you want to log out?");
      if (ok) dispatch(logout());
      return;
    }
    Alert.alert("Log out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      { text: "Log out", style: "destructive", onPress: () => dispatch(logout()) },
    ]);
  };

  const showComing = (label: string) => {
    if (Platform.OS === "web") {
      window.alert(`${label} is coming soon.`);
      return;
    }
    Alert.alert(label, "Coming soon!");
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profile</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={30} color="#fff" />
          </View>
          <Text style={styles.name}>
            {firstName.charAt(0).toUpperCase() + firstName.slice(1)}
          </Text>
          <Text style={styles.email}>{email ?? "—"}</Text>

          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{favorites}</Text>
              <Text style={styles.statLabel}>Favorites</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statValue}>{cartCount}</Text>
              <Text style={styles.statLabel}>In cart</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statValue}>0</Text>
              <Text style={styles.statLabel}>Orders</Text>
            </View>
          </View>
        </View>

        <View style={styles.menu}>
          {MENU_ITEMS.map((m) => (
            <TouchableOpacity
              key={m.label}
              style={styles.menuItem}
              activeOpacity={0.7}
              onPress={() => showComing(m.label)}
            >
              <View style={styles.menuIcon}>
                <Ionicons name={m.icon} size={20} color={GREEN} />
              </View>
              <View style={styles.menuText}>
                <Text style={styles.menuLabel}>{m.label}</Text>
                <Text style={styles.menuHint}>{m.hint}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#ccc" />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.logout}
          activeOpacity={0.85}
          onPress={confirmLogout}
        >
          <Ionicons name="log-out-outline" size={18} color="#e74c3c" />
          <Text style={styles.logoutText}>Log out</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  scroll: { paddingBottom: 120 },

  header: { paddingHorizontal: 20, paddingTop: 55, paddingBottom: 12 },
  headerTitle: { fontSize: 26, fontWeight: "800", color: "#1a1a2e" },

  card: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 18,
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: GREEN,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  name: { fontSize: 18, fontWeight: "800", color: "#1a1a2e" },
  email: { fontSize: 13, color: "#7f8c8d", marginTop: 2 },

  statsRow: {
    flexDirection: "row",
    marginTop: 18,
    width: "100%",
    justifyContent: "space-around",
    alignItems: "center",
  },
  stat: { alignItems: "center", flex: 1 },
  statValue: { fontSize: 18, fontWeight: "800", color: "#1a1a2e" },
  statLabel: { fontSize: 11, color: "#95a5a6", marginTop: 2 },
  statDivider: { width: 1, height: 28, backgroundColor: "#eee" },

  menu: { marginTop: 20, paddingHorizontal: 20, gap: 8 },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 14,
    gap: 14,
  },
  menuIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
  },
  menuText: { flex: 1 },
  menuLabel: { fontSize: 14, fontWeight: "700", color: "#1a1a2e" },
  menuHint: { fontSize: 11, color: "#95a5a6", marginTop: 2 },

  logout: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 24,
    marginHorizontal: 20,
    padding: 14,
    borderRadius: 14,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#fde4e4",
  },
  logoutText: { color: "#e74c3c", fontWeight: "800", fontSize: 14 },
});
