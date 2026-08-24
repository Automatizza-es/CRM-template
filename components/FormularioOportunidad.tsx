"use client";

import { useActionState } from "react";
import { Boton } from "@/components/ui/Boton";
import { CLASE_INPUT, CLASE_LABEL } from "@/components/ui/campos";
import { ETIQUETA_FASE, FASES_OPORTUNIDAD, type EstadoFormularioOportunidad } from "@/lib/types";

type LeadOpcion = { id: string; nombre: string };

type Accion = (
  estadoPrevio: EstadoFormularioOportunidad,
  formData: FormData
) => Promise<EstadoFormularioOportunidad>;

export function FormularioOportunidad({
  accion,
  leads,
  leadIdPorDefecto,
}: {
  accion: Accion;
  leads: LeadOpcion[];
  leadIdPorDefecto?: string;
}) {
  const [estado, ejecutarAccion, enviando] = useActionState<EstadoFormularioOportunidad, FormData>(
    accion,
    undefined
  );

  return (
    <form action={ejecutarAccion} className="grid gap-4 sm:grid-cols-2">
      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <label htmlFor="leadId" className={CLASE_LABEL}>
          Lead
        </label>
        <select id="leadId" name="leadId" required defaultValue={leadIdPorDefecto ?? ""} className={CLASE_INPUT}>
          <option value="" disabled>
            Elige un lead
          </option>
          {leads.map((lead) => (
            <option key={lead.id} value={lead.id}>
              {lead.nombre}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <label htmlFor="titulo" className={CLASE_LABEL}>
          Título
        </label>
        <input id="titulo" name="titulo" required className={CLASE_INPUT} />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="valor" className={CLASE_LABEL}>
          Valor (€)
        </label>
        <input id="valor" name="valor" type="number" min="0" step="0.01" defaultValue="0" className={CLASE_INPUT} />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="fase" className={CLASE_LABEL}>
          Fase
        </label>
        <select id="fase" name="fase" defaultValue="contactado" className={CLASE_INPUT}>
          {FASES_OPORTUNIDAD.map((fase) => (
            <option key={fase} value={fase}>
              {ETIQUETA_FASE[fase]}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="cierreEstimado" className={CLASE_LABEL}>
          Cierre estimado
        </label>
        <input id="cierreEstimado" name="cierreEstimado" type="date" className={CLASE_INPUT} />
      </div>

      <div className="flex items-center gap-4 pt-2 sm:col-span-2">
        <Boton type="submit" disabled={enviando}>
          {enviando ? "Guardando…" : "Crear oportunidad"}
        </Boton>
        {estado?.error && <p className="text-sm text-error">{estado.error}</p>}
      </div>
    </form>
  );
}
