import { EmbudosDashboard } from "@/components/EmbudosDashboard";
import type { EtapaEmbudo } from "@/lib/types";

type Props = {
  totalLeads: number;
  valorPipeline: number;
  etapasOportunidades: EtapaEmbudo[];
  etapasLeads: EtapaEmbudo[];
};

const formateadorEuros = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

export function Dashboard({ totalLeads, valorPipeline, etapasOportunidades, etapasLeads }: Props) {
  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <TarjetaMetrica etiqueta="Leads totales" valor={String(totalLeads)} />
        <TarjetaMetrica etiqueta="Valor del pipeline" valor={formateadorEuros.format(valorPipeline)} />
      </div>

      <EmbudosDashboard etapasOportunidades={etapasOportunidades} etapasLeads={etapasLeads} />
    </div>
  );
}

function TarjetaMetrica({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  return (
    <div className="rounded-xl border border-hairline bg-surface-card p-6">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{etiqueta}</p>
      <p className="mt-2 font-[family-name:var(--font-display)] text-4xl font-light text-ink">{valor}</p>
    </div>
  );
}
