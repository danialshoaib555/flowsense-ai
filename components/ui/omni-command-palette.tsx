"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Search, X, CornerDownLeft, ArrowUp, ArrowDown, LayoutDashboard, Map, Brain, MessageCircle, Headphones, Lightbulb, FileText, Sparkles, Zap, ClipboardList, Bot, Network, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Page } from "@/components/ui/glassmorphism-sidebar";

interface CommandItem {
  id: string;
  label: string;
  subtitle: string;
  group: "Navigation" | "AI Actions";
  icon: React.ReactNode;
  page?: Page;
  action?: () => void;
}

interface OmniCommandPaletteProps {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onNavigate: (page: Page) => void;
  onAIAction: (label: string) => void;
}

export function OmniCommandPalette({ open, onOpenChange, onNavigate, onAIAction }: OmniCommandPaletteProps) {
  const [query, setQuery] = React.useState("");
  const [activeIdx, setActiveIdx] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const allCommands: CommandItem[] = [
    { id: "nav-overview", label: "Open Overview", subtitle: "Executive metrics and AI summary", group: "Navigation", icon: <LayoutDashboard className="w-4 h-4" />, page: "Overview" },
    { id: "nav-friction", label: "Open Friction Map", subtitle: "Learner journey friction analysis", group: "Navigation", icon: <Map className="w-4 h-4" />, page: "Friction Map" },
    { id: "nav-insights", label: "Open AI Insights", subtitle: "Simulated operational intelligence", group: "Navigation", icon: <Brain className="w-4 h-4" />, page: "AI Insights" },
    { id: "nav-selfservice", label: "Open Self-Service Simulator", subtitle: "Prevent support contact", group: "Navigation", icon: <MessageCircle className="w-4 h-4" />, page: "Self-Service Simulator" },
    { id: "nav-copilot", label: "Open CS Copilot", subtitle: "Support team assistance layer", group: "Navigation", icon: <Headphones className="w-4 h-4" />, page: "CS Copilot" },
    { id: "nav-recs", label: "Open Recommendations", subtitle: "AI-prioritized action board", group: "Navigation", icon: <Lightbulb className="w-4 h-4" />, page: "Recommendations" },
    { id: "nav-notes", label: "Open System Notes", subtitle: "Prototype scope and discovery plan", group: "Navigation", icon: <FileText className="w-4 h-4" />, page: "System Notes" },
    { id: "ai-insights", label: "Generate AI Insights", subtitle: "Analyze mock friction patterns", group: "AI Actions", icon: <Sparkles className="w-4 h-4" /> },
    { id: "ai-simulate", label: "Simulate Learner Issue", subtitle: "Create proactive workflow suggestion", group: "AI Actions", icon: <Zap className="w-4 h-4" /> },
    { id: "ai-selffix", label: "Create Self-Service Fix", subtitle: "Generate self-service intervention", group: "AI Actions", icon: <ClipboardList className="w-4 h-4" /> },
    { id: "ai-reply", label: "Draft Support Reply", subtitle: "Generate support-safe response", group: "AI Actions", icon: <Bot className="w-4 h-4" /> },
    { id: "ai-explain", label: "Explain Friction Cluster", subtitle: "Why this issue creates support dependency", group: "AI Actions", icon: <Network className="w-4 h-4" /> },
    { id: "ai-prioritize", label: "Prioritize Recommendations", subtitle: "Rank by impact and effort", group: "AI Actions", icon: <Lightbulb className="w-4 h-4" /> },
    { id: "ai-export", label: "Export System Notes", subtitle: "Download prototype documentation", group: "AI Actions", icon: <Download className="w-4 h-4" /> },
  ];

  const filtered = query.trim()
    ? allCommands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()) || c.subtitle.toLowerCase().includes(query.toLowerCase()))
    : allCommands;

  const groups = ["Navigation", "AI Actions"] as const;

  React.useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  React.useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 10);
    else setQuery("");
  }, [open]);

  const flatFiltered = filtered;

  function execute(item: CommandItem) {
    if (item.page) onNavigate(item.page);
    else onAIAction(item.label);
    onOpenChange(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") { e.preventDefault(); setActiveIdx((i) => Math.min(i + 1, flatFiltered.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActiveIdx((i) => Math.max(i - 1, 0)); }
    else if (e.key === "Enter" && flatFiltered[activeIdx]) { execute(flatFiltered[activeIdx]); }
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-label="Command palette"
          className="fixed z-[101] inset-x-4 top-[10vh] mx-auto w-full max-w-2xl rounded-2xl border border-white/10 shadow-2xl outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:zoom-in-95 data-[state=closed]:zoom-out-95 data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0"
          style={{ background: "rgba(8,10,18,0.95)", backdropFilter: "blur(24px)" }}
        >
          {/* Search */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.08]">
            <Search className="w-4 h-4 text-white/30 flex-shrink-0" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search commands, navigate pages, run AI actions…"
              className="flex-1 bg-transparent text-sm text-white placeholder:text-white/25 outline-none"
            />
            <kbd className="text-[10px] text-white/25 border border-white/10 rounded px-1.5 py-0.5">ESC</kbd>
            <Dialog.Close className="text-white/30 hover:text-white/60 transition-colors">
              <X className="w-4 h-4" />
            </Dialog.Close>
          </div>

          {/* Results */}
          <div className="max-h-[60vh] overflow-y-auto p-2">
            {groups.map((group) => {
              const items = filtered.filter((c) => c.group === group);
              if (!items.length) return null;
              const flatOffset = filtered.indexOf(items[0]);
              return (
                <div key={group} className="mb-1">
                  <p className="px-3 py-1.5 text-[10px] uppercase tracking-widest text-white/25 font-medium">{group}</p>
                  {items.map((item, i) => {
                    const idx = flatOffset + i;
                    const isActive = activeIdx === idx;
                    return (
                      <button
                        key={item.id}
                        onMouseEnter={() => setActiveIdx(idx)}
                        onClick={() => execute(item)}
                        className={cn(
                          "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors",
                          isActive ? "bg-white/[0.07]" : "hover:bg-white/[0.04]"
                        )}
                      >
                        <span className={cn("flex-shrink-0", item.group === "AI Actions" ? "text-cyan-400" : "text-white/40")}>
                          {item.icon}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-white truncate">{item.label}</p>
                          <p className="text-xs text-white/35 truncate">{item.subtitle}</p>
                        </div>
                        {item.group === "AI Actions" && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded border border-cyan-500/20 text-cyan-400/60 flex-shrink-0">AI</span>
                        )}
                        {isActive && <CornerDownLeft className="w-3.5 h-3.5 text-white/20 flex-shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              );
            })}
            {!filtered.length && (
              <div className="px-4 py-8 text-center text-sm text-white/25">No commands found for &ldquo;{query}&rdquo;</div>
            )}
          </div>

          {/* Footer */}
          <div className="px-4 py-2 border-t border-white/[0.06] flex items-center justify-between">
            <div className="flex items-center gap-4 text-[11px] text-white/25">
              <span className="flex items-center gap-1"><CornerDownLeft className="w-3 h-3" /> select</span>
              <span className="flex items-center gap-1"><ArrowUp className="w-3 h-3" /><ArrowDown className="w-3 h-3" /> navigate</span>
            </div>
            <span className="text-[10px] text-white/20">Simulated AI Action Layer</span>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
