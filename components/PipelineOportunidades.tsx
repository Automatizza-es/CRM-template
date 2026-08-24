import { TarjetaOportunidad } from "@/components/TarjetaOportunidad";
import { ETIQUETA_FASE, FASES_OPORTUNIDAD, type OportunidadConLead } from "@/lib/types";

const formateadorEuros = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

export function PipelineOportunidades({ oportunidades }: { oportunidades: OportunidadConLead[] }) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {FASES_OPORTUNIDAD.map((fase) => {
        const deEstaFase = oportunidades.filter((oportunidad) => oportunidad.fase === fase);
        const valorFase = deEstaFase.reduce((suma, oportunidad) => suma + oportunidad.valor, 0);

        return (
          <div key={fase} className="w-72 flex-shrink-0 rounded-xl border border-hairline bg-canvas-soft p-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">
                {ETIQUETA_FASE[fase]}
              </h3>
              <span className="text-xs text-muted">{deEstaFase.length}</span>
            </div>
            <p className="mb-3 text-xs text-muted">{formateadorEuros.format(valorFase)}</p>
            <div className="space-y-3">
              {deEstaFase.map((oportunidad) => (
                <TarjetaOportunidad key={oportunidad.id} oportunidad={oportunidad} />
              ))}
              {deEstaFase.length === 0 && <p className="text-sm text-muted">Sin oportunidades.</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
