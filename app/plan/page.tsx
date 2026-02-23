"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { meals, getRamadanDate, RAMADAN_DAYS, type Meal, type MealType } from "../lib/meals";

export default function PlanPage() {
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const calendar = useMemo(() => {
    const days = [];
    for (let i = 1; i <= RAMADAN_DAYS; i++) {
      const date = getRamadanDate(i);
      days.push({ day: i, date, dayName: date.toLocaleDateString("en-US", { weekday: "short" }) });
    }
    return days;
  }, []);

  const suhoorMeals = meals.filter(m => m.type === "suhoor");
  const iftarMeals = meals.filter(m => m.type === "iftar");

  // Simple rotation for auto-assignment
  const getMealForDay = (day: number, type: MealType): Meal => {
    const pool = type === "suhoor" ? suhoorMeals : iftarMeals.filter(m => m.category === "main");
    return pool[(day - 1) % pool.length];
  };

  return (
    <div className="min-h-screen pb-20 sm:pb-8">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-3xl font-[var(--font-playfair)] font-semibold mb-2">
            Full Month <span className="text-gold">Planner</span>
          </h1>
          <p className="text-text-dim text-sm mb-8">
            Tap any day to see suggested meals. 30 days, 60 meals, zero stress.
          </p>
        </motion.div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-10 gap-2 mb-8">
          {calendar.map((d, i) => {
            const isSelected = selectedDay === d.day;
            const isPast = d.date < new Date(new Date().setHours(0, 0, 0, 0));
            return (
              <motion.button
                key={d.day}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.02 }}
                onClick={() => setSelectedDay(isSelected ? null : d.day)}
                className={`
                  p-3 rounded-xl border text-center cursor-pointer transition-all
                  ${isSelected ? "border-gold bg-gold/10" : "border-border bg-bg-card hover:bg-bg-card-hover"}
                  ${isPast ? "opacity-50" : ""}
                `}
              >
                <p className="text-[10px] text-text-muted">{d.dayName}</p>
                <p className={`font-[var(--font-mono)] font-bold text-lg ${isSelected ? "text-gold" : ""}`}>{d.day}</p>
                <p className="text-[9px] text-text-muted">{d.date.toLocaleDateString("en-US", { month: "short", day: "numeric" })}</p>
              </motion.button>
            );
          })}
        </div>

        {/* Selected Day Detail */}
        {selectedDay && (
          <motion.div
            key={selectedDay}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-bg-card border border-border rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-[var(--font-playfair)] text-xl font-semibold">
                  Day {selectedDay} — {getRamadanDate(selectedDay).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
                </h2>
                <p className="text-xs text-text-muted">Ramadan {selectedDay}, 1447 AH</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setSelectedDay(Math.max(1, selectedDay - 1))} className="p-2 border border-border rounded-lg hover:bg-bg-card-hover cursor-pointer"><ChevronLeft className="w-4 h-4" /></button>
                <button onClick={() => setSelectedDay(Math.min(30, selectedDay + 1))} className="p-2 border border-border rounded-lg hover:bg-bg-card-hover cursor-pointer"><ChevronRight className="w-4 h-4" /></button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="text-gold text-xs font-medium uppercase tracking-wider mb-3">Suhoor</h3>
                <DayMealCard meal={getMealForDay(selectedDay, "suhoor")} />
              </div>
              <div>
                <h3 className="text-green-light text-xs font-medium uppercase tracking-wider mb-3">Iftar Main</h3>
                <DayMealCard meal={getMealForDay(selectedDay, "iftar")} />
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function DayMealCard({ meal }: { meal: Meal }) {
  return (
    <div className="border border-border rounded-xl p-4">
      <h4 className="font-medium mb-1">{meal.name}</h4>
      {meal.nameAr && <p className="text-xs text-text-muted mb-2">{meal.nameAr}</p>}
      <p className="text-sm text-text-dim mb-3">{meal.description}</p>
      <div className="flex gap-3 text-xs text-text-muted mb-3">
        <span>{meal.prepTime}m prep</span>
        <span>{meal.calories} cal</span>
        <span>{meal.protein}g protein</span>
      </div>
      <div>
        <p className="text-[10px] text-text-muted uppercase tracking-wider mb-1">Ingredients</p>
        <div className="flex flex-wrap gap-1">
          {meal.ingredients.map(ing => (
            <span key={ing} className="text-[10px] px-2 py-0.5 rounded-full bg-bg border border-border">{ing}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
