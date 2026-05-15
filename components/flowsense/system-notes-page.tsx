"use client";

import React from "react";
import { motion } from "framer-motion";
import { FileText, CheckCircle, XCircle, Clock, Network, Lightbulb, Database } from "lucide-react";

function Section({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-white/[0.07] p-5" style={{ background: "rgba(255,255,255,0.02)" }}>
      <div className="flex items-center gap-2 mb-4">
        <span className="text-cyan-400">{icon}</span>
        <h3 className="text-sm font-semibold text-white">{title}</h3>
      </div>
      {children}
    </div>
  );
}

const agents = [
  { name: "Friction Detection Agent", input: "Mock journey events, support categories, issue volume", output: "Friction clusters, risk scores, bottleneck detection" },
  { name: "Self-Service Agent", input: "Learner question, journey context, known issue patterns", output: "Guided response, next step, escalation rule" },
  { name: "CS Copilot Agent", input: "Customer message, issue type, context", output: "Summary, suggested reply, internal note, escalation recommendation" },
  { name: "Recommendation Agent", input: "Friction pattern, volume, impact, effort", output: "Ranked preventative actions" },
  { name: "Quality Guardrail Agent", input: "AI response", output: "Tone check, clarity check, hallucination risk check, escalation safety check" },
];

export function SystemNotesPage() {
  return (
    <div className="space-y-5 max-w-4xl">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}
        className="rounded-xl border p-5" style={{ background: "rgba(6,182,212,0.04)", borderColor: "rgba(6,182,212,0.15)" }}>
        <div className="flex items-start gap-3">
          <FileText className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
          <div>
            <h2 className="text-base font-semibold text-white mb-2">Prototype Disclosure</h2>
            <p className="text-sm text-white/60 leading-relaxed">
              This prototype uses mock data and simulated AI outputs. It is not connected to any real LMS, CRM, support desk, certificate system, or company data. The purpose is to demonstrate a product-thinking approach to reducing support dependency through operational intelligence, self-service design, and AI-assisted workflow recommendations.
            </p>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-4 md:grid-cols-2">
        <Section title="What I Would Validate First" icon={<CheckCircle className="w-4 h-4" />}>
          <ul className="space-y-2">
            {["Top 5 support contact reasons by volume", "Which friction points are product confusion vs. process gaps", "Whether self-service content already exists but is undiscoverable", "Team capacity for workflow vs. content vs. tooling changes", "How escalation decisions are currently made by agents"].map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs text-white/55">
                <span className="w-1 h-1 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="What Data I Would Request" icon={<Database className="w-4 h-4" />}>
          <ul className="space-y-2">
            {["Support ticket categories and volume by type", "Learner journey drop-off or abandonment data", "CSAT or sentiment trends by issue type", "Current self-service usage and failure rates", "Escalation rate and average resolution time per intent"].map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs text-white/55">
                <span className="w-1 h-1 rounded-full bg-violet-400 mt-1.5 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="What I Would Not Build Yet" icon={<XCircle className="w-4 h-4" />}>
          <ul className="space-y-2">
            {["Full LMS integration without validated data access", "Production AI models before deflection metrics are defined", "Elaborate dashboards before basic friction mapping is done", "Automation rules before testing with a real support sample", "Features without confirming the problem is structural vs. educational"].map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs text-white/55">
                <span className="w-1 h-1 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="First 2-Week Discovery Plan" icon={<Clock className="w-4 h-4" />}>
          <div className="space-y-3">
            <div>
              <p className="text-xs font-semibold text-white/50 mb-1.5">Week 1</p>
              <ul className="space-y-1.5">
                {["Map top support contact reasons", "Shadow support conversations", "Review learner journey", "Identify repeatable friction categories", "Separate product confusion from true support needs"].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-white/45">
                    <span className="w-1 h-1 rounded-full bg-cyan-400/60 mt-1.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold text-white/50 mb-1.5">Week 2</p>
              <ul className="space-y-1.5">
                {["Prototype top two self-service interventions", "Define deflection metrics", "Test with customer service team", "Build lightweight feedback loop", "Decide whether workflow, content, tool, or process change gives the most leverage"].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-white/45">
                    <span className="w-1 h-1 rounded-full bg-violet-400/60 mt-1.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      </div>

      {/* Agent architecture */}
      <Section title="Conceptual Agentic AI Architecture" icon={<Network className="w-4 h-4" />}>
        <p className="text-xs text-white/40 mb-4 leading-relaxed">
          MVP uses mock outputs, but the architecture is designed to support real integrations later. Each agent handles a discrete operational function with defined inputs and outputs.
        </p>
        <div className="space-y-3">
          {agents.map((agent) => (
            <div key={agent.name} className="rounded-lg p-3 border border-white/[0.06]" style={{ background: "rgba(255,255,255,0.02)" }}>
              <p className="text-xs font-semibold text-cyan-400/80 mb-1">{agent.name}</p>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-[10px] text-white/25 uppercase tracking-wide mb-0.5">Input</p>
                  <p className="text-[11px] text-white/45">{agent.input}</p>
                </div>
                <div>
                  <p className="text-[10px] text-white/25 uppercase tracking-wide mb-0.5">Output</p>
                  <p className="text-[11px] text-white/45">{agent.output}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
