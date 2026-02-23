"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Copy, Check, Users, ChevronDown } from "lucide-react";
import { meals, getRamadanDay, RAMADAN_DAYS } from "../lib/meals";

export default function GroceryPage() {
  const [familySize, setFamilySize] = useState(4);
  const [copied, setCopied] = useState(false);
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const currentDay = getRamadanDay();

  // Get this week's meals (next 7 days)
  const weekMeals = useMemo(() => {
    const suhoorMeals = meals.filter(m => m.type === "suhoor");
    const iftarMains = meals.filter(m => m.type === "iftar" && m.category === "main");
    const iftarStarters = meals.filter(m => m.type === "iftar" && (m.category === "starter" || m.category === "drink"));

    const selected = [];
    for (let i = 0; i < 7 && currentDay + i <= RAMADAN_DAYS; i++) {
      selected.push(suhoorMeals[i % suhoorMeals.length]);
      selected.push(iftarMains[i % iftarMains.length]);
      selected.push(iftarStarters[i % iftarStarters.length]);
    }
    return selected;
  }, [currentDay]);

  // Aggregate ingredients
  const groceryList = useMemo(() => {
    const ingredientMap = new Map<string, number>();
    weekMeals.forEach(meal => {
      meal.ingredients.forEach(ing => {
        ingredientMap.set(ing, (ingredientMap.get(ing) || 0) + 1);
      });
    });

    // Categorize
    const categories: Record<string, string[]> = {
      "Produce": [], "Protein": [], "Dairy & Eggs": [], "Grains & Bread": [],
      "Spices & Seasonings": [], "Pantry": [], "Other": [],
    };

    const catMap: Record<string, string> = {
      "Tomatoes": "Produce", "Onion": "Produce", "Bell pepper": "Produce", "Cucumber": "Produce",
      "Lettuce": "Produce", "Celery": "Produce", "Radish": "Produce", "Banana": "Produce",
      "Berries": "Produce", "Lemon": "Produce", "Garlic": "Produce", "Parsley": "Produce",
      "Cilantro": "Produce", "Mint": "Produce", "Green chili": "Produce", "Shallots": "Produce",
      "Potatoes": "Produce", "Peas": "Produce", "Vegetables": "Produce",
      "Chicken": "Protein", "Lamb": "Protein", "Lamb shoulder": "Protein", "Ground lamb": "Protein",
      "Eggs": "Dairy & Eggs", "Milk": "Dairy & Eggs", "Yogurt": "Dairy & Eggs", "Ghee": "Dairy & Eggs",
      "Butter": "Dairy & Eggs", "Akkawi cheese": "Dairy & Eggs", "Coconut milk": "Dairy & Eggs",
      "Laban (buttermilk)": "Dairy & Eggs", "Jameed (dried yogurt)": "Dairy & Eggs",
      "Rice": "Grains & Bread", "Basmati rice": "Grains & Bread", "Oats": "Grains & Bread",
      "Wheat flour": "Grains & Bread", "Pita bread": "Grains & Bread", "Bread": "Grains & Bread",
      "Vermicelli": "Grains & Bread", "Couscous": "Grains & Bread", "Pastry sheets": "Grains & Bread",
      "Filo pastry": "Grains & Bread", "Kataifi pastry": "Grains & Bread", "Granola": "Grains & Bread",
      "Cumin": "Spices & Seasonings", "Garam masala": "Spices & Seasonings", "Paprika": "Spices & Seasonings",
      "Cinnamon": "Spices & Seasonings", "Ginger": "Spices & Seasonings", "Sumac": "Spices & Seasonings",
      "Turmeric": "Spices & Seasonings", "Coriander": "Spices & Seasonings", "Cardamom": "Spices & Seasonings",
      "Lemongrass": "Spices & Seasonings", "Galangal": "Spices & Seasonings", "Chili": "Spices & Seasonings",
      "Saffron": "Spices & Seasonings", "Salt": "Spices & Seasonings",
      "Olive oil": "Pantry", "Oil": "Pantry", "Honey": "Pantry", "Sugar": "Pantry",
      "Sugar syrup": "Pantry", "Tomato sauce": "Pantry", "Kecap manis": "Pantry",
      "Shrimp paste": "Pantry", "Rose water": "Pantry", "Orange blossom water": "Pantry",
      "Chia seeds": "Pantry", "Lentils": "Pantry", "Chickpeas": "Pantry", "Fava beans": "Pantry",
      "Dates": "Pantry", "Medjool dates": "Pantry", "Apricots": "Pantry",
    };

    ingredientMap.forEach((count, ing) => {
      const cat = catMap[ing] || "Other";
      const label = count > 1 ? `${ing} (x${count * familySize})` : `${ing} (x${familySize})`;
      categories[cat].push(label);
    });

    return Object.entries(categories).filter(([, items]) => items.length > 0);
  }, [weekMeals, familySize]);

  const toggleItem = (item: string) => {
    const next = new Set(checked);
    if (next.has(item)) next.delete(item); else next.add(item);
    setChecked(next);
  };

  const totalItems = groceryList.reduce((sum, [, items]) => sum + items.length, 0);
  const checkedCount = checked.size;

  const copyList = () => {
    const text = groceryList.map(([cat, items]) => `${cat}:\n${items.map(i => `  - ${i}`).join("\n")}`).join("\n\n");
    navigator.clipboard.writeText(`Ramadan Week ${Math.ceil(currentDay / 7)} Grocery List (Family of ${familySize})\n\n${text}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen pb-20 sm:pb-8">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-3xl font-[var(--font-playfair)] font-semibold mb-2">
            <span className="text-gold">Smart</span> Grocery List
          </h1>
          <p className="text-text-dim text-sm mb-6">
            Auto-generated from this week&apos;s meal plan. Organized by category, scaled to your family size.
          </p>
        </motion.div>

        {/* Controls */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Users className="w-4 h-4 text-text-muted" />
            <span className="text-sm text-text-dim">Family size:</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                <button
                  key={n}
                  onClick={() => setFamilySize(n)}
                  className={`w-8 h-8 rounded-lg text-xs font-[var(--font-mono)] cursor-pointer transition-colors ${familySize === n ? "bg-gold text-bg font-bold" : "bg-bg-card border border-border text-text-muted hover:text-text"}`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
          <button onClick={copyList} className="flex items-center gap-1.5 px-4 py-2 bg-gold text-bg text-sm font-medium rounded-xl hover:bg-gold-dim transition-colors cursor-pointer">
            {copied ? <><Check className="w-4 h-4" /> Copied!</> : <><Copy className="w-4 h-4" /> Copy List</>}
          </button>
        </div>

        {/* Progress */}
        <div className="bg-bg-card border border-border rounded-xl p-4 mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm">{checkedCount} of {totalItems} items checked</span>
            <span className="text-xs text-text-muted">{Math.round((checkedCount / totalItems) * 100)}%</span>
          </div>
          <div className="h-2 bg-bg rounded-full overflow-hidden">
            <motion.div className="h-full bg-gold rounded-full" animate={{ width: `${(checkedCount / totalItems) * 100}%` }} />
          </div>
        </div>

        {/* Grocery Categories */}
        <div className="space-y-4">
          {groceryList.map(([category, items], ci) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: ci * 0.05 }}
              className="bg-bg-card border border-border rounded-xl overflow-hidden"
            >
              <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                <h3 className="font-medium text-sm">{category}</h3>
                <span className="text-[10px] text-text-muted">{items.length} items</span>
              </div>
              <div className="divide-y divide-border/50">
                {items.map(item => {
                  const isChecked = checked.has(item);
                  return (
                    <button
                      key={item}
                      onClick={() => toggleItem(item)}
                      className={`w-full px-4 py-2.5 flex items-center gap-3 text-left text-sm cursor-pointer transition-colors hover:bg-bg-card-hover ${isChecked ? "text-text-muted line-through" : ""}`}
                    >
                      <div className={`w-4 h-4 rounded border flex-shrink-0 flex items-center justify-center ${isChecked ? "bg-gold border-gold" : "border-border"}`}>
                        {isChecked && <Check className="w-3 h-3 text-bg" />}
                      </div>
                      {item}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
