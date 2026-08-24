"use client";

import { useTransition } from "react";
import Link from "next/link";
import { cambiarFaseOportunidad } from "@/app/oportunidades/actions";
import { CLASE_INPUT } from "@/components/ui/campos";
import { ETIQUETA_FASE, FASES_OPORTUNIDAD, type FaseOportunidad, type OportunidadConLead } from "@/lib/types";

const formateadorEuros = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
});

export function TarjetaOportunidad({ oportunidad }: { oportunidad: OportunidadConLead }) {
  const [pendiente, iniciarTransicion] = useTransition();

  function manejarCambioFase(evento: React.ChangeEvent<HTMLSelectElement>) {
    const nuevaFase = evento.target.value as FaseOportunidad;
    iniciarTransicion(async () => {
      await cambiarFaseOportunidad(oportunidad.id, nuevaFase);
    });
  }

  return (
    <div className="space-y-2 rounded-lg border border-hairline bg-surface-card p-4">
      <p className="font-medium text-ink">{oportunidad.titulo}</p>
      <Link href={`/leads/${oportunidad.lead_id}`} className="block text-sm text-muted hover:underline">
        {oportunidad.nombreLead}
      </Link>
      <p className="text-sm font-medium text-body-strong">{formateadorEuros.format(oportunidad.valor)}</p>
      <select
        value={oportunidad.fase}
        onChange={manejarCambioFase}
        disabled={pendiente}
        className={`${CLASE_INPUT} h-9 text-sm`}
      >
        {FASES_OPORTUNIDAD.map((fase) => (
          <option key={fase} value={fase}>
            {ETIQUETA_FASE[fase]}
          </option>
        ))}
      </select>
    </div>
  );
}
