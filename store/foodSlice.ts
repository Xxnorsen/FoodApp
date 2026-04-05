import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type FoodItem = {
    id: string;
    name: string;
    description: string;
    price: number;
    rating: number;
    restaurant: string;
    category: "hot-pot" | "ramen" | "salad";
    image: any;
    categoryIcon: any;
};

type FoodState = {
    items: FoodItem[];
    favorites: string[];
};

const initialState: FoodState = {
    items: [
        {
            id: "1",
            name: "Superfood Power Bowl",
            description: "Avocado, blueberries, strawberries, broccoli, chickpeas, almonds & kidney beans on fresh greens",
            price: 14.50,
            rating: 4.9,
            restaurant: "The Green Garden",
            category: "salad",
            image: require("../assets/healthy-food4.png"),
            categoryIcon: require("../assets/Icons/salad.png"),
        },
        {
            id: "2",
            name: "Grilled Sirloin Steak",
            description: "Juicy sirloin on a black plate with arugula, cherry tomatoes & roasted vegetables",
            price: 18.5,
            rating: 4.6,
            restaurant: "Flame & Grill",
            category: "hot-pot",
            image: require("../assets/beef.png"),
            categoryIcon: require("../assets/Icons/hot-pot.png"),
        },
        {
            id: "3",
            name: "Rainbow Buddha Bowl",
            description: "Colorful mix of cherry tomatoes, cucumber, corn, blueberries, kidney beans & mango chunks",
            price: 11.99,
            rating: 4.5,
            restaurant: "Green Bowl",
            category: "salad",
            image: require("../assets/healthy-food2.png"),
            categoryIcon: require("../assets/Icons/salad.png"),
        },
        {
            id: "4",
            name: "Cheesy Tomato Pizza",
            description: "Stone-baked pizza loaded with melted mozzarella, cherry tomatoes & fresh basil leaves",
            price: 14.0,
            rating: 4.7,
            restaurant: "Pizzeria Roma",
            category: "hot-pot",
            image: require("../assets/pizza.png"),
            categoryIcon: require("../assets/Icons/hot-pot.png"),
        },
        {
            id: "5",
            name: "Spaghetti Bolognese",
            description: "Al dente spaghetti topped with slow-cooked beef & tomato meat sauce, parmesan & basil",
            price: 13.5,
            rating: 4.9,
            restaurant: "La Cucina",
            category: "ramen",
            image: require("../assets/spaghetti .png"),
            categoryIcon: require("../assets/Icons/ramen.png"),
        },
        {
            id: "6",
            name: "Whole Grilled Sea Bream",
            description: "Freshly grilled whole fish with lemon slices, cherry tomatoes, lettuce & garden greens",
            price: 16.99,
            rating: 4.4,
            restaurant: "Ocean Bites",
            category: "hot-pot",
            image: require("../assets/fish.png"),
            categoryIcon: require("../assets/Icons/hot-pot.png"),
        },
        {
            id: "7",
            name: "Crispy Egg Rösti",
            description: "Golden crispy potato rösti topped with a sunny-side egg and fresh herbs",
            price: 9.5,
            rating: 4.3,
            restaurant: "Morning Table",
            category: "hot-pot",
            image: require("../assets/Egg.png"),
            categoryIcon: require("../assets/Icons/hot-pot.png"),
        },
    ],
    favorites: [],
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
    },
});

export const { toggleFavorite } = foodSlice.actions;
export default foodSlice.reducer;
