import { supabase } from "@/lib/supabase";
import { GestionEtiquetas } from "@/components/GestionEtiquetas";

export default async function PaginaEtiquetas() {
  const { data: etiquetas } = await supabase
    .from("etiquetas")
    .select("*")
    .order("nombre");

  return (
    <div className="space-y-2">
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-light tracking-tight text-ink">
        Etiquetas
      </h1>
      <p className="text-body">El catálogo de etiquetas para clasificar tus leads.</p>
      <div className="pt-8">
        <GestionEtiquetas etiquetas={etiquetas ?? []} />
      </div>
    </div>
  );
}
