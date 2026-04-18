import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const GREEN = "#4CAF50";
const STEP_DURATION_MS = 5000;

const STEPS = [
  { key: "confirmed", title: "Order confirmed", hint: "We received your order", icon: "checkmark-circle" as const },
  { key: "preparing", title: "Preparing", hint: "The kitchen is cooking", icon: "restaurant" as const },
  { key: "on-the-way", title: "On the way", hint: "Courier heading to you", icon: "bicycle" as const },
  { key: "delivered", title: "Delivered", hint: "Enjoy your meal!", icon: "home" as const },
];

export default function TrackingScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ total?: string; address?: string }>();
  const total = params.total;
  const address = params.address;

  const [stepIndex, setStepIndex] = useState(0);
  const [etaSeconds, setEtaSeconds] = useState(25 * 60);

  const translateX = useRef(new Animated.Value(0)).current;
  const bounce = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(translateX, {
          toValue: 14,
          duration: 900,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(translateX, {
          toValue: -14,
          duration: 900,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    ).start();
    Animated.loop(
      Animated.sequence([
        Animated.timing(bounce, {
          toValue: -8,
          duration: 450,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(bounce, {
          toValue: 0,
          duration: 450,
          easing: Easing.in(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [translateX, bounce]);

  useEffect(() => {
    if (stepIndex >= STEPS.length - 1) return;
    const timer = setTimeout(() => setStepIndex((i) => i + 1), STEP_DURATION_MS);
    return () => clearTimeout(timer);
  }, [stepIndex]);

  useEffect(() => {
    if (stepIndex >= STEPS.length - 1) {
      setEtaSeconds(0);
      return;
    }
    const tick = setInterval(
      () => setEtaSeconds((s) => (s > 0 ? s - 1 : 0)),
      1000
    );
    return () => clearInterval(tick);
  }, [stepIndex]);

  const mins = Math.floor(etaSeconds / 60);
  const secs = etaSeconds % 60;
  const delivered = stepIndex >= STEPS.length - 1;

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => router.replace("/(tabs)")}
          >
            <Ionicons name="close" size={22} color="#2c3e50" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Track your order</Text>
          <View style={styles.iconBtn} />
        </View>

        <View style={styles.heroCard}>
          <Animated.View
            style={[
              styles.heroImgWrap,
              {
                transform: [
                  { translateX: translateX },
                  { translateY: bounce },
                ],
              },
            ]}
          >
            <Image
              source={require("../assets/images/food-delivery (2).png")}
              style={styles.hero}
              resizeMode="contain"
            />
          </Animated.View>
          <Text style={styles.eta}>
            {delivered
              ? "Delivered 🎉"
              : `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")} away`}
          </Text>
          <Text style={styles.etaHint}>
            {delivered
              ? "Your order has arrived"
              : STEPS[stepIndex].hint}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Status</Text>
          {STEPS.map((step, idx) => {
            const passed = idx < stepIndex;
            const active = idx === stepIndex;
            return (
              <View key={step.key} style={styles.stepRow}>
                <View style={styles.stepIconCol}>
                  <View
                    style={[
                      styles.stepDot,
                      (passed || active) && styles.stepDotActive,
                      active && styles.stepDotCurrent,
                    ]}
                  >
                    <Ionicons
                      name={step.icon}
                      size={16}
                      color={passed || active ? "#fff" : "#bbb"}
                    />
                  </View>
                  {idx < STEPS.length - 1 && (
                    <View
                      style={[
                        styles.stepLine,
                        passed && styles.stepLineActive,
                      ]}
                    />
                  )}
                </View>
                <View style={styles.stepBody}>
                  <Text
                    style={[
                      styles.stepTitle,
                      (passed || active) && styles.stepTitleActive,
                    ]}
                  >
                    {step.title}
                  </Text>
                  <Text style={styles.stepHint}>{step.hint}</Text>
                </View>
                {active && <View style={styles.pulse} />}
              </View>
            );
          })}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Courier</Text>
          <View style={styles.courier}>
            <View style={styles.courierAvatar}>
              <Ionicons name="person" size={22} color="#fff" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.courierName}>Alex Rider</Text>
              <View style={styles.courierMeta}>
                <Ionicons name="star" size={12} color="#f1c40f" />
                <Text style={styles.courierRating}>4.8</Text>
                <Text style={styles.dot}>·</Text>
                <Text style={styles.courierRating}>Bicycle</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.callBtn}>
              <Ionicons name="call" size={18} color={GREEN} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.callBtn}>
              <Ionicons name="chatbubble" size={18} color={GREEN} />
            </TouchableOpacity>
          </View>
        </View>

        {(total || address) && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Order details</Text>
            {address && (
              <View style={styles.detailRow}>
                <Ionicons name="location" size={16} color={GREEN} />
                <Text style={styles.detailText}>{address}</Text>
              </View>
            )}
            {total && (
              <View style={styles.detailRow}>
                <Ionicons name="receipt" size={16} color={GREEN} />
                <Text style={styles.detailText}>Total ${total}</Text>
              </View>
            )}
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.doneBtn}
          activeOpacity={0.85}
          onPress={() => router.replace("/(tabs)")}
        >
          <Text style={styles.doneText}>
            {delivered ? "Back to home" : "Continue browsing"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  scroll: { paddingBottom: 120 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 12,
  },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: { fontSize: 17, fontWeight: "800", color: "#1a1a2e" },

  heroCard: {
    marginHorizontal: 16,
    marginBottom: 14,
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 18,
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  heroImgWrap: { width: 240, height: 240, alignItems: "center", justifyContent: "center" },
  hero: { width: 240, height: 240 },
  eta: { fontSize: 26, fontWeight: "900", color: "#1a1a2e", marginTop: 8 },
  etaHint: { fontSize: 13, color: "#7f8c8d", marginTop: 4 },

  card: {
    marginHorizontal: 16,
    marginBottom: 14,
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 18,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
  },
  cardTitle: { fontSize: 14, fontWeight: "800", color: "#1a1a2e", marginBottom: 12 },

  stepRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    minHeight: 60,
  },
  stepIconCol: { alignItems: "center", width: 34, marginRight: 12 },
  stepDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#eee",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#eee",
  },
  stepDotActive: { backgroundColor: GREEN, borderColor: GREEN },
  stepDotCurrent: { borderColor: "#C8E6C9" },
  stepLine: { width: 2, flex: 1, backgroundColor: "#eee", marginTop: 2 },
  stepLineActive: { backgroundColor: GREEN },
  stepBody: { flex: 1, paddingTop: 4, paddingBottom: 12 },
  stepTitle: { fontSize: 14, fontWeight: "700", color: "#95a5a6" },
  stepTitleActive: { color: "#1a1a2e" },
  stepHint: { fontSize: 12, color: "#95a5a6", marginTop: 2 },
  pulse: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: GREEN,
    marginTop: 14,
  },

  courier: { flexDirection: "row", alignItems: "center", gap: 10 },
  courierAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: GREEN,
    justifyContent: "center",
    alignItems: "center",
  },
  courierName: { fontSize: 14, fontWeight: "800", color: "#1a1a2e" },
  courierMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 2,
  },
  courierRating: { fontSize: 12, color: "#7f8c8d", fontWeight: "600" },
  dot: { color: "#7f8c8d", fontSize: 12 },
  callBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
  },

  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  detailText: { fontSize: 13, color: "#2c3e50", flex: 1 },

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
  doneBtn: {
    backgroundColor: GREEN,
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  doneText: { color: "#fff", fontSize: 15, fontWeight: "800" },
});
