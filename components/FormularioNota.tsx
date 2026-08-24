"use client";

import { useActionState } from "react";
import { Boton } from "@/components/ui/Boton";
import type { EstadoFormularioNota } from "@/lib/types";

type Accion = (
  estadoPrevio: EstadoFormularioNota,
  formData: FormData
) => Promise<EstadoFormularioNota>;

export function FormularioNota({ accion }: { accion: Accion }) {
  const [estado, ejecutarAccion, enviando] = useActionState<EstadoFormularioNota, FormData>(
    accion,
    undefined
  );

  return (
    <form action={ejecutarAccion} className="space-y-2">
      <textarea
        name="texto"
        required
        rows={3}
        placeholder="Escribe una nota de seguimiento…"
        className="w-full rounded-md border border-hairline-strong bg-surface-card p-4 text-ink outline-none focus:border-2 focus:border-ink"
      />
      <div className="flex items-center gap-4">
        <Boton type="submit" disabled={enviando}>
          {enviando ? "Guardando…" : "Añadir nota"}
        </Boton>
        {estado?.error && <p className="text-sm text-error">{estado.error}</p>}
      </div>
    </form>
  );
}
