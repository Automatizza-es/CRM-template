import { supabase } from "@/lib/supabase";
import { ListaLeads } from "@/components/ListaLeads";
import { FiltrosLeads } from "@/components/FiltrosLeads";
import { EnlaceBoton } from "@/components/ui/Boton";
import type { EstadoLead, Etiqueta, Lead, LeadConEtiquetas } from "@/lib/types";

type ParametrosBusqueda = {
  q?: string;
  estado?: string;
  etiqueta?: string;
};

type FilaLead = Lead & {
  lead_etiquetas: { etiqueta: Etiqueta | null }[];
};

export default async function PaginaLeads({
  searchParams,
}: {
  searchParams: Promise<ParametrosBusqueda>;
}) {
  const { q, estado, etiqueta } = await searchParams;

  let consulta = supabase
    .from("leads")
    .select("*, lead_etiquetas(etiqueta:etiquetas(id, nombre, color))")
    .order("created_at", { ascending: false });

  if (q) {
    consulta = consulta.or(`nombre.ilike.%${q}%,email.ilike.%${q}%`);
  }
  if (estado) {
    consulta = consulta.eq("estado", estado as EstadoLead);
  }

  const [{ data: filas }, { data: etiquetas }] = await Promise.all([
    consulta,
    supabase.from("etiquetas").select("*").order("nombre"),
  ]);

  let leads: LeadConEtiquetas[] = ((filas ?? []) as FilaLead[]).map((fila) => ({
    ...fila,
    etiquetas: fila.lead_etiquetas.map((le) => le.etiqueta).filter((e): e is Etiqueta => e !== null),
  }));

  if (etiqueta) {
    leads = leads.filter((lead) => lead.etiquetas.some((e) => e.id === etiqueta));
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-light tracking-tight text-ink">
            Leads
          </h1>
          <p className="text-body">Busca, filtra y abre la ficha de cada lead.</p>
        </div>
        <EnlaceBoton href="/leads/nuevo">Nuevo lead</EnlaceBoton>
      </div>
      <FiltrosLeads etiquetas={etiquetas ?? []} valoresIniciales={{ q, estado, etiqueta }} />
      <ListaLeads leads={leads} />
    </div>
  );
}
