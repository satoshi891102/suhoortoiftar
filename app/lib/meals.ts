export type MealType = "suhoor" | "iftar";
export type Cuisine = "South Asian" | "Middle Eastern" | "North African" | "Southeast Asian" | "General";
export type Category = "staple" | "starter" | "main" | "dessert" | "drink";

export interface Meal {
  id: string;
  name: string;
  nameAr?: string;
  type: MealType;
  cuisine: Cuisine;
  category: Category;
  prepTime: number; // minutes
  calories: number;
  protein: number; // grams
  description: string;
  ingredients: string[];
  hydrationScore: number; // 1-5
}

export const meals: Meal[] = [
  // === SUHOOR STAPLES ===
  {
    id: "s1", name: "Overnight Oats with Dates", type: "suhoor", cuisine: "General", category: "staple",
    prepTime: 5, calories: 380, protein: 12, hydrationScore: 3,
    description: "Slow-release energy oats soaked overnight with dates, honey, and chia seeds.",
    ingredients: ["Oats", "Milk", "Dates", "Chia seeds", "Honey", "Banana"],
  },
  {
    id: "s2", name: "Foul Mudammas", nameAr: "فول مدمس", type: "suhoor", cuisine: "Middle Eastern", category: "staple",
    prepTime: 15, calories: 340, protein: 18, hydrationScore: 2,
    description: "Egyptian-style fava beans with olive oil, lemon, and cumin. Protein-packed for sustained energy.",
    ingredients: ["Fava beans", "Olive oil", "Lemon", "Cumin", "Garlic", "Parsley", "Pita bread"],
  },
  {
    id: "s3", name: "Paratha with Egg", type: "suhoor", cuisine: "South Asian", category: "staple",
    prepTime: 20, calories: 450, protein: 16, hydrationScore: 1,
    description: "Flaky layered flatbread with scrambled or fried egg. A South Asian suhoor classic.",
    ingredients: ["Wheat flour", "Ghee", "Eggs", "Salt", "Onion", "Green chili"],
  },
  {
    id: "s4", name: "Açaí Bowl", type: "suhoor", cuisine: "General", category: "staple",
    prepTime: 10, calories: 320, protein: 8, hydrationScore: 5,
    description: "Frozen açaí blended thick, topped with granola, berries, and coconut. High hydration.",
    ingredients: ["Açaí pulp", "Banana", "Berries", "Granola", "Coconut flakes", "Honey"],
  },
  {
    id: "s5", name: "Shakshuka", type: "suhoor", cuisine: "North African", category: "staple",
    prepTime: 25, calories: 360, protein: 20, hydrationScore: 3,
    description: "Eggs poached in spiced tomato sauce. Rich in protein and vegetables.",
    ingredients: ["Eggs", "Tomatoes", "Bell pepper", "Onion", "Cumin", "Paprika", "Olive oil", "Bread"],
  },

  // === IFTAR STARTERS ===
  {
    id: "i1", name: "Dates & Laban", nameAr: "تمر ولبن", type: "iftar", cuisine: "Middle Eastern", category: "starter",
    prepTime: 2, calories: 180, protein: 6, hydrationScore: 5,
    description: "The Sunnah way to break fast — dates with cold buttermilk or yogurt drink.",
    ingredients: ["Medjool dates", "Laban (buttermilk)"],
  },
  {
    id: "i2", name: "Samosas", type: "iftar", cuisine: "South Asian", category: "starter",
    prepTime: 45, calories: 280, protein: 8, hydrationScore: 1,
    description: "Crispy triangular pastries filled with spiced potato and peas. Ramadan essential.",
    ingredients: ["Pastry sheets", "Potatoes", "Peas", "Onion", "Cumin", "Garam masala", "Oil"],
  },
  {
    id: "i3", name: "Harira Soup", nameAr: "حريرة", type: "iftar", cuisine: "North African", category: "starter",
    prepTime: 40, calories: 250, protein: 14, hydrationScore: 5,
    description: "Moroccan tomato-based soup with lentils, chickpeas, and herbs. Traditional Ramadan soup.",
    ingredients: ["Lentils", "Chickpeas", "Tomatoes", "Onion", "Celery", "Cilantro", "Ginger", "Vermicelli"],
  },
  {
    id: "i4", name: "Fattoush Salad", nameAr: "فتوش", type: "iftar", cuisine: "Middle Eastern", category: "starter",
    prepTime: 15, calories: 180, protein: 4, hydrationScore: 4,
    description: "Levantine bread salad with crispy pita, sumac dressing, and fresh vegetables.",
    ingredients: ["Pita bread", "Lettuce", "Tomatoes", "Cucumber", "Radish", "Sumac", "Olive oil", "Lemon"],
  },

  // === IFTAR MAINS ===
  {
    id: "i5", name: "Chicken Biryani", type: "iftar", cuisine: "South Asian", category: "main",
    prepTime: 60, calories: 580, protein: 32, hydrationScore: 2,
    description: "Fragrant layered rice with marinated chicken, saffron, and fried onions.",
    ingredients: ["Basmati rice", "Chicken", "Yogurt", "Saffron", "Onions", "Garam masala", "Ghee", "Mint"],
  },
  {
    id: "i6", name: "Lamb Tagine", nameAr: "طاجين", type: "iftar", cuisine: "North African", category: "main",
    prepTime: 90, calories: 520, protein: 35, hydrationScore: 3,
    description: "Slow-cooked Moroccan lamb with apricots, almonds, and warming spices.",
    ingredients: ["Lamb shoulder", "Apricots", "Almonds", "Onion", "Cinnamon", "Ginger", "Honey", "Couscous"],
  },
  {
    id: "i7", name: "Nasi Goreng", type: "iftar", cuisine: "Southeast Asian", category: "main",
    prepTime: 25, calories: 480, protein: 22, hydrationScore: 2,
    description: "Indonesian fried rice with sweet soy, shrimp paste, and fried egg. Quick and satisfying.",
    ingredients: ["Rice", "Eggs", "Shrimp paste", "Kecap manis", "Garlic", "Shallots", "Chicken", "Vegetables"],
  },
  {
    id: "i8", name: "Mansaf", nameAr: "منسف", type: "iftar", cuisine: "Middle Eastern", category: "main",
    prepTime: 120, calories: 650, protein: 38, hydrationScore: 2,
    description: "Jordanian national dish — lamb cooked in fermented yogurt (jameed) served over rice.",
    ingredients: ["Lamb", "Jameed (dried yogurt)", "Rice", "Pine nuts", "Almonds", "Ghee", "Turmeric"],
  },
  {
    id: "i9", name: "Chicken Rendang", type: "iftar", cuisine: "Southeast Asian", category: "main",
    prepTime: 75, calories: 440, protein: 28, hydrationScore: 2,
    description: "Malaysian slow-cooked chicken in rich coconut and spice paste. Intense and aromatic.",
    ingredients: ["Chicken", "Coconut milk", "Lemongrass", "Galangal", "Turmeric", "Chili", "Shallots"],
  },
  {
    id: "i10", name: "Kofta with Rice", type: "iftar", cuisine: "Middle Eastern", category: "main",
    prepTime: 40, calories: 520, protein: 30, hydrationScore: 2,
    description: "Spiced lamb or beef meatballs in tomato sauce, served with fragrant rice.",
    ingredients: ["Ground lamb", "Onion", "Parsley", "Cumin", "Coriander", "Tomato sauce", "Rice"],
  },

  // === DESSERTS ===
  {
    id: "d1", name: "Kunafa", nameAr: "كنافة", type: "iftar", cuisine: "Middle Eastern", category: "dessert",
    prepTime: 45, calories: 380, protein: 8, hydrationScore: 1,
    description: "Crispy shredded pastry filled with sweet cheese, soaked in orange blossom syrup.",
    ingredients: ["Kataifi pastry", "Akkawi cheese", "Butter", "Sugar syrup", "Orange blossom water"],
  },
  {
    id: "d2", name: "Kheer", type: "iftar", cuisine: "South Asian", category: "dessert",
    prepTime: 35, calories: 280, protein: 8, hydrationScore: 3,
    description: "Creamy rice pudding with cardamom, saffron, and pistachios.",
    ingredients: ["Rice", "Milk", "Sugar", "Cardamom", "Saffron", "Pistachios", "Rose water"],
  },
  {
    id: "d3", name: "Baklava", type: "iftar", cuisine: "Middle Eastern", category: "dessert",
    prepTime: 60, calories: 350, protein: 6, hydrationScore: 1,
    description: "Layers of crispy filo pastry with nuts and honey syrup. A Ramadan celebration staple.",
    ingredients: ["Filo pastry", "Pistachios", "Walnuts", "Butter", "Honey", "Sugar", "Lemon"],
  },

  // === DRINKS ===
  {
    id: "dr1", name: "Jallab", nameAr: "جلاب", type: "iftar", cuisine: "Middle Eastern", category: "drink",
    prepTime: 5, calories: 120, protein: 1, hydrationScore: 5,
    description: "Sweet date and grape molasses drink with pine nuts and raisins. Hydrating iftar classic.",
    ingredients: ["Jallab syrup", "Rose water", "Pine nuts", "Raisins", "Ice"],
  },
  {
    id: "dr2", name: "Rooh Afza Sharbat", type: "iftar", cuisine: "South Asian", category: "drink",
    prepTime: 3, calories: 90, protein: 0, hydrationScore: 5,
    description: "Rose-flavored cooling drink mixed with milk or water. The taste of Ramadan in South Asia.",
    ingredients: ["Rooh Afza syrup", "Milk", "Ice", "Basil seeds (optional)"],
  },
  {
    id: "dr3", name: "Qamar al-Din", nameAr: "قمر الدين", type: "iftar", cuisine: "Middle Eastern", category: "drink",
    prepTime: 10, calories: 140, protein: 2, hydrationScore: 5,
    description: "Thick apricot juice traditionally served during Ramadan. Rich in vitamins and natural sugar.",
    ingredients: ["Dried apricot paste", "Water", "Sugar", "Orange blossom water"],
  },
];

// Ramadan 1447 starts Feb 19, 2026
export const RAMADAN_START = new Date(2026, 1, 19); // Month is 0-indexed
export const RAMADAN_DAYS = 30;

export function getRamadanDay(): number {
  const now = new Date();
  const diff = Math.floor((now.getTime() - RAMADAN_START.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(1, Math.min(RAMADAN_DAYS, diff + 1));
}

export function getRamadanDate(day: number): Date {
  const d = new Date(RAMADAN_START);
  d.setDate(d.getDate() + day - 1);
  return d;
}

export function getMealsByType(type: MealType): Meal[] {
  return meals.filter(m => m.type === type);
}

export function getMealsByCuisine(cuisine: Cuisine): Meal[] {
  return meals.filter(m => m.cuisine === cuisine);
}

export function getMealsByCategory(category: Category): Meal[] {
  return meals.filter(m => m.category === category);
}
