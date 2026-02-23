"use client";

import { motion } from "framer-motion";
import { Settings, Github, Heart, Moon, Info } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="min-h-screen pb-20 sm:pb-8">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-3xl font-[var(--font-playfair)] font-semibold mb-2">
            <span className="text-gold">Settings</span>
          </h1>
          <p className="text-text-dim text-sm mb-8">Customize your Ramadan meal planning experience.</p>
        </motion.div>

        <div className="space-y-4">
          {/* About */}
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="bg-bg-card border border-border rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                <Info className="w-5 h-5 text-gold" />
              </div>
              <div>
                <h2 className="font-medium">SuhoorToIftar</h2>
                <p className="text-xs text-text-muted">v1.0.0 — Ramadan 1447</p>
              </div>
            </div>
            <p className="text-sm text-text-dim leading-relaxed">
              SuhoorToIftar is a free, open-source meal planning app built specifically for Ramadan. 
              It helps families plan suhoor and iftar meals across 30 days of fasting, with recipes from 
              South Asian, Middle Eastern, North African, and Southeast Asian cuisines.
            </p>
          </motion.div>

          {/* Features */}
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-bg-card border border-border rounded-xl p-6">
            <h2 className="font-medium mb-4 flex items-center gap-2">
              <Moon className="w-4 h-4 text-gold" /> Features
            </h2>
            <ul className="space-y-2 text-sm text-text-dim">
              <li className="flex items-start gap-2">
                <span className="text-gold mt-0.5">●</span>
                <span><strong>30-Day Calendar</strong> — Plan every suhoor and iftar for the full month</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold mt-0.5">●</span>
                <span><strong>{">"}20 Recipes</strong> — Curated for Ramadan across 4 cuisines with nutrition info</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold mt-0.5">●</span>
                <span><strong>Smart Grocery Lists</strong> — Auto-generated from your meal plan, scaled to family size</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold mt-0.5">●</span>
                <span><strong>Nutrition Tracking</strong> — Calories, protein, and hydration scores for fasting optimization</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold mt-0.5">●</span>
                <span><strong>Hydration Focus</strong> — Each recipe rated for hydration to help maintain water balance</span>
              </li>
            </ul>
          </motion.div>

          {/* Cuisine Guide */}
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-bg-card border border-border rounded-xl p-6">
            <h2 className="font-medium mb-4">Cuisines</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { name: "South Asian", flag: "🇵🇰", desc: "Paratha, biryani, samosas, kheer" },
                { name: "Middle Eastern", flag: "🇸🇦", desc: "Foul, fattoush, mansaf, kunafa" },
                { name: "North African", flag: "🇲🇦", desc: "Harira, shakshuka, lamb tagine" },
                { name: "Southeast Asian", flag: "🇲🇾", desc: "Nasi goreng, rendang" },
              ].map(c => (
                <div key={c.name} className="border border-border rounded-lg p-3">
                  <p className="text-sm font-medium">{c.flag} {c.name}</p>
                  <p className="text-[10px] text-text-muted mt-1">{c.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Credits */}
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-bg-card border border-border rounded-xl p-6">
            <h2 className="font-medium mb-3 flex items-center gap-2">
              <Heart className="w-4 h-4 text-shame" /> Built With Love
            </h2>
            <p className="text-sm text-text-dim mb-4">
              Made for the Ummah during Ramadan 1447 by Basirah AI. Free and open source.
            </p>
            <a
              href="https://github.com/satoshi891102/suhoortoiftar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-sm text-text-muted hover:text-text hover:border-text-muted transition-colors"
            >
              <Github className="w-4 h-4" /> View on GitHub
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
