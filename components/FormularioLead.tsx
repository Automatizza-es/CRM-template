"use client";

import { useActionState } from "react";
import { Boton } from "@/components/ui/Boton";
import { CLASE_INPUT, CLASE_LABEL } from "@/components/ui/campos";
import { ESTADOS_LEAD, ETIQUETA_ESTADO, type EstadoFormularioLead, type Lead } from "@/lib/types";

type Accion = (
  estadoPrevio: EstadoFormularioLead,
  formData: FormData
) => Promise<EstadoFormularioLead>;

export function FormularioLead({
  accion,
  lead,
  textoBoton,
}: {
  accion: Accion;
  lead?: Lead;
  textoBoton: string;
}) {
  const [estado, ejecutarAccion, enviando] = useActionState<EstadoFormularioLead, FormData>(
    accion,
    undefined
  );

  return (
    <form action={ejecutarAccion} className="grid gap-4 sm:grid-cols-2">
      <Campo id="nombre" label="Nombre" required defaultValue={lead?.nombre} />
      <Campo id="email" label="Email" type="email" defaultValue={lead?.email ?? ""} />
      <Campo id="telefono" label="Teléfono" defaultValue={lead?.telefono ?? ""} />
      <Campo id="empresa" label="Empresa" defaultValue={lead?.empresa ?? ""} />
      <Campo id="origen" label="Origen" defaultValue={lead?.origen ?? ""} />
      <div className="flex flex-col gap-1.5">
        <label htmlFor="estado" className={CLASE_LABEL}>
          Estado
        </label>
        <select id="estado" name="estado" defaultValue={lead?.estado ?? "nuevo"} className={CLASE_INPUT}>
          {ESTADOS_LEAD.map((estadoLead) => (
            <option key={estadoLead} value={estadoLead}>
              {ETIQUETA_ESTADO[estadoLead]}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-4 pt-2 sm:col-span-2">
        <Boton type="submit" disabled={enviando}>
          {enviando ? "Guardando…" : textoBoton}
        </Boton>
        {estado?.error && <p className="text-sm text-error">{estado.error}</p>}
      </div>
    </form>
  );
}

function Campo({
  id,
  label,
  type = "text",
  required,
  defaultValue,
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
  defaultValue?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={CLASE_LABEL}>
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        defaultValue={defaultValue}
        className={CLASE_INPUT}
      />
    </div>
  );
}
