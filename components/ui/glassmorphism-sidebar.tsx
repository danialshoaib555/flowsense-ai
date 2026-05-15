"use client";

import React from "react";
import { LayoutDashboard, Map, Brain, MessageCircle, Headphones, Lightbulb, FileText, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

export type Page = "Overview" | "Friction Map" | "AI Insights" | "Self-Service Simulator" | "CS Copilot" | "Recommendations" | "System Notes";

const navItems: { page: Page; icon: React.ReactNode; label: string }[] = [
  { page: "Overview", icon: <LayoutDashboard className="w-4 h-4" />, label: "Overview" },
  { page: "Friction Map", icon: <Map className="w-4 h-4" />, label: "Friction Map" },
  { page: "AI Insights", icon: <Brain className="w-4 h-4" />, label: "AI Insights" },
  { page: "Self-Service Simulator", icon: <MessageCircle className="w-4 h-4" />, label: "Self-Service Simulator" },
  { page: "CS Copilot", icon: <Headphones className="w-4 h-4" />, label: "CS Copilot" },
  { page: "Recommendations", icon: <Lightbulb className="w-4 h-4" />, label: "Recommendations" },
  { page: "System Notes", icon: <FileText className="w-4 h-4" />, label: "System Notes" },
];

interface SidebarProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
}

export function Sidebar({ activePage, setActivePage }: SidebarProps) {
  return (
    <aside className="w-60 flex-shrink-0 flex flex-col z-10 relative border-r border-white/[0.06]"
      style={{ background: "rgba(8,10,18,0.85)", backdropFilter: "blur(20px)" }}>
      {/* Glow shapes */}
      <div className="pointer-events-none absolute top-0 left-0 w-48 h-48 rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, rgba(6,182,212,0.4) 0%, transparent 70%)", filter: "blur(40px)" }} />
      <div className="pointer-events-none absolute bottom-0 right-0 w-40 h-40 rounded-full opacity-15"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.4) 0%, transparent 70%)", filter: "blur(40px)" }} />

      {/* Brand */}
      <div className="h-16 flex items-center px-5 border-b border-white/[0.06]">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #06b6d4, #8b5cf6)" }}>
            <Activity className="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="text-sm font-semibold text-white tracking-tight">FlowSense</span>
            <span className="text-sm font-semibold tracking-tight" style={{ color: "#06b6d4" }}> AI</span>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-grow p-3 space-y-0.5 overflow-y-auto">
        <p className="px-3 pt-2 pb-1.5 text-[10px] uppercase tracking-widest text-white/25 font-medium">Navigation</p>
        {navItems.map((item) => {
          const isActive = activePage === item.page;
          return (
            <button
              key={item.page}
              onClick={() => setActivePage(item.page)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-150 text-left",
                isActive
                  ? "bg-white/[0.08] text-white"
                  : "text-white/45 hover:text-white/80 hover:bg-white/[0.04]"
              )}
            >
              <span className={cn("flex-shrink-0 transition-colors", isActive ? "text-cyan-400" : "text-white/30")}>
                {item.icon}
              </span>
              <span className="font-medium truncate">{item.label}</span>
              {isActive && (
                <span className="ml-auto w-1 h-4 rounded-full flex-shrink-0" style={{ background: "linear-gradient(180deg, #06b6d4, #8b5cf6)" }} />
              )}
            </button>
          );
        })}
      </nav>

      {/* User footer */}
      <div className="p-4 border-t border-white/[0.06]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-black flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #06b6d4, #8b5cf6)" }}>
            DS
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-white truncate">Danial S.</p>
            <p className="text-[11px] text-white/35 truncate">Product Prototype</p>
          </div>
        </div>
        <div className="mt-3 px-2 py-1.5 rounded-md text-[10px] text-center font-medium tracking-wide"
          style={{ background: "rgba(6,182,212,0.08)", color: "rgba(6,182,212,0.7)", border: "1px solid rgba(6,182,212,0.15)" }}>
          Mock Data · Concept Prototype
        </div>
      </div>
    </aside>
  );
}
