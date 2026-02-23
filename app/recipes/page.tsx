"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Clock, Flame, Droplets, Filter } from "lucide-react";
import { meals, type Cuisine, type Category, type MealType, type Meal } from "../lib/meals";

const cuisines: (Cuisine | "All")[] = ["All", "South Asian", "Middle Eastern", "North African", "Southeast Asian", "General"];
const categories: (Category | "All")[] = ["All", "staple", "starter", "main", "dessert", "drink"];
const mealTypes: (MealType | "All")[] = ["All", "suhoor", "iftar"];

export default function RecipesPage() {
  const [search, setSearch] = useState("");
  const [cuisine, setCuisine] = useState<Cuisine | "All">("All");
  const [category, setCategory] = useState<Category | "All">("All");
  const [mealType, setMealType] = useState<MealType | "All">("All");

  const filtered = meals.filter(m => {
    if (search && !m.name.toLowerCase().includes(search.toLowerCase()) && !m.description.toLowerCase().includes(search.toLowerCase())) return false;
    if (cuisine !== "All" && m.cuisine !== cuisine) return false;
    if (category !== "All" && m.category !== category) return false;
    if (mealType !== "All" && m.type !== mealType) return false;
    return true;
  });

  return (
    <div className="min-h-screen pb-20 sm:pb-8">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-3xl font-[var(--font-playfair)] font-semibold mb-2">
            Recipe <span className="text-gold">Library</span>
          </h1>
          <p className="text-text-dim text-sm mb-6">
            {meals.length} Ramadan recipes across {cuisines.length - 1} cuisines. From suhoor staples to iftar feasts.
          </p>
        </motion.div>

        {/* Search & Filters */}
        <div className="space-y-3 mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="Search recipes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-bg-card border border-border rounded-xl text-sm focus:outline-none focus:border-gold"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-1 text-text-muted text-xs"><Filter className="w-3 h-3" /></div>
            {mealTypes.map(t => (
              <button key={t} onClick={() => setMealType(t)} className={`text-xs px-3 py-1.5 rounded-full border cursor-pointer transition-colors ${mealType === t ? "border-gold text-gold bg-gold/10" : "border-border text-text-muted hover:text-text"}`}>
                {t === "All" ? "All meals" : t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
            <span className="text-border">|</span>
            {cuisines.map(c => (
              <button key={c} onClick={() => setCuisine(c)} className={`text-xs px-3 py-1.5 rounded-full border cursor-pointer transition-colors ${cuisine === c ? "border-gold text-gold bg-gold/10" : "border-border text-text-muted hover:text-text"}`}>
                {c}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map(c => (
              <button key={c} onClick={() => setCategory(c)} className={`text-xs px-3 py-1.5 rounded-full border cursor-pointer transition-colors ${category === c ? "border-gold text-gold bg-gold/10" : "border-border text-text-muted hover:text-text"}`}>
                {c === "All" ? "All categories" : c.charAt(0).toUpperCase() + c.slice(1) + "s"}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        <p className="text-xs text-text-muted mb-4">{filtered.length} recipes found</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((meal, i) => (
            <RecipeCard key={meal.id} meal={meal} delay={i * 0.03} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-text-muted">
            <p className="text-lg mb-2">No recipes match your filters</p>
            <button onClick={() => { setSearch(""); setCuisine("All"); setCategory("All"); setMealType("All"); }} className="text-gold text-sm cursor-pointer">Clear all filters</button>
          </div>
        )}
      </div>
    </div>
  );
}

function RecipeCard({ meal, delay }: { meal: Meal; delay: number }) {
  const [expanded, setExpanded] = useState(false);
  const typeColor = meal.type === "suhoor" ? "var(--gold)" : "var(--green-light)";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-bg-card border border-border rounded-xl p-4 hover:bg-bg-card-hover transition-colors cursor-pointer"
      onClick={() => setExpanded(!expanded)}
    >
      <div className="flex items-start justify-between mb-2">
        <div>
          <h3 className="font-medium text-sm">{meal.name}</h3>
          {meal.nameAr && <p className="text-xs text-text-muted">{meal.nameAr}</p>}
        </div>
        <span className="text-[9px] px-2 py-0.5 rounded-full border uppercase tracking-wider" style={{ color: typeColor, borderColor: typeColor + "40" }}>
          {meal.type}
        </span>
      </div>
      <p className="text-xs text-text-dim mb-3 line-clamp-2">{meal.description}</p>
      <div className="flex items-center gap-3 text-[10px] text-text-muted">
        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{meal.prepTime}m</span>
        <span className="flex items-center gap-1"><Flame className="w-3 h-3" />{meal.calories}</span>
        <span className="font-[var(--font-mono)]">{meal.protein}g</span>
        <span className="flex items-center gap-1"><Droplets className="w-3 h-3" />{"💧".repeat(Math.min(meal.hydrationScore, 5))}</span>
      </div>

      {expanded && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-3 pt-3 border-t border-border">
          <p className="text-[10px] text-text-muted uppercase tracking-wider mb-2">Ingredients</p>
          <div className="flex flex-wrap gap-1">
            {meal.ingredients.map(ing => (
              <span key={ing} className="text-[10px] px-2 py-0.5 rounded-full bg-bg border border-border">{ing}</span>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
