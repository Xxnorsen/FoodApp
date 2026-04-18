import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
  Image,
  Keyboard,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { clearError, login } from "@/store/authSlice";

const HERO_IMAGES = [
  require("../assets/healthy-food2.png"),
  require("../assets/healthy-food4.png"),
  require("../assets/pizza.png"),
];

export default function LoginScreen() {
  const router = useRouter();
  const dispatch = useDispatch();
  const authError = useSelector((state: RootState) => state.auth.error);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [focused, setFocused] = useState<string | null>(null);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const fade = useRef(new Animated.Value(0)).current;
  const slide = useRef(new Animated.Value(50)).current;
  const imgOpacity = useRef(new Animated.Value(0)).current;
  const imgScale = useRef(new Animated.Value(1.15)).current;
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 1000, useNativeDriver: true }),
      Animated.timing(slide, { toValue: 0, duration: 800, useNativeDriver: true }),
      Animated.timing(imgOpacity, { toValue: 1, duration: 900, useNativeDriver: true }),
      Animated.timing(imgScale, { toValue: 1, duration: 4000, useNativeDriver: true }),
    ]).start();
  }, [fade, slide, imgOpacity, imgScale]);

  useEffect(() => {
    const interval = setInterval(() => {
      Animated.timing(imgOpacity, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start(() => {
        setImgIndex((i) => (i + 1) % HERO_IMAGES.length);
        imgScale.setValue(1.15);
        Animated.parallel([
          Animated.timing(imgOpacity, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(imgScale, {
            toValue: 1,
            duration: 4000,
            useNativeDriver: true,
          }),
        ]).start();
      });
    }, 3500);
    return () => clearInterval(interval);
  }, [imgOpacity, imgScale]);

  useEffect(() => {
    if (!authError) return;
    if (Platform.OS === "web") {
      window.alert(`Login failed: ${authError}`);
      dispatch(clearError());
    } else {
      Alert.alert("Login failed", authError, [
        { text: "OK", onPress: () => dispatch(clearError()) },
      ]);
    }
  }, [authError, dispatch]);

  const handleLogin = () => {
    const newErrors: typeof errors = {};
    if (!email) newErrors.email = "Email required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      newErrors.email = "Valid email needed";
    if (!password) newErrors.password = "Password required";
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      dispatch(clearError());
      dispatch(login({ email, password }));
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.flex}>
          <Pressable onPress={() => Keyboard.dismiss()}>
            <View style={styles.hero}>
              <Animated.View
                style={[
                  styles.imgWrap,
                  { opacity: imgOpacity, transform: [{ scale: imgScale }] },
                ]}
              >
                <Image
                  source={HERO_IMAGES[imgIndex]}
                  style={styles.img}
                  resizeMode="cover"
                />
              </Animated.View>
              <View style={styles.overlay}>
                <Text style={styles.heroTitle}>Welcome Back</Text>
                <Text style={styles.heroSubtitle}>Sign in to continue</Text>
              </View>
            </View>
          </Pressable>
          <Animated.View
            style={[
              styles.form,
              { opacity: fade, transform: [{ translateY: slide }] },
            ]}
          >
            <Text style={styles.title}>Log In</Text>
            <Text style={styles.subtitle}>Good to see you again</Text>

            <View style={styles.inputWrap}>
              <Text style={styles.label}>Email</Text>
              <View
                style={[
                  styles.inputContainer,
                  focused === "email" && styles.focused,
                  errors.email && styles.errorBorder,
                ]}
              >
                <Ionicons
                  name="mail"
                  size={16}
                  color={errors.email ? "#dc3545" : "#999"}
                  style={styles.icon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Your email"
                  placeholderTextColor={errors.email ? "#dc3545" : "#999"}
                  autoCapitalize="none"
                  autoCorrect={false}
                  keyboardType="email-address"
                  value={email}
                  onChangeText={setEmail}
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused(null)}
                />
              </View>
              {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
            </View>

            <View style={styles.inputWrap}>
              <Text style={styles.label}>Password</Text>
              <View
                style={[
                  styles.inputContainer,
                  focused === "password" && styles.focused,
                  errors.password && styles.errorBorder,
                ]}
              >
                <Ionicons
                  name="lock-closed"
                  size={16}
                  color={errors.password ? "#dc3545" : "#999"}
                  style={styles.icon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  placeholderTextColor={errors.password ? "#dc3545" : "#999"}
                  autoCapitalize="none"
                  autoCorrect={false}
                  secureTextEntry
                  value={password}
                  onChangeText={setPassword}
                  onFocus={() => setFocused("password")}
                  onBlur={() => setFocused(null)}
                />
              </View>
              {errors.password && (
                <Text style={styles.errorText}>{errors.password}</Text>
              )}
            </View>

            <TouchableOpacity
              style={styles.btn}
              onPress={handleLogin}
              activeOpacity={0.8}
            >
              <Ionicons name="log-in" size={16} color="#fff" style={styles.btnIcon} />
              <Text style={styles.btnText}>Log In</Text>
            </TouchableOpacity>

            <Text style={styles.signUp}>
              New here?{" "}
              <Text style={styles.link} onPress={() => router.replace("/signup")}>
                Create an account
              </Text>
            </Text>
          </Animated.View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#ffffff" },
  flex: { flex: 1 },
  scroll: { flexGrow: 1 },
  form: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 40,
    backgroundColor: "#ffffff",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -15,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#2c3e50",
    textAlign: "center",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 13,
    color: "#7f8c8d",
    textAlign: "center",
    marginBottom: 24,
  },
  btn: {
    backgroundColor: "#4CAF50",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 15,
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "center",
  },
  btnIcon: { marginRight: 6 },
  btnText: { color: "#fff", fontSize: 14, fontWeight: "800" },
  signUp: { textAlign: "center", color: "#95a5a6", fontSize: 11 },
  link: { color: "#4CAF50", fontWeight: "700" },
  hero: { height: 260, position: "relative", overflow: "hidden" },
  imgWrap: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  img: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: "100%",
    height: "100%",
  },
  overlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingVertical: 30,
    paddingHorizontal: 20,
    backgroundColor: "rgba(0,0,0,0.7)",
    alignItems: "center",
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: "900",
    color: "white",
    marginBottom: 8,
    textAlign: "center",
    lineHeight: 32,
  },
  heroSubtitle: {
    fontSize: 16,
    color: "rgba(255,255,255,1)",
    textAlign: "center",
    paddingHorizontal: 20,
    lineHeight: 20,
  },
  inputWrap: { marginBottom: 16 },
  label: {
    fontSize: 14,
    color: "#2c3e50",
    marginBottom: 8,
    fontWeight: "600",
    marginLeft: 4,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e9ecef",
    paddingHorizontal: 4,
  },
  focused: {
    borderColor: "#4CAF50",
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
  },
  errorBorder: {
    borderColor: "#dc3545",
    backgroundColor: "#fff5f5",
    borderWidth: 2,
  },
  icon: { paddingHorizontal: 12 },
  input: {
    flex: 1,
    color: "#2c3e50",
    fontSize: 16,
    padding: 16,
    fontWeight: "400",
  },
  errorText: {
    color: "#dc3545",
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
    fontWeight: "500",
  },
});
