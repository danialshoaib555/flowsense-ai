"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Headphones, Send, AlertTriangle, FileText, MessageSquare, TrendingUp, ShieldCheck, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface CopilotOutput {
  summary: string;
  intent: string;
  sentiment: string;
  sentimentRisk: "low" | "medium" | "high";
  suggestedReply: string;
  internalNote: string;
  escalation: string;
  toneCheck: string;
}

const mockOutputs: Record<string, CopilotOutput> = {
  default: {
    summary: "Learner completed course but cannot locate certificate and has a time-sensitive need.",
    intent: "Certificate Retrieval",
    sentiment: "Urgent / Anxious",
    sentimentRisk: "high",
    suggestedReply: "Thanks for reaching out — I understand this is time-sensitive. The fastest first step is to check the email used during registration and search for certificate delivery messages. If it is still not visible, we would verify the account details and help route this for certificate recovery.",
    internalNote: "Likely certificate delivery/access issue. Verify email and completion status before escalation.",
    escalation: "Escalate if certificate record cannot be confirmed or email mismatch is detected.",
    toneCheck: "Clear, calm, supportive, and escalation-safe.",
  },
  renewal: {
    summary: "Learner is unsure whether their certification has expired and needs guidance on renewal options.",
    intent: "Renewal Clarification",
    sentiment: "Uncertain / Concerned",
    sentimentRisk: "medium",
    suggestedReply: "Great question — let me help clarify. You can check your current expiry date in your account dashboard under certifications. If you are within the renewal window, you can renew directly from that page. I can also walk you through the renewal steps if that would be helpful.",
    internalNote: "Renewal confusion. Verify expiry date in system before responding further.",
    escalation: "Escalate only if the certification record cannot be located or the expiry date is outside the standard renewal window.",
    toneCheck: "Helpful, informative, low escalation risk.",
  },
  scheduling: {
    summary: "Learner missed their scheduled class and wants to reschedule without losing their registration.",
    intent: "Reschedule",
    sentiment: "Apologetic / Anxious",
    sentimentRisk: "medium",
    suggestedReply: "No problem — we can get this sorted. Please log in to your account and visit the scheduling section to view available upcoming sessions. If your registration allows a free reschedule, you can select a new date directly. Let me know if you need any help with that.",
    internalNote: "Missed class reschedule. Check if the learner is within the rescheduling window.",
    escalation: "Escalate only if the learner is outside the rescheduling window or requires a policy exception.",
    toneCheck: "Calm, reassuring, action-oriented.",
  },
};

const presets = [
  "I completed my course but I never received my certificate and I need it today for work.",
  "I'm not sure if my certification has expired — do I need to renew or retake?",
  "I missed my class and I really need to reschedule.",
];

function sentimentColor(risk: string) {
  if (risk === "high") return "text-red-400 bg-red-500/10 border-red-500/20";
  if (risk === "medium") return "text-amber-400 bg-amber-500/10 border-amber-500/20";
  return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
}

