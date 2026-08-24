import { supabase } from "@/lib/supabase";
import { crearOportunidad } from "@/app/oportunidades/actions";
import { FormularioOportunidad } from "@/components/FormularioOportunidad";

export default async function PaginaNuevaOportunidad({
  searchParams,
}: {
  searchParams: Promise<{ leadId?: string }>;
}) {
  const { leadId } = await searchParams;
  const { data: leads } = await supabase.from("leads").select("id, nombre").order("nombre");

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h1 className="font-[family-name:var(--font-display)] text-4xl font-light tracking-tight text-ink">
          Nueva oportunidad
        </h1>
        <p className="text-body">Ligada a un lead, con su valor y fase inicial.</p>
      </div>
      <div className="rounded-xl border border-hairline bg-surface-card p-6">
        <FormularioOportunidad accion={crearOportunidad} leads={leads ?? []} leadIdPorDefecto={leadId} />
      </div>
    </div>
  );
}
