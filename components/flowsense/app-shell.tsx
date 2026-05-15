"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Sidebar, type Page } from "@/components/ui/glassmorphism-sidebar";
import { OmniCommandPalette } from "@/components/ui/omni-command-palette";
import { OverviewPage } from "@/components/flowsense/overview-page";
import { FrictionMapPage } from "@/components/flowsense/friction-map-page";
import { AIInsightsPage } from "@/components/flowsense/ai-insights-page";
import { SelfServicePage } from "@/components/flowsense/self-service-page";
import { CSCopilotPage } from "@/components/flowsense/cs-copilot-page";
import { RecommendationsPage } from "@/components/flowsense/recommendations-page";
import { SystemNotesPage } from "@/components/flowsense/system-notes-page";
import { Command, Bell, Search, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const pageTitles: Record<Page, string> = {
  "Overview": "Operational Overview",
  "Friction Map": "Friction Map",
  "AI Insights": "AI Insights",
  "Self-Service Simulator": "Self-Service Simulator",
  "CS Copilot": "CS Copilot",
  "Recommendations": "Recommendations",
  "System Notes": "System Notes",
};

const pageDescriptions: Record<Page, string> = {
  "Overview": "Executive snapshot of training friction and support deflection opportunities.",
  "Friction Map": "Where learners may get stuck in a generic training and certification journey.",
  "AI Insights": "Simulated AI analysis of operational friction patterns.",
  "Self-Service Simulator": "How AI-assisted guidance prevents avoidable support contact.",
  "CS Copilot": "AI-assisted support workflow intelligence for customer service teams.",
  "Recommendations": "AI-prioritized operational actions to reduce support dependency.",
  "System Notes": "Prototype scope, discovery plan, and agentic architecture.",
};

export function AppShell() {
  const [activePage, setActivePage] = useState<Page>("Overview");
  const [cmdOpen, setCmdOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  function handleAIAction(label: string) {
    setNotification(`Simulated AI Action: "${label}" · Mock output generated`);
    setTimeout(() => setNotification(null), 3500);
  }

  function renderPage() {
    switch (activePage) {
      case "Overview": return <OverviewPage />;
      case "Friction Map": return <FrictionMapPage />;
      case "AI Insights": return <AIInsightsPage />;
      case "Self-Service Simulator": return <SelfServicePage />;
      case "CS Copilot": return <CSCopilotPage />;
      case "Recommendations": return <RecommendationsPage />;
      case "System Notes": return <SystemNotesPage />;
    }
  }

  return (
    <div className="flex h-screen w-full overflow-hidden" style={{ background: "#080a12" }}>
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-20 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar — desktop always visible, mobile overlay */}
      <div className={`fixed lg:relative z-30 lg:z-auto h-full transition-transform duration-200 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <Sidebar activePage={activePage} setActivePage={(p) => { setActivePage(p); setSidebarOpen(false); }} />
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="h-14 flex items-center justify-between px-4 lg:px-6 border-b border-white/[0.06] flex-shrink-0"
          style={{ background: "rgba(8,10,18,0.9)", backdropFilter: "blur(12px)" }}>
          <div className="flex items-center gap-3">
            <button className="lg:hidden text-white/40 hover:text-white/70" onClick={() => setSidebarOpen(true)}>
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-sm font-semibold text-white">{pageTitles[activePage]}</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCmdOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/[0.08] text-white/35 hover:text-white/60 hover:bg-white/[0.03] transition-colors text-xs"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:block">Search commands</span>
              <kbd className="hidden sm:flex items-center gap-0.5 text-[10px]">
                <Command className="w-2.5 h-2.5" />K
              </kbd>
            </button>
            <div className="w-7 h-7 rounded-lg border border-white/[0.08] flex items-center justify-center text-white/30 hover:text-white/60 cursor-pointer transition-colors">
              <Bell className="w-3.5 h-3.5" />
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <div className="mb-4">
            <p className="text-xs text-white/30">{pageDescriptions[activePage]}</p>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Command palette */}
      <OmniCommandPalette
        open={cmdOpen}
        onOpenChange={setCmdOpen}
        onNavigate={setActivePage}
        onAIAction={handleAIAction}
      />

      {/* AI action toast */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 16, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 8, x: "-50%" }}
            className="fixed bottom-6 left-1/2 z-50 px-4 py-2.5 rounded-xl border text-xs text-white/80 shadow-xl"
            style={{ background: "rgba(8,10,18,0.95)", borderColor: "rgba(6,182,212,0.3)", backdropFilter: "blur(16px)" }}
          >
            {notification}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
