import { Dashboard } from "@/components/Dashboard";
import { obtenerMetricas } from "@/lib/metricas";

export default async function PaginaInicio() {
  const { totalLeads, valorPipeline, etapasOportunidades, etapasLeads } = await obtenerMetricas();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-[family-name:var(--font-display)] text-4xl font-light tracking-tight text-ink">
          Dashboard
        </h1>
        <p className="text-body">Los números clave de tu CRM, de un vistazo.</p>
      </div>
      <Dashboard
        totalLeads={totalLeads}
        valorPipeline={valorPipeline}
        etapasOportunidades={etapasOportunidades}
        etapasLeads={etapasLeads}
      />
    </div>
  );
}
