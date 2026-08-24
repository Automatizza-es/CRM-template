import { supabase } from "@/lib/supabase";
import { PipelineOportunidades } from "@/components/PipelineOportunidades";
import { EnlaceBoton } from "@/components/ui/Boton";
import type { Oportunidad, OportunidadConLead } from "@/lib/types";

type FilaOportunidad = Oportunidad & { lead: { nombre: string } | null };

export default async function PaginaOportunidades() {
  const { data: filas } = await supabase
    .from("oportunidades")
    .select("*, lead:leads(nombre)")
    .order("created_at", { ascending: false });

  const oportunidades: OportunidadConLead[] = ((filas ?? []) as unknown as FilaOportunidad[]).map(
    (fila) => ({
      ...fila,
      nombreLead: fila.lead?.nombre ?? "Lead eliminado",
    })
  );

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-light tracking-tight text-ink">
            Oportunidades
          </h1>
          <p className="text-body">El pipeline por fases. Cambia la fase desde cada tarjeta.</p>
        </div>
        <EnlaceBoton href="/oportunidades/nueva">Nueva oportunidad</EnlaceBoton>
      </div>
      <PipelineOportunidades oportunidades={oportunidades} />
    </div>
  );
}
