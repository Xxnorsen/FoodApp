import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type CategoryId = "hot-pot" | "ramen" | "salad";

export type FoodItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  restaurant: string;
  category: CategoryId;
  image: any;
  categoryIcon: any;
  prepMinutes: number;
  calories: number;
};

export type CartLine = {
  id: string;
  quantity: number;
};

type FoodState = {
  items: FoodItem[];
  favorites: string[];
  cart: CartLine[];
};

const hotPotIcon = require("../assets/Icons/hot-pot.png");
const ramenIcon = require("../assets/Icons/ramen.png");
const saladIcon = require("../assets/Icons/salad.png");

const initialState: FoodState = {
  items: [
    {
      id: "1",
      name: "Superfood Power Bowl",
      description:
        "Avocado, blueberries, strawberries, broccoli, chickpeas, almonds & kidney beans on fresh greens.",
      price: 14.5,
      rating: 4.9,
      restaurant: "The Green Garden",
      category: "salad",
      image: require("../assets/healthy-food4.png"),
      categoryIcon: saladIcon,
      prepMinutes: 15,
      calories: 520,
    },
    {
      id: "2",
      name: "Grilled Sirloin Steak",
      description:
        "Juicy sirloin on a black plate with arugula, cherry tomatoes & roasted vegetables.",
      price: 18.5,
      rating: 4.6,
      restaurant: "Flame & Grill",
      category: "hot-pot",
      image: require("../assets/beef.png"),
      categoryIcon: hotPotIcon,
      prepMinutes: 25,
      calories: 780,
    },
    {
      id: "3",
      name: "Rainbow Buddha Bowl",
      description:
        "Colorful mix of cherry tomatoes, cucumber, corn, blueberries, kidney beans & mango chunks.",
      price: 11.99,
      rating: 4.5,
      restaurant: "Green Bowl",
      category: "salad",
      image: require("../assets/healthy-food2.png"),
      categoryIcon: saladIcon,
      prepMinutes: 12,
      calories: 460,
    },
    {
      id: "4",
      name: "Cheesy Tomato Pizza",
      description:
        "Stone-baked pizza loaded with melted mozzarella, cherry tomatoes & fresh basil leaves.",
      price: 14.0,
      rating: 4.7,
      restaurant: "Pizzeria Roma",
      category: "hot-pot",
      image: require("../assets/pizza.png"),
      categoryIcon: hotPotIcon,
      prepMinutes: 20,
      calories: 860,
    },
    {
      id: "5",
      name: "Spaghetti Bolognese",
      description:
        "Al dente spaghetti topped with slow-cooked beef & tomato meat sauce, parmesan & basil.",
      price: 13.5,
      rating: 4.9,
      restaurant: "La Cucina",
      category: "ramen",
      image: require("../assets/spaghetti .png"),
      categoryIcon: ramenIcon,
      prepMinutes: 18,
      calories: 720,
    },
    {
      id: "6",
      name: "Whole Grilled Sea Bream",
      description:
        "Freshly grilled whole fish with lemon slices, cherry tomatoes, lettuce & garden greens.",
      price: 16.99,
      rating: 4.4,
      restaurant: "Ocean Bites",
      category: "hot-pot",
      image: require("../assets/fish.png"),
      categoryIcon: hotPotIcon,
      prepMinutes: 22,
      calories: 640,
    },
    {
      id: "7",
      name: "Crispy Egg Rösti",
      description:
        "Golden crispy potato rösti topped with a sunny-side egg and fresh herbs.",
      price: 9.5,
      rating: 4.3,
      restaurant: "Morning Table",
      category: "hot-pot",
      image: require("../assets/Egg.png"),
      categoryIcon: hotPotIcon,
      prepMinutes: 10,
      calories: 540,
    },
    {
      id: "8",
      name: "Creamy Carbonara",
      description:
        "Silky egg and pecorino sauce, crispy guanciale, black pepper — the Roman classic.",
      price: 12.75,
      rating: 4.8,
      restaurant: "La Cucina",
      category: "ramen",
      image: require("../assets/spaghetti .png"),
      categoryIcon: ramenIcon,
      prepMinutes: 15,
      calories: 680,
    },
    {
      id: "9",
      name: "Margherita Napoletana",
      description:
        "Wood-fired pizza with San Marzano tomato, fior di latte, basil and olive oil.",
      price: 11.5,
      rating: 4.6,
      restaurant: "Pizzeria Roma",
      category: "hot-pot",
      image: require("../assets/pizza.png"),
      categoryIcon: hotPotIcon,
      prepMinutes: 18,
      calories: 790,
    },
    {
      id: "10",
      name: "Citrus Salmon Plate",
      description:
        "Pan-seared fish with citrus glaze over roasted vegetables and fresh herbs.",
      price: 19.5,
      rating: 4.7,
      restaurant: "Ocean Bites",
      category: "hot-pot",
      image: require("../assets/fish.png"),
      categoryIcon: hotPotIcon,
      prepMinutes: 24,
      calories: 610,
    },
    {
      id: "11",
      name: "Berry Detox Bowl",
      description:
        "Acai, blueberries, banana, granola, toasted almonds and a drizzle of honey.",
      price: 10.25,
      rating: 4.5,
      restaurant: "Green Bowl",
      category: "salad",
      image: require("../assets/healthy-food2.png"),
      categoryIcon: saladIcon,
      prepMinutes: 8,
      calories: 380,
    },
    {
      id: "12",
      name: "Tuscan Ribeye",
      description:
        "Dry-aged ribeye grilled over oak with rosemary butter and charred vegetables.",
      price: 26.5,
      rating: 4.9,
      restaurant: "Flame & Grill",
      category: "hot-pot",
      image: require("../assets/beef.png"),
      categoryIcon: hotPotIcon,
      prepMinutes: 30,
      calories: 920,
    },
  ],
  favorites: [],
  cart: [],
};

const foodSlice = createSlice({
  name: "food",
  initialState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (state.favorites.includes(id)) {
        state.favorites = state.favorites.filter((f) => f !== id);
      } else {
        state.favorites.push(id);
      }
    },
    addToCart(state, action: PayloadAction<string>) {
      const line = state.cart.find((l) => l.id === action.payload);
      if (line) line.quantity += 1;
      else state.cart.push({ id: action.payload, quantity: 1 });
    },
    decrementCart(state, action: PayloadAction<string>) {
      const line = state.cart.find((l) => l.id === action.payload);
      if (!line) return;
      line.quantity -= 1;
      if (line.quantity <= 0) {
        state.cart = state.cart.filter((l) => l.id !== action.payload);
      }
    },
    removeFromCart(state, action: PayloadAction<string>) {
      state.cart = state.cart.filter((l) => l.id !== action.payload);
    },
    clearCart(state) {
      state.cart = [];
    },
  },
});

export const {
  toggleFavorite,
  addToCart,
  decrementCart,
  removeFromCart,
  clearCart,
} = foodSlice.actions;
export default foodSlice.reducer;
