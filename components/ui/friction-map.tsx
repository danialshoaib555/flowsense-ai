"use client";

import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface JourneyStep {
  step: string;
  frictionScore: number;
  supportVolume: number;
  dropOffRisk: "Low" | "Medium" | "High";
  aiRecommendation: string;
}

const journeyData: JourneyStep[] = [
  { step: "Course Selection", frictionScore: 54, supportVolume: 96, dropOffRisk: "Medium", aiRecommendation: "Add an eligibility checker before registration to help learners select the correct course path." },
  { step: "Registration", frictionScore: 38, supportVolume: 54, dropOffRisk: "Low", aiRecommendation: "Send instant payment confirmation to reduce uncertainty after registration is completed." },
  { step: "Scheduling", frictionScore: 61, supportVolume: 88, dropOffRisk: "Medium", aiRecommendation: "Add proactive class reminders 24 hours before with a one-click reschedule option." },
  { step: "Training Module", frictionScore: 49, supportVolume: 61, dropOffRisk: "Medium", aiRecommendation: "Add module access troubleshooter to resolve technical access issues without contacting support." },
  { step: "Quiz / Assessment", frictionScore: 65, supportVolume: 67, dropOffRisk: "Medium", aiRecommendation: "Display a post-failure guidance card with retry count, study resources, and next steps." },
  { step: "Certificate Access", frictionScore: 87, supportVolume: 148, dropOffRisk: "High", aiRecommendation: "Add a self-service certificate recovery flow inside the learner dashboard before users contact support." },
  { step: "Renewal", frictionScore: 74, supportVolume: 121, dropOffRisk: "High", aiRecommendation: "Build a renewal eligibility checker with expiry visibility and automated reminders at 60, 30, and 7 days." },
];

function frictionColor(score: number) {
  if (score >= 75) return "#f87171";
  if (score >= 55) return "#fbbf24";
  return "#4ade80";
}

function riskColor(risk: string) {
  if (risk === "High") return "text-red-400 bg-red-500/10 border-red-500/20";
  if (risk === "Medium") return "text-amber-400 bg-amber-500/10 border-amber-500/20";
  return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
}

export function FrictionMap() {
  return (
    <div className="space-y-3">
      {journeyData.map((item, idx) => {
        const color = frictionColor(item.frictionScore);
        return (
          <motion.div
            key={item.step}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.06, duration: 0.4 }}
            className="rounded-xl border border-white/[0.07] p-4 relative overflow-hidden"
            style={{ background: "rgba(255,255,255,0.02)" }}
          >
            {/* Left accent bar */}
            <div className="absolute left-0 top-0 bottom-0 w-0.5 rounded-full" style={{ background: color }} />

            <div className="flex items-start gap-4 pl-3">
              {/* Step number */}
              <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white/40 border border-white/10 mt-0.5">
                {idx + 1}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-3 flex-wrap mb-3">
                  <h3 className="font-semibold text-white text-sm">{item.step}</h3>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={cn("text-[10px] font-medium px-2 py-0.5 rounded-full border", riskColor(item.dropOffRisk))}>
                      {item.dropOffRisk} Risk
                    </span>
                    <span className="text-[10px] text-white/35">Vol: {item.supportVolume}</span>
                  </div>
                </div>

                {/* Friction bar */}
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[10px] text-white/30 w-20 flex-shrink-0">Friction Score</span>
                  <div className="flex-1 h-1.5 rounded-full bg-white/[0.06]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.frictionScore}%` }}
                      transition={{ delay: idx * 0.06 + 0.3, duration: 0.6 }}
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, ${color}80, ${color})` }}
                    />
                  </div>
                  <span className="text-xs font-bold w-8 text-right" style={{ color }}>{item.frictionScore}</span>
                </div>

                {/* AI recommendation */}
                <div className="flex items-start gap-2 p-2.5 rounded-lg" style={{ background: "rgba(6,182,212,0.05)", border: "1px solid rgba(6,182,212,0.1)" }}>
                  <TrendingUp className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-white/50 leading-relaxed">{item.aiRecommendation}</p>
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
      <p className="text-xs text-white/20 text-right pt-1">Simulated AI Output · Mock Data</p>
    </div>
  );
}
