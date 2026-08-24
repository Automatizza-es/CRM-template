"use client";

import { useActionState } from "react";
import { crearEtiqueta, borrarEtiqueta } from "@/app/etiquetas/actions";
import { EtiquetaPill } from "@/components/ui/Etiqueta";
import { Boton } from "@/components/ui/Boton";
import type { Etiqueta, EstadoFormularioEtiqueta } from "@/lib/types";

export function GestionEtiquetas({ etiquetas }: { etiquetas: Etiqueta[] }) {
  const [estado, accionCrear, enviando] = useActionState<EstadoFormularioEtiqueta, FormData>(
    crearEtiqueta,
    undefined
  );

  return (
    <div className="space-y-8">
      <form
        action={accionCrear}
        className="flex flex-wrap items-end gap-4 rounded-xl border border-hairline bg-surface-card p-6"
      >
        <div className="flex flex-col gap-1.5">
          <label htmlFor="nombre" className="text-sm font-medium text-body-strong">
            Nombre
          </label>
          <input
            id="nombre"
            name="nombre"
            required
            placeholder="p. ej. VIP"
            className="h-11 w-56 rounded-md border border-hairline-strong bg-surface-card px-4 text-ink outline-none focus:border-2 focus:border-ink"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="color" className="text-sm font-medium text-body-strong">
            Color
          </label>
          <input
            id="color"
            name="color"
            type="color"
            defaultValue="#a7e5d3"
            className="h-11 w-16 cursor-pointer rounded-md border border-hairline-strong bg-surface-card p-1"
          />
        </div>
        <Boton type="submit" disabled={enviando}>
          {enviando ? "Creando…" : "Crear etiqueta"}
        </Boton>
        {estado?.error && <p className="text-sm text-error">{estado.error}</p>}
      </form>

      <ul className="flex flex-wrap gap-3">
        {etiquetas.map((etiqueta) => (
          <li
            key={etiqueta.id}
            className="flex items-center gap-2 rounded-full border border-hairline bg-surface-card py-1.5 pl-1.5 pr-3"
          >
            <EtiquetaPill texto={etiqueta.nombre} color={etiqueta.color} />
            <form action={borrarEtiqueta.bind(null, etiqueta.id)}>
              <button
                type="submit"
                aria-label={`Borrar etiqueta ${etiqueta.nombre}`}
                className="text-muted transition-colors hover:text-error"
              >
                ×
              </button>
            </form>
          </li>
        ))}
        {etiquetas.length === 0 && (
          <p className="text-body">Todavía no hay etiquetas. Crea la primera arriba.</p>
        )}
      </ul>
    </div>
  );
}