export function CSCopilotPanel() {
  const [message, setMessage] = useState(presets[0]);
  const [output, setOutput] = useState<CopilotOutput | null>(null);
  const [loading, setLoading] = useState(false);

  function analyze() {
    setLoading(true);
    setOutput(null);
    setTimeout(() => {
      setLoading(false);
      const lower = message.toLowerCase();
      if (lower.includes("renew") || lower.includes("expir")) setOutput(mockOutputs.renewal);
      else if (lower.includes("miss") || lower.includes("reschedule")) setOutput(mockOutputs.scheduling);
      else setOutput(mockOutputs.default);
    }, 700);
  }

  return (
    <div className="space-y-5">
      {/* Presets */}
      <div>
        <p className="text-xs text-white/35 mb-2 uppercase tracking-widest font-medium">Example Messages</p>
        <div className="flex flex-col gap-2">
          {presets.map((p) => (
            <button key={p} onClick={() => setMessage(p)}
              className={cn("text-left text-xs px-3 py-2 rounded-lg border transition-all", message === p ? "border-cyan-500/30 bg-cyan-500/5 text-white/70" : "border-white/[0.07] text-white/40 hover:text-white/60 hover:bg-white/[0.03]")}>
              &ldquo;{p}&rdquo;
            </button>
          ))}
        </div>
      </div>

      {/* Textarea */}
      <div className="space-y-2">
        <p className="text-xs text-white/35 uppercase tracking-widest font-medium">Customer Message</p>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/25 outline-none focus:border-cyan-500/40 resize-none"
          placeholder="Paste customer message here..."
        />
        <button onClick={analyze} disabled={!message.trim() || loading}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-black disabled:opacity-40 transition-opacity"
          style={{ background: "linear-gradient(135deg, #06b6d4, #8b5cf6)" }}>
          <Headphones className="w-3.5 h-3.5" />
          {loading ? "Analyzing..." : "Run CS Copilot"}
        </button>
      </div>

      {loading && (
        <div className="flex items-center gap-2 text-sm text-white/40">
          <div className="w-4 h-4 rounded-full border-2 border-cyan-500/30 border-t-cyan-500 animate-spin" />
          Simulated AI processing support context...
        </div>
      )}

      <AnimatePresence>
        {output && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
            className="space-y-3">
            {/* Summary + Intent + Sentiment row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="md:col-span-1 rounded-xl border border-white/[0.07] p-4" style={{ background: "rgba(255,255,255,0.02)" }}>
                <p className="text-[10px] text-white/35 uppercase tracking-wider mb-1.5">Summary</p>
                <p className="text-xs text-white/65 leading-relaxed">{output.summary}</p>
              </div>
              <div className="rounded-xl border border-white/[0.07] p-4" style={{ background: "rgba(6,182,212,0.04)" }}>
                <p className="text-[10px] text-white/35 uppercase tracking-wider mb-1.5">Detected Intent</p>
                <p className="text-sm font-semibold text-cyan-400">{output.intent}</p>
              </div>
              <div className="rounded-xl border border-white/[0.07] p-4" style={{ background: "rgba(255,255,255,0.02)" }}>
                <p className="text-[10px] text-white/35 uppercase tracking-wider mb-1.5">Sentiment</p>
                <span className={cn("text-xs font-medium px-2 py-1 rounded-full border", sentimentColor(output.sentimentRisk))}>
                  {output.sentiment}
                </span>
              </div>
            </div>

            {/* Suggested reply */}
            <div className="rounded-xl border p-4" style={{ background: "rgba(139,92,246,0.05)", borderColor: "rgba(139,92,246,0.15)" }}>
              <div className="flex items-center gap-2 mb-2"><MessageSquare className="w-4 h-4 text-violet-400" /><p className="text-[10px] text-white/35 uppercase tracking-wider font-medium">Suggested Reply</p></div>
              <p className="text-sm text-white/70 leading-relaxed italic">&ldquo;{output.suggestedReply}&rdquo;</p>
            </div>

            {/* Internal note + escalation + tone */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="rounded-xl border border-white/[0.07] p-4" style={{ background: "rgba(255,255,255,0.02)" }}>
                <div className="flex items-center gap-1.5 mb-2"><FileText className="w-3.5 h-3.5 text-white/30" /><p className="text-[10px] text-white/35 uppercase tracking-wider">Internal Note</p></div>
                <p className="text-xs text-white/55 leading-relaxed">{output.internalNote}</p>
              </div>
              <div className="rounded-xl border border-amber-500/15 p-4" style={{ background: "rgba(251,191,36,0.04)" }}>
                <div className="flex items-center gap-1.5 mb-2"><AlertTriangle className="w-3.5 h-3.5 text-amber-400" /><p className="text-[10px] text-white/35 uppercase tracking-wider">Escalation</p></div>
                <p className="text-xs text-white/55 leading-relaxed">{output.escalation}</p>
              </div>
              <div className="rounded-xl border border-emerald-500/15 p-4" style={{ background: "rgba(74,222,128,0.04)" }}>
                <div className="flex items-center gap-1.5 mb-2"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /><p className="text-[10px] text-white/35 uppercase tracking-wider">Tone Check</p></div>
                <p className="text-xs text-emerald-400/80 leading-relaxed">{output.toneCheck}</p>
              </div>
            </div>

            <p className="text-[10px] text-white/20 text-right">Simulated AI Output · Mock Data · No real AI API</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
