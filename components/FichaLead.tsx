import Link from "next/link";
import { actualizarLead, anadirEtiquetaALead, anadirNota, quitarEtiquetaDeLead } from "@/app/leads/actions";
import { FormularioLead } from "@/components/FormularioLead";
import { FormularioNota } from "@/components/FormularioNota";
import { EtiquetaPill } from "@/components/ui/Etiqueta";
import { Boton } from "@/components/ui/Boton";
import { CLASE_INPUT } from "@/components/ui/campos";
import { ETIQUETA_FASE, type Etiqueta, type Lead, type Nota, type Oportunidad } from "@/lib/types";

const formateadorFecha = new Intl.DateTimeFormat("es-ES", { dateStyle: "medium", timeStyle: "short" });
const formateadorEuros = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" });

export function FichaLead({
  lead,
  etiquetasLead,
  etiquetasDisponibles,
  notas,
  oportunidades,
}: {
  lead: Lead;
  etiquetasLead: Etiqueta[];
  etiquetasDisponibles: Etiqueta[];
  notas: Nota[];
  oportunidades: Oportunidad[];
}) {
  const accionActualizar = actualizarLead.bind(null, lead.id);
  const accionAnadirEtiqueta = anadirEtiquetaALead.bind(null, lead.id);
  const accionAnadirNota = anadirNota.bind(null, lead.id);

  const idsEtiquetasLead = new Set(etiquetasLead.map((e) => e.id));
  const etiquetasParaAnadir = etiquetasDisponibles.filter((e) => !idsEtiquetasLead.has(e.id));

  return (
    <div className="space-y-8">
      <div>
        <Link href="/leads" className="text-sm text-body hover:underline">
          ← Volver a leads
        </Link>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-light tracking-tight text-ink">
          {lead.nombre}
        </h1>
      </div>

      <section className="rounded-xl border border-hairline bg-surface-card p-6">
        <h2 className="text-lg font-medium text-ink">Datos del lead</h2>
        <div className="mt-4">
          <FormularioLead accion={accionActualizar} lead={lead} textoBoton="Guardar cambios" />
        </div>
      </section>

      <section className="rounded-xl border border-hairline bg-surface-card p-6">
        <h2 className="text-lg font-medium text-ink">Etiquetas</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {etiquetasLead.map((etiqueta) => (
            <div
              key={etiqueta.id}
              className="flex items-center gap-2 rounded-full border border-hairline bg-canvas-soft py-1.5 pl-1.5 pr-3"
            >
              <EtiquetaPill texto={etiqueta.nombre} color={etiqueta.color} />
              <form action={quitarEtiquetaDeLead.bind(null, lead.id, etiqueta.id)}>
                <button
                  type="submit"
                  aria-label={`Quitar etiqueta ${etiqueta.nombre}`}
                  className="text-muted transition-colors hover:text-error"
                >
                  ×
                </button>
              </form>
            </div>
          ))}
          {etiquetasLead.length === 0 && <p className="text-sm text-body">Este lead no tiene etiquetas todavía.</p>}
        </div>
        {etiquetasParaAnadir.length > 0 && (
          <form action={accionAnadirEtiqueta} className="mt-4 flex items-end gap-3">
            <select name="etiquetaId" defaultValue="" className={`${CLASE_INPUT} w-56`}>
              <option value="" disabled>
                Elige una etiqueta
              </option>
              {etiquetasParaAnadir.map((etiqueta) => (
                <option key={etiqueta.id} value={etiqueta.id}>
                  {etiqueta.nombre}
                </option>
              ))}
            </select>
            <Boton type="submit" variante="contorno">
              Añadir etiqueta
            </Boton>
          </form>
        )}
      </section>

      <section className="rounded-xl border border-hairline bg-surface-card p-6">
        <h2 className="text-lg font-medium text-ink">Oportunidades</h2>
        <ul className="mt-4 divide-y divide-hairline-soft">
          {oportunidades.map((oportunidad) => (
            <li key={oportunidad.id} className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium text-ink">{oportunidad.titulo}</p>
                <p className="text-sm text-muted">{formateadorEuros.format(oportunidad.valor)}</p>
              </div>
              <span className="inline-flex items-center rounded-full bg-surface-strong px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-ink">
                {ETIQUETA_FASE[oportunidad.fase]}
              </span>
            </li>
          ))}
          {oportunidades.length === 0 && <p className="py-2 text-sm text-body">Sin oportunidades todavía.</p>}
        </ul>
        <Link href="/oportunidades" className="mt-4 inline-block text-sm text-body hover:underline">
          Gestionar en el pipeline →
        </Link>
      </section>

      <section className="rounded-xl border border-hairline bg-surface-card p-6">
        <h2 className="text-lg font-medium text-ink">Notas</h2>
        <div className="mt-4">
          <FormularioNota accion={accionAnadirNota} />
        </div>
        <ul className="mt-6 space-y-4">
          {notas.map((nota) => (
            <li key={nota.id} className="border-l-2 border-hairline-strong pl-4">
              <p className="text-body">{nota.texto}</p>
              <p className="mt-1 text-xs text-muted">{formateadorFecha.format(new Date(nota.created_at))}</p>
            </li>
          ))}
          {notas.length === 0 && <p className="text-sm text-body">Sin notas todavía.</p>}
        </ul>
      </section>
    </div>
  );
}
