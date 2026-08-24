import Link from "next/link";
import { EtiquetaPill } from "@/components/ui/Etiqueta";
import { ETIQUETA_ESTADO, type LeadConEtiquetas } from "@/lib/types";

export function ListaLeads({ leads }: { leads: LeadConEtiquetas[] }) {
  if (leads.length === 0) {
    return (
      <p className="rounded-xl border border-hairline bg-surface-card p-6 text-body">
        No hay leads que coincidan con la búsqueda.
      </p>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-hairline bg-surface-card">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-hairline text-xs font-semibold uppercase tracking-wide text-muted">
            <th className="px-6 py-3">Nombre</th>
            <th className="px-6 py-3">Empresa</th>
            <th className="px-6 py-3">Estado</th>
            <th className="px-6 py-3">Etiquetas</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id} className="border-b border-hairline-soft last:border-b-0 hover:bg-canvas-soft">
              <td className="px-6 py-4">
                <Link href={`/leads/${lead.id}`} className="font-medium text-ink hover:underline">
                  {lead.nombre}
                </Link>
                {lead.email && <p className="text-sm text-muted">{lead.email}</p>}
              </td>
              <td className="px-6 py-4 text-body">{lead.empresa || "—"}</td>
              <td className="px-6 py-4">
                <span className="inline-flex items-center rounded-full bg-surface-strong px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-ink">
                  {ETIQUETA_ESTADO[lead.estado]}
                </span>
              </td>
              <td className="px-6 py-4">
                <div className="flex flex-wrap gap-1.5">
                  {lead.etiquetas.map((etiqueta) => (
                    <EtiquetaPill key={etiqueta.id} texto={etiqueta.nombre} color={etiqueta.color} />
                  ))}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
