"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { AlertCircle, TrendingDown, ShieldCheck, Activity, Bot, Clock, ArrowDown, ArrowUp, Minus } from "lucide-react";

type TrendType = "up" | "down" | "neutral";

interface MetricCardProps {
  title: string;
  value: string;
  icon: React.ElementType;
  trendChange?: string;
  trendType?: TrendType;
  accentColor?: string;
  className?: string;
}

function MetricCard({ title, value, icon: Icon, trendChange, trendType = "neutral", accentColor = "#06b6d4", className }: MetricCardProps) {
  const TrendIcon = trendType === "up" ? ArrowUp : trendType === "down" ? ArrowDown : Minus;
  const trendColor = trendType === "up" ? "#f87171" : trendType === "down" ? "#4ade80" : "#94a3b8";

  return (
    <motion.div
      whileHover={{ y: -3, boxShadow: `0 8px 30px rgba(0,0,0,0.4)` }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={cn("cursor-pointer rounded-xl border border-white/[0.07] p-5 relative overflow-hidden", className)}
      style={{ background: "rgba(255,255,255,0.03)" }}
    >
      <div className="pointer-events-none absolute top-0 right-0 w-24 h-24 rounded-full opacity-10"
        style={{ background: `radial-gradient(circle, ${accentColor} 0%, transparent 70%)`, filter: "blur(20px)", transform: "translate(30%, -30%)" }} />
      <div className="flex items-start justify-between mb-3">
        <p className="text-xs font-medium text-white/40 uppercase tracking-wide">{title}</p>
        <div className="p-1.5 rounded-lg" style={{ background: `${accentColor}15` }}>
          <Icon className="w-3.5 h-3.5" style={{ color: accentColor }} />
        </div>
      </div>
      <div className="text-2xl font-bold text-white mb-1.5">{value}</div>
      {trendChange && (
        <div className="flex items-center gap-1 text-xs font-medium" style={{ color: trendColor }}>
          <TrendIcon className="w-3 h-3" />
          <span>{trendChange}</span>
        </div>
      )}
    </motion.div>
  );
}

export function DashboardOverview() {
  const metrics = [
    { title: "Avoidable Support Volume", value: "38%", icon: AlertCircle, trendChange: "of all contacts preventable", trendType: "neutral" as TrendType, accentColor: "#f97316" },
    { title: "Deflection Opportunity", value: "72%", icon: TrendingDown, trendChange: "High self-service potential", trendType: "down" as TrendType, accentColor: "#4ade80" },
    { title: "Highest Friction Step", value: "Cert. Access", icon: ShieldCheck, trendChange: "87/100 friction score", trendType: "up" as TrendType, accentColor: "#f87171" },
    { title: "Escalation Risk", value: "Medium", icon: Activity, trendChange: "Stable this week", trendType: "neutral" as TrendType, accentColor: "#fbbf24" },
    { title: "Self-Service Confidence", value: "84%", icon: Bot, trendChange: "+4% vs last week", trendType: "down" as TrendType, accentColor: "#06b6d4" },
    { title: "Weekly Friction Trend", value: "↓ 12%", icon: Clock, trendChange: "Improving trajectory", trendType: "down" as TrendType, accentColor: "#8b5cf6" },
  ];

  return (
    <div className="grid gap-3 grid-cols-2 lg:grid-cols-3">
      {metrics.map((m) => (
        <MetricCard key={m.title} {...m} />
      ))}
    </div>
  );
}
