"use client";

import React from "react";
import { motion } from "framer-motion";
import { DashboardOverview } from "@/components/ui/dashboard-overview";
import { Brain, TrendingDown, AlertCircle, ChevronRight } from "lucide-react";

const topDrivers = [
  { label: "Certificate Access", volume: 148, pct: 78 },
  { label: "Renewal Clarification", volume: 121, pct: 82 },
  { label: "Course Selection", volume: 96, pct: 71 },
  { label: "Reschedule Request", volume: 88, pct: 64 },
];

export function OverviewPage() {
  return (
    <div className="space-y-6 max-w-5xl">
      {/* KPIs */}
      <section>
        <h2 className="text-xs font-medium text-white/30 uppercase tracking-widest mb-3">Operational Intelligence · Mock Data</h2>
        <DashboardOverview />
      </section>

      {/* AI Summary */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.4 }}
        className="rounded-xl border p-5 relative overflow-hidden"
        style={{ background: "rgba(6,182,212,0.04)", borderColor: "rgba(6,182,212,0.12)" }}
      >
        <div className="pointer-events-none absolute top-0 right-0 w-40 h-40 opacity-[0.08] rounded-full"
          style={{ background: "radial-gradient(circle, #06b6d4, transparent)", filter: "blur(30px)", transform: "translate(30%,-30%)" }} />
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg flex-shrink-0" style={{ background: "rgba(6,182,212,0.15)" }}>
            <Brain className="w-4 h-4 text-cyan-400" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <p className="text-xs font-medium text-cyan-400/80 uppercase tracking-wider">AI Summary</p>
              <span className="text-[10px] text-white/20 border border-white/10 px-1.5 py-0.5 rounded">Simulated AI Output</span>
            </div>
            <p className="text-sm text-white/65 leading-relaxed">
              Mock analysis suggests certificate access, renewal clarification, and course selection are the highest-value opportunities for support deflection. Preventative self-service flows could reduce avoidable support dependency by targeting these friction points earlier in the learner journey.
            </p>
          </div>
        </div>
      </motion.section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Top friction drivers */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="rounded-xl border border-white/[0.07] p-5"
          style={{ background: "rgba(255,255,255,0.02)" }}
        >
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-4 h-4 text-red-400" />
            <h3 className="text-sm font-semibold text-white">Top Friction Drivers</h3>
          </div>
          <div className="space-y-3">
            {topDrivers.map((d) => (
              <div key={d.label}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-white/60">{d.label}</span>
                  <span className="text-xs text-white/35">{d.volume} contacts</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/[0.06]">
                  <div className="h-full rounded-full" style={{ width: `${(d.volume / 150) * 100}%`, background: "linear-gradient(90deg, #f87171, #fb923c)" }} />
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Deflection opportunity */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.4 }}
          className="rounded-xl border border-white/[0.07] p-5"
          style={{ background: "rgba(255,255,255,0.02)" }}
        >
          <div className="flex items-center gap-2 mb-4">
            <TrendingDown className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-semibold text-white">Deflection Opportunity</h3>
          </div>
          <div className="space-y-3">
            {topDrivers.map((d) => (
              <div key={d.label}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-white/60">{d.label}</span>
                  <span className="text-xs text-emerald-400">{d.pct}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/[0.06]">
                  <div className="h-full rounded-full" style={{ width: `${d.pct}%`, background: "linear-gradient(90deg, #4ade80, #06b6d4)" }} />
                </div>
              </div>
            ))}
          </div>
        </motion.section>
      </div>

      {/* Recent AI observations */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="rounded-xl border border-white/[0.07] p-5"
        style={{ background: "rgba(255,255,255,0.02)" }}
      >
        <h3 className="text-sm font-semibold text-white mb-3">Recent AI Observations</h3>
        <div className="space-y-2">
          {[
            "Certificate retrieval requests represent the highest single source of avoidable support volume.",
            "Renewal-related friction shows strong self-service deflection potential of 82%.",
            "Course selection confusion creates early-funnel dependency that compounds downstream.",
            "Post-quiz guidance gaps are contributing to measurable assessment abandonment.",
          ].map((obs, i) => (
            <div key={i} className="flex items-start gap-2.5 py-2 border-b border-white/[0.04] last:border-0">
              <ChevronRight className="w-3.5 h-3.5 text-cyan-400/50 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-white/50 leading-relaxed">{obs}</p>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
