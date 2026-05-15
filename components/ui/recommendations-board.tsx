"use client";

import React from "react";
import { motion } from "framer-motion";
import { Lightbulb, TrendingUp, Zap, AlertTriangle } from "lucide-react";
import { recommendations, Recommendation } from "@/data/mock-recommendations";
import { cn } from "@/lib/utils";

function impactBadge(level: string) {
  if (level === "High") return "text-red-400 bg-red-500/10 border-red-500/20";
  if (level === "Medium") return "text-amber-400 bg-amber-500/10 border-amber-500/20";
  return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
}

function effortBadge(level: string) {
  if (level === "High") return "text-red-400/70 bg-red-500/5 border-red-500/10";
  if (level === "Medium") return "text-amber-400/70 bg-amber-500/5 border-amber-500/10";
  return "text-emerald-400/70 bg-emerald-500/5 border-emerald-500/10";
}

function statusBadge(status: string) {
  if (status === "Recommended") return "text-cyan-400 bg-cyan-500/10 border-cyan-500/20";
  if (status === "Planned") return "text-violet-400 bg-violet-500/10 border-violet-500/20";
  if (status === "Monitoring") return "text-amber-400 bg-amber-500/10 border-amber-500/20";
  return "text-white/30 bg-white/[0.04] border-white/10";
}

function RecCard({ rec, idx }: { rec: Recommendation; idx: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.07, duration: 0.4 }}
      className="rounded-xl border border-white/[0.07] p-5 relative overflow-hidden"
      style={{ background: "rgba(255,255,255,0.02)" }}
    >
      <div className="pointer-events-none absolute top-0 right-0 w-28 h-28 opacity-[0.05] rounded-full"
        style={{ background: "radial-gradient(circle, #8b5cf6, transparent)", filter: "blur(20px)", transform: "translate(30%,-30%)" }} />

      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-start gap-2.5">
          <div className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
            style={{ background: "rgba(139,92,246,0.15)" }}>
            <Lightbulb className="w-3.5 h-3.5 text-violet-400" />
          </div>
          <h3 className="font-semibold text-white text-sm leading-snug">{rec.title}</h3>
        </div>
        <span className={cn("flex-shrink-0 text-[10px] font-medium px-2 py-0.5 rounded-full border", statusBadge(rec.status))}>
          {rec.status}
        </span>
      </div>

      <div className="flex items-center gap-2 mb-3 flex-wrap">
        <span className={cn("text-[10px] font-medium px-2 py-0.5 rounded-full border", impactBadge(rec.impact))}>
          {rec.impact} Impact
        </span>
        <span className={cn("text-[10px] font-medium px-2 py-0.5 rounded-full border", effortBadge(rec.effort))}>
          {rec.effort} Effort
        </span>
        <span className="text-[10px] text-white/30">{rec.owner}</span>
      </div>

      <p className="text-xs text-white/50 leading-relaxed mb-3">{rec.whyItMatters}</p>

      <div className="flex items-start gap-2 p-2.5 rounded-lg mb-2.5" style={{ background: "rgba(6,182,212,0.05)", border: "1px solid rgba(6,182,212,0.1)" }}>
        <TrendingUp className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-[10px] text-white/30 uppercase tracking-wide mb-0.5">Deflection Opportunity</p>
          <p className="text-xs text-cyan-400/80">{rec.deflectionOpportunity}</p>
        </div>
      </div>

      <div className="flex items-start gap-2 p-2.5 rounded-lg" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
        <Zap className="w-3.5 h-3.5 text-white/20 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-white/35 leading-relaxed">{rec.implementationNote}</p>
      </div>
    </motion.div>
  );
}

export function RecommendationsBoard() {
  const cols = {
    Recommended: recommendations.filter((r) => r.status === "Recommended"),
    Planned: recommendations.filter((r) => r.status === "Planned"),
    Monitoring: recommendations.filter((r) => r.status === "Monitoring"),
    Backlog: recommendations.filter((r) => r.status === "Backlog"),
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {recommendations.map((rec, idx) => (
          <RecCard key={rec.id} rec={rec} idx={idx} />
        ))}
      </div>
      <p className="text-xs text-white/20 text-right">Simulated AI Output · Mock Data</p>
    </div>
  );
}
