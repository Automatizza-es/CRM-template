import { crearLead } from "@/app/leads/actions";
import { FormularioLead } from "@/components/FormularioLead";

export default function PaginaNuevoLead() {
  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h1 className="font-[family-name:var(--font-display)] text-4xl font-light tracking-tight text-ink">
          Nuevo lead
        </h1>
        <p className="text-body">Rellena los datos que tengas; puedes completar el resto luego.</p>
      </div>
      <div className="rounded-xl border border-hairline bg-surface-card p-6">
        <FormularioLead accion={crearLead} textoBoton="Crear lead" />
      </div>
    </div>
  );
}
