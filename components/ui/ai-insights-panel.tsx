"use client";

import React from "react";
import { motion } from "framer-motion";
import { Brain, TrendingUp, Zap } from "lucide-react";
import { aiInsights } from "@/data/mock-ai-insights";
import { cn } from "@/lib/utils";

function impactColor(level: string) {
  if (level === "High") return { text: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/20" };
  if (level === "Medium") return { text: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" };
  return { text: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" };
}

export function AIInsightsPanel() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Brain className="w-4 h-4 text-cyan-400" />
        <span className="text-xs font-medium text-white/40 uppercase tracking-widest">Simulated AI Output</span>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {aiInsights.map((insight, idx) => {
          const impact = impactColor(insight.impactLevel);
          return (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08, duration: 0.4 }}
              className="rounded-xl border border-white/[0.07] p-5 relative overflow-hidden"
              style={{ background: "rgba(255,255,255,0.02)" }}
            >
              {/* Glow */}
              <div className="pointer-events-none absolute top-0 right-0 w-32 h-32 opacity-[0.06] rounded-full"
                style={{ background: "radial-gradient(circle, #06b6d4, transparent)", filter: "blur(20px)", transform: "translate(30%,-30%)" }} />

              <div className="flex items-start justify-between gap-2 mb-3">
                <h3 className="font-semibold text-white text-sm leading-snug">{insight.title}</h3>
                <span className={cn("flex-shrink-0 text-[10px] font-medium px-2 py-0.5 rounded-full border", impact.text, impact.bg, impact.border)}>
                  {insight.impactLevel} Impact
                </span>
              </div>

              <div className="flex items-center gap-3 mb-3">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] text-white/30">AI Confidence</span>
                    <span className="text-[10px] font-bold text-cyan-400">{insight.confidenceScore}%</span>
                  </div>
                  <div className="h-1 rounded-full bg-white/[0.06]">
                    <div className="h-full rounded-full" style={{ width: `${insight.confidenceScore}%`, background: "linear-gradient(90deg, #06b6d4, #8b5cf6)" }} />
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-[10px] text-white/30">Step</p>
                  <p className="text-[11px] text-white/60 font-medium">{insight.journeyStep}</p>
                </div>
              </div>

              <p className="text-xs text-white/50 leading-relaxed mb-3">{insight.observation}</p>

              <div className="flex items-start gap-2 p-2.5 rounded-lg" style={{ background: "rgba(139,92,246,0.06)", border: "1px solid rgba(139,92,246,0.12)" }}>
                <TrendingUp className="w-3.5 h-3.5 text-violet-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-white/45">{insight.recommendedAction}</p>
              </div>

              <div className="mt-3 flex items-center gap-1.5">
                <Zap className="w-3 h-3 text-white/20" />
                <span className="text-[10px] text-white/25">Affected volume: {insight.affectedVolume} contacts/mo</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
