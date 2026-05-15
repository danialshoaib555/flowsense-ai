"use client";

import React from "react";
import { SelfServiceSimulator } from "@/components/ui/self-service-simulator";

export function SelfServicePage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-lg font-semibold text-white mb-1">Self-Service Simulator</h2>
        <p className="text-sm text-white/40">Demonstrate how AI-assisted guidance could prevent avoidable support contact before escalation occurs.</p>
      </div>
      <SelfServiceSimulator />
    </div>
  );
}
