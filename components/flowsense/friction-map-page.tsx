"use client";

import React from "react";
import { FrictionMap } from "@/components/ui/friction-map";
import { FrictionDataTable } from "@/components/ui/friction-data-table";

export function FrictionMapPage() {
  return (
    <div className="space-y-8 max-w-5xl">
      <div>
        <h2 className="text-lg font-semibold text-white mb-1">Learner Journey Friction Map</h2>
        <p className="text-sm text-white/40">Identifying where learners may get stuck in a generic training and certification workflow.</p>
      </div>
      <FrictionMap />
      <div>
        <h2 className="text-sm font-semibold text-white mb-1">Friction Intelligence Records</h2>
        <p className="text-xs text-white/35 mb-4">Filterable table of mock support friction data with intent classification and deflection scoring.</p>
        <FrictionDataTable />
      </div>
    </div>
  );
}
