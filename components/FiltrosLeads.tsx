import Link from "next/link";
import { CLASE_INPUT, CLASE_LABEL } from "@/components/ui/campos";
import { Boton } from "@/components/ui/Boton";
import { ESTADOS_LEAD, ETIQUETA_ESTADO, type Etiqueta } from "@/lib/types";

export function FiltrosLeads({
  etiquetas,
  valoresIniciales,
}: {
  etiquetas: Etiqueta[];
  valoresIniciales: { q?: string; estado?: string; etiqueta?: string };
}) {
  return (
    <form
      action="/leads"
      method="GET"
      className="flex flex-wrap items-end gap-4 rounded-xl border border-hairline bg-surface-card p-6"
    >
      <div className="flex flex-1 min-w-[200px] flex-col gap-1.5">
        <label htmlFor="q" className={CLASE_LABEL}>
          Buscar
        </label>
        <input
          id="q"
          name="q"
          placeholder="Nombre o email"
          defaultValue={valoresIniciales.q}
          className={CLASE_INPUT}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="estado" className={CLASE_LABEL}>
          Estado
        </label>
        <select id="estado" name="estado" defaultValue={valoresIniciales.estado ?? ""} className={CLASE_INPUT}>
          <option value="">Todos</option>
          {ESTADOS_LEAD.map((estado) => (
            <option key={estado} value={estado}>
              {ETIQUETA_ESTADO[estado]}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="etiqueta" className={CLASE_LABEL}>
          Etiqueta
        </label>
        <select
          id="etiqueta"
          name="etiqueta"
          defaultValue={valoresIniciales.etiqueta ?? ""}
          className={CLASE_INPUT}
        >
          <option value="">Todas</option>
          {etiquetas.map((etiqueta) => (
            <option key={etiqueta.id} value={etiqueta.id}>
              {etiqueta.nombre}
            </option>
          ))}
        </select>
      </div>

      <Boton type="submit">Filtrar</Boton>
      {(valoresIniciales.q || valoresIniciales.estado || valoresIniciales.etiqueta) && (
        <Link href="/leads" className="text-sm text-body underline">
          Limpiar filtros
        </Link>
      )}
    </form>
  );
}
