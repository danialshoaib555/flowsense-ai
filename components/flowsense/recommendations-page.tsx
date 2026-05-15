"use client";

import React from "react";
import { RecommendationsBoard } from "@/components/ui/recommendations-board";

export function RecommendationsPage() {
  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h2 className="text-lg font-semibold text-white mb-1">Recommendations</h2>
        <p className="text-sm text-white/40">AI-prioritized operational actions ranked by support deflection impact and implementation effort.</p>
      </div>
      <RecommendationsBoard />
    </div>
  );
}
