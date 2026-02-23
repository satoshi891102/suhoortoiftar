"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Clock, Flame, Droplets, ChevronRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { meals, getRamadanDay, getRamadanDate, RAMADAN_DAYS, type Meal } from "./lib/meals";

function MealCard({ meal, delay }: { meal: Meal; delay: number }) {
  const cuisineColors: Record<string, string> = {
    "South Asian": "#f59e0b",
    "Middle Eastern": "#d4a853",
    "North African": "#ef4444",
    "Southeast Asian": "#22c55e",
    "General": "#94a3b8",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-bg-card border border-border rounded-xl p-4 hover:bg-bg-card-hover transition-colors"
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-medium text-sm">{meal.name}</h3>
        <span className="text-[10px] px-2 py-0.5 rounded-full border" style={{ color: cuisineColors[meal.cuisine], borderColor: cuisineColors[meal.cuisine] + "40" }}>
          {meal.cuisine}
        </span>
      </div>
      {meal.nameAr && <p className="text-xs text-text-muted mb-2 font-[var(--font-playfair)]">{meal.nameAr}</p>}
      <p className="text-xs text-text-dim mb-3 line-clamp-2">{meal.description}</p>
      <div className="flex items-center gap-3 text-[10px] text-text-muted">
        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{meal.prepTime}m</span>
        <span className="flex items-center gap-1"><Flame className="w-3 h-3" />{meal.calories}cal</span>
        <span className="flex items-center gap-1 font-[var(--font-mono)]">{meal.protein}g protein</span>
        <span className="flex items-center gap-1"><Droplets className="w-3 h-3" />{"💧".repeat(Math.min(meal.hydrationScore, 5))}</span>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const currentDay = getRamadanDay();
  const daysRemaining = RAMADAN_DAYS - currentDay;

  // Generate a week of suggested meals
  const weekPlan = useMemo(() => {
    const suhoorMeals = meals.filter(m => m.type === "suhoor");
    const iftarStarters = meals.filter(m => m.type === "iftar" && (m.category === "starter" || m.category === "drink"));
    const iftarMains = meals.filter(m => m.type === "iftar" && m.category === "main");
    const days = [];
    for (let i = 0; i < 7 && currentDay + i <= RAMADAN_DAYS; i++) {
      const dayNum = currentDay + i;
      const date = getRamadanDate(dayNum);
      days.push({
        day: dayNum,
        date,
        dayName: date.toLocaleDateString("en-US", { weekday: "short" }),
        suhoor: suhoorMeals[i % suhoorMeals.length],
        starter: iftarStarters[i % iftarStarters.length],
        main: iftarMains[i % iftarMains.length],
      });
    }
    return days;
  }, [currentDay]);

  return (
    <div className="min-h-screen pb-20 sm:pb-8">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 py-16 sm:py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <p className="text-gold text-sm font-medium mb-3 flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4" /> Ramadan 1447 — Day {currentDay} of {RAMADAN_DAYS}
            </p>
            <h1 className="text-4xl md:text-5xl font-[var(--font-playfair)] font-semibold mb-4 leading-tight">
              {daysRemaining} days remaining.
              <br />
              <span className="text-gold">Plan them all.</span>
            </h1>
            <p className="text-text-dim max-w-md mx-auto mb-8">
              Beautiful meal planning for Ramadan. Suhoor and iftar suggestions across cuisines, with grocery lists and nutrition tracking.
            </p>
            <div className="flex gap-3 justify-center">
              <Link href="/plan" className="px-6 py-3 bg-gold text-bg font-medium rounded-xl hover:bg-gold-dim transition-colors text-sm flex items-center gap-2">
                <CalendarDays className="w-4 h-4" /> Plan Your Month
              </Link>
              <Link href="/recipes" className="px-6 py-3 border border-border text-text-dim rounded-xl hover:border-text-muted hover:text-text transition-colors text-sm">
                Browse Recipes
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* This Week */}
      <section className="max-w-5xl mx-auto px-4 pb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-[var(--font-playfair)] text-xl font-semibold">This Week&apos;s Plan</h2>
          <Link href="/grocery" className="text-gold text-sm flex items-center gap-1 hover:text-gold-dim transition-colors">
            Generate Grocery List <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-6">
          {weekPlan.map((day, i) => (
            <motion.div
              key={day.day}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                  <span className="text-gold font-[var(--font-mono)] text-sm font-bold">{day.day}</span>
                </div>
                <div>
                  <p className="text-sm font-medium">{day.dayName}, {day.date.toLocaleDateString("en-US", { month: "short", day: "numeric" })}</p>
                  <p className="text-[10px] text-text-muted">Day {day.day} of Ramadan</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 ml-13">
                <div>
                  <p className="text-[10px] text-gold font-medium mb-1.5 uppercase tracking-wider">Suhoor</p>
                  <MealCard meal={day.suhoor} delay={i * 0.08 + 0.1} />
                </div>
                <div>
                  <p className="text-[10px] text-green-light font-medium mb-1.5 uppercase tracking-wider">Iftar Starter</p>
                  <MealCard meal={day.starter} delay={i * 0.08 + 0.15} />
                </div>
                <div>
                  <p className="text-[10px] text-green-light font-medium mb-1.5 uppercase tracking-wider">Iftar Main</p>
                  <MealCard meal={day.main} delay={i * 0.08 + 0.2} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Quick Stats */}
      <section className="max-w-5xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Recipes", value: meals.length.toString(), icon: "🍽️" },
            { label: "Cuisines", value: "4", icon: "🌍" },
            { label: "Days Remaining", value: daysRemaining.toString(), icon: "📅" },
            { label: "Meals to Plan", value: (daysRemaining * 2).toString(), icon: "✨" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.05 }}
              className="bg-bg-card border border-border rounded-xl p-4 text-center"
            >
              <span className="text-xl mb-1 block">{stat.icon}</span>
              <p className="font-[var(--font-mono)] font-bold text-lg">{stat.value}</p>
              <p className="text-[10px] text-text-muted">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="text-center py-6 text-text-muted text-xs">
        Built with love for Ramadan 1447. May your fasts be accepted.
      </footer>
    </div>
  );
}
