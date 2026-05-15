"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Send, Sparkles, AlertTriangle, CheckCircle, TrendingUp, Zap } from "lucide-react";
import { supportIntents, presetIssues } from "@/data/mock-support-intents";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function SelfServiceSimulator() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<(typeof supportIntents)[string] | null>(null);
  const [loading, setLoading] = useState(false);

  function simulate(issue: string) {
    const match = supportIntents[issue] ?? Object.values(supportIntents).find((v) =>
      issue.toLowerCase().includes(v.intent.toLowerCase().split(" ")[0].toLowerCase())
    ) ?? supportIntents["I can't find my certificate."];
    setLoading(true);
    setResult(null);
    setTimeout(() => { setLoading(false); setResult(match); }, 600);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (input.trim()) simulate(input.trim());
  }

  return (
    <div className="space-y-5">
      {/* Preset buttons */}
      <div>
        <p className="text-xs text-white/35 mb-2 uppercase tracking-widest font-medium">Quick Examples</p>
        <div className="flex flex-wrap gap-2">
          {presetIssues.map((issue) => (
            <button
              key={issue}
              onClick={() => { setInput(issue); simulate(issue); }}
              className="px-3 py-1.5 rounded-full text-xs border border-white/10 text-white/50 hover:text-white hover:border-cyan-500/40 hover:bg-cyan-500/5 transition-all"
            >
              {issue}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="relative flex-1">
          <MessageCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
          <Input
            className="pl-9 pr-4"
            placeholder="Describe a learner issue..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>
        <button
          type="submit"
          disabled={!input.trim() || loading}
          className="px-4 py-2 rounded-lg text-sm font-medium text-black disabled:opacity-40 flex items-center gap-1.5 transition-opacity"
          style={{ background: "linear-gradient(135deg, #06b6d4, #8b5cf6)" }}
        >
          <Send className="w-3.5 h-3.5" />
          {loading ? "Analyzing..." : "Simulate"}
        </button>
      </form>

      {/* Loading */}
      {loading && (
        <div className="flex items-center gap-2 text-sm text-white/40">
          <div className="w-4 h-4 rounded-full border-2 border-cyan-500/30 border-t-cyan-500 animate-spin" />
          Simulated AI analyzing intent...
        </div>
      )}

      {/* Result */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-3"
          >
            {/* Intent + Confidence */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/[0.07] p-4" style={{ background: "rgba(6,182,212,0.04)" }}>
                <p className="text-[10px] text-white/35 uppercase tracking-wider mb-1">Detected Intent</p>
                <p className="font-semibold text-cyan-400 text-sm">{result.intent}</p>
              </div>
              <div className="rounded-xl border border-white/[0.07] p-4" style={{ background: "rgba(139,92,246,0.04)" }}>
                <p className="text-[10px] text-white/35 uppercase tracking-wider mb-1">Confidence Score</p>
                <div className="flex items-center gap-2">
                  <p className="font-bold text-violet-400 text-lg">{result.confidence}%</p>
                  <div className="flex-1 h-1 rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-violet-500/60" style={{ width: `${result.confidence}%` }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Self-service answer */}
            <OutputCard icon={<Sparkles className="w-4 h-4 text-cyan-400" />} label="Self-Service Answer" color="cyan">
              {result.selfServiceAnswer}
            </OutputCard>

            <OutputCard icon={<TrendingUp className="w-4 h-4 text-emerald-400" />} label="Recommended Next Step" color="emerald">
              {result.nextStep}
            </OutputCard>

            <OutputCard icon={<AlertTriangle className="w-4 h-4 text-amber-400" />} label="Escalation Condition" color="amber">
              {result.escalationCondition}
            </OutputCard>

            <OutputCard icon={<Zap className="w-4 h-4 text-violet-400" />} label="Preventative Product Improvement" color="violet">
              {result.preventativeImprovement}
            </OutputCard>

            <p className="text-[10px] text-white/20 text-right">Simulated AI Output · Mock Data · No real AI API</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function OutputCard({ icon, label, color, children }: { icon: React.ReactNode; label: string; color: string; children: React.ReactNode }) {
  const colorMap: Record<string, string> = {
    cyan: "rgba(6,182,212,0.06)",
    emerald: "rgba(74,222,128,0.06)",
    amber: "rgba(251,191,36,0.06)",
    violet: "rgba(139,92,246,0.06)",
  };
  const borderMap: Record<string, string> = {
    cyan: "rgba(6,182,212,0.12)",
    emerald: "rgba(74,222,128,0.12)",
    amber: "rgba(251,191,36,0.12)",
    violet: "rgba(139,92,246,0.12)",
  };
  return (
    <div className="rounded-xl p-4" style={{ background: colorMap[color], border: `1px solid ${borderMap[color]}` }}>
      <div className="flex items-center gap-2 mb-2">
        {icon}
        <p className="text-[10px] font-medium text-white/40 uppercase tracking-wider">{label}</p>
      </div>
      <p className="text-sm text-white/65 leading-relaxed">{children}</p>
    </div>
  );
}
