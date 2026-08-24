"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { supabase } from "@/lib/supabase";
import type { EstadoFormularioOportunidad, FaseOportunidad } from "@/lib/types";

export async function crearOportunidad(
  _estadoPrevio: EstadoFormularioOportunidad,
  formData: FormData
): Promise<EstadoFormularioOportunidad> {
  const leadId = String(formData.get("leadId") || "");
  const titulo = String(formData.get("titulo") || "").trim();
  const valorTexto = String(formData.get("valor") || "0").trim();
  const fase = String(formData.get("fase") || "contactado") as FaseOportunidad;
  const cierreEstimado = String(formData.get("cierreEstimado") || "").trim() || null;

  if (!leadId) {
    return { error: "Elige un lead." };
  }
  if (!titulo) {
    return { error: "El título es obligatorio." };
  }

  const valor = Number(valorTexto.replace(",", "."));
  if (Number.isNaN(valor) || valor < 0) {
    return { error: "El valor debe ser un número igual o mayor que 0." };
  }

  const { error } = await supabase.from("oportunidades").insert({
    lead_id: leadId,
    titulo,
    valor,
    fase,
    cierre_estimado: cierreEstimado,
  });

  if (error) {
    return { error: "No se ha podido crear la oportunidad." };
  }

  revalidatePath("/oportunidades");
  revalidatePath("/");
  revalidatePath(`/leads/${leadId}`);
  redirect("/oportunidades");
}

export async function cambiarFaseOportunidad(id: string, fase: FaseOportunidad) {
  const { data } = await supabase
    .from("oportunidades")
    .update({ fase })
    .eq("id", id)
    .select("lead_id")
    .single();

  revalidatePath("/oportunidades");
  revalidatePath("/");
  if (data?.lead_id) {
    revalidatePath(`/leads/${data.lead_id}`);
  }
}
