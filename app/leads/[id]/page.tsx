import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { FichaLead } from "@/components/FichaLead";
import type { Etiqueta } from "@/lib/types";

export default async function PaginaFichaLead({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [{ data: lead }, { data: filasEtiquetas }, { data: etiquetasDisponibles }, { data: notas }, { data: oportunidades }] =
    await Promise.all([
      supabase.from("leads").select("*").eq("id", id).single(),
      supabase.from("lead_etiquetas").select("etiqueta:etiquetas(id, nombre, color)").eq("lead_id", id),
      supabase.from("etiquetas").select("*").order("nombre"),
      supabase.from("notas").select("*").eq("lead_id", id).order("created_at", { ascending: false }),
      supabase.from("oportunidades").select("*").eq("lead_id", id).order("created_at", { ascending: false }),
    ]);

  if (!lead) {
    notFound();
  }

  const etiquetasLead = (filasEtiquetas ?? [])
    .map((fila) => fila.etiqueta as unknown as Etiqueta | null)
    .filter((e): e is Etiqueta => e !== null);

  return (
    <FichaLead
      lead={lead}
      etiquetasLead={etiquetasLead}
      etiquetasDisponibles={etiquetasDisponibles ?? []}
      notas={notas ?? []}
      oportunidades={oportunidades ?? []}
    />
  );
}
