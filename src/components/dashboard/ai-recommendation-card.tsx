"use client";

import React, { useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { Brain, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

interface Recommendation {
  id: string;
  text: string;
  type: "warning" | "positive" | "info";
}

const mockRecommendations: Recommendation[] = [
  {
    id: "rec-1",
    text: "Switch to battery discharge mode at 6 PM (peak tariff window)",
    type: "warning",
  },
  {
    id: "rec-2",
    text: "Solar generation peak expected at 1:30 PM tomorrow",
    type: "positive",
  },
  {
    id: "rec-3",
    text: "Reduce HVAC load by 15% to avoid grid import",
    type: "warning",
  },
];

export function AIRecommendationCard() {
  const [recs, setRecs] = useState<Recommendation[]>(mockRecommendations);

  const dismiss = (id: string) => {
    setRecs((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <GlassCard className="flex flex-col h-full bg-gradient-to-br from-white/5 to-transparent relative overflow-hidden">
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex items-center mb-6">
        <div className="p-2 bg-primary/20 rounded-lg mr-3">
          <Brain className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-bold font-sans">GARUDA AI Insights</h2>
          <p className="text-sm text-primary/80">Active recommendations</p>
        </div>
      </div>

      <div className="space-y-3 flex-grow overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-white/10">
        <AnimatePresence>
          {recs.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-center p-6 border border-dashed border-white/20 rounded-xl text-muted-foreground text-sm font-sans"
            >
              System optimized. No new recommendations.
            </motion.div>
          )}
          {recs.map((rec) => (
            <motion.div
              key={rec.id}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              className="relative overflow-hidden group"
            >
              <div
                className={`p-4 rounded-xl border bg-white/5 backdrop-blur-sm shadow-sm flex items-start 
                  ${rec.type === 'positive' ? 'border-l-4 border-l-primary border-t-white/5 border-r-white/5 border-b-white/5' : ''}
                  ${rec.type === 'warning' ? 'border-l-4 border-l-warning border-t-white/5 border-r-white/5 border-b-white/5' : ''}
                  ${rec.type === 'info' ? 'border-l-4 border-l-chart-2 border-t-white/5 border-r-white/5 border-b-white/5' : ''}
                `}
              >
                <div className="flex-grow pr-6">
                  <p className="text-sm text-foreground/90 font-sans leading-relaxed">
                    {rec.text}
                  </p>

                  {rec.type === "warning" && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-3 bg-warning/10 border-warning/20 text-warning hover:bg-warning hover:text-warning-foreground h-7 text-xs"
                    >
                      Take Action
                    </Button>
                  )}
                </div>

                <button
                  onClick={() => dismiss(rec.id)}
                  className="absolute top-3 right-3 p-1 rounded-md text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </GlassCard>
  );
}
