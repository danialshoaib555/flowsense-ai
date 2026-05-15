"use client";

import React from "react";
import { AIInsightsPanel } from "@/components/ui/ai-insights-panel";

export function AIInsightsPage() {
  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h2 className="text-lg font-semibold text-white mb-1">AI Operational Insights</h2>
        <p className="text-sm text-white/40">Simulated AI analysis identifying friction patterns and preventative workflow opportunities.</p>
      </div>
      <AIInsightsPanel />
    </div>
  );
}
