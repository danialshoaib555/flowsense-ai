"use client";

import React from "react";
import { CSCopilotPanel } from "@/components/ui/cs-copilot-panel";

export function CSCopilotPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-lg font-semibold text-white mb-1">CS Copilot</h2>
        <p className="text-sm text-white/40">AI-assisted support workflow layer that helps teams respond faster, more accurately, and with better escalation judgment.</p>
      </div>
      <CSCopilotPanel />
    </div>
  );
}
