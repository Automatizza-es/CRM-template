import { supabase } from "@/lib/supabase";
import { ETIQUETA_FASE, FASES_PIPELINE, type EtapaEmbudo, type FaseOportunidad } from "@/lib/types";

export type Metricas = {
  totalLeads: number;
  valorPipeline: number;
  etapasOportunidades: EtapaEmbudo[];
  etapasLeads: EtapaEmbudo[];
};

export async function obtenerMetricas(): Promise<Metricas> {
  const [{ data: leads }, { data: oportunidades }] = await Promise.all([
    supabase.from("leads").select("estado"),
    supabase.from("oportunidades").select("fase, valor"),
  ]);

  const totalLeads = leads?.length ?? 0;

  let valorPipeline = 0;
  for (const oportunidad of oportunidades ?? []) {
    if (oportunidad.fase !== "ganada" && oportunidad.fase !== "perdida") {
      valorPipeline += Number(oportunidad.valor);
    }
  }

  // Embudo de oportunidades: cuántas han llegado (al menos) a cada fase del pipeline.
  // Las "perdidas" salen del embudo, no cuentan como progreso.
  const indiceFase: Record<FaseOportunidad, number> = FASES_PIPELINE.reduce(
    (acumulado, fase, indice) => ({ ...acumulado, [fase]: indice }),
    {} as Record<FaseOportunidad, number>
  );

  const etapasOportunidades: EtapaEmbudo[] = FASES_PIPELINE.map((fase, indice) => ({
    etiqueta: ETIQUETA_FASE[fase],
    valor: (oportunidades ?? []).filter(
      (o) => o.fase !== "perdida" && indiceFase[o.fase as FaseOportunidad] >= indice
    ).length,
  }));

  // Embudo de leads: totales → en proceso (no descartados) → cualificados.
  const noDescartados = (leads ?? []).filter((l) => l.estado !== "descartado").length;
  const cualificados = (leads ?? []).filter((l) => l.estado === "cualificado").length;

  const etapasLeads: EtapaEmbudo[] = [
    { etiqueta: "Leads totales", valor: totalLeads },
    { etiqueta: "En proceso", valor: noDescartados },
    { etiqueta: "Cualificados", valor: cualificados },
  ];

  return { totalLeads, valorPipeline, etapasOportunidades, etapasLeads };
}
