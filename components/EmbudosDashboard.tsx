"use client";

import { useState } from "react";
import { GraficoEmbudo } from "@/components/GraficoEmbudo";
import type { EtapaEmbudo } from "@/lib/types";

type Vista = "oportunidades" | "leads";

export function EmbudosDashboard({
  etapasOportunidades,
  etapasLeads,
}: {
  etapasOportunidades: EtapaEmbudo[];
  etapasLeads: EtapaEmbudo[];
}) {
  const [vista, setVista] = useState<Vista>("oportunidades");

  return (
    <div className="rounded-xl border border-hairline bg-surface-card p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-medium text-ink">
          Embudo de {vista === "oportunidades" ? "oportunidades" : "leads"}
        </h2>
        <div className="flex items-center gap-1 rounded-full border border-hairline-strong p-1">
          <BotonToggle activo={vista === "oportunidades"} onClick={() => setVista("oportunidades")}>
            Oportunidades
          </BotonToggle>
          <BotonToggle activo={vista === "leads"} onClick={() => setVista("leads")}>
            Leads
          </BotonToggle>
        </div>
      </div>
      <div className="mt-6">
        <GraficoEmbudo etapas={vista === "oportunidades" ? etapasOportunidades : etapasLeads} />
      </div>
    </div>
  );
}

function BotonToggle({
  activo,
  onClick,
  children,
}: {
  activo: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={activo}
      className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
        activo ? "bg-primary text-on-primary" : "text-body hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}
