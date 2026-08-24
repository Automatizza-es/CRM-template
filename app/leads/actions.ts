"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { supabase } from "@/lib/supabase";
import type { EstadoFormularioLead, EstadoFormularioNota, EstadoLead } from "@/lib/types";

function leerCamposLead(formData: FormData) {
  return {
    nombre: String(formData.get("nombre") || "").trim(),
    email: String(formData.get("email") || "").trim() || null,
    telefono: String(formData.get("telefono") || "").trim() || null,
    empresa: String(formData.get("empresa") || "").trim() || null,
    origen: String(formData.get("origen") || "").trim() || null,
    estado: String(formData.get("estado") || "nuevo") as EstadoLead,
  };
}

export async function crearLead(
  _estadoPrevio: EstadoFormularioLead,
  formData: FormData
): Promise<EstadoFormularioLead> {
  const campos = leerCamposLead(formData);
  if (!campos.nombre) {
    return { error: "El nombre es obligatorio." };
  }

  const { data, error } = await supabase
    .from("leads")
    .insert(campos)
    .select("id")
    .single();

  if (error || !data) {
    return { error: "No se ha podido crear el lead." };
  }

  revalidatePath("/leads");
  revalidatePath("/");
  redirect(`/leads/${data.id}`);
}

export async function actualizarLead(
  leadId: string,
  _estadoPrevio: EstadoFormularioLead,
  formData: FormData
): Promise<EstadoFormularioLead> {
  const campos = leerCamposLead(formData);
  if (!campos.nombre) {
    return { error: "El nombre es obligatorio." };
  }

  const { error } = await supabase.from("leads").update(campos).eq("id", leadId);
  if (error) {
    return { error: "No se ha podido guardar el lead." };
  }

  revalidatePath(`/leads/${leadId}`);
  revalidatePath("/leads");
  revalidatePath("/");
  return undefined;
}

export async function anadirEtiquetaALead(leadId: string, formData: FormData) {
  const etiquetaId = String(formData.get("etiquetaId") || "");
  if (!etiquetaId) return;
  await supabase.from("lead_etiquetas").insert({ lead_id: leadId, etiqueta_id: etiquetaId });
  revalidatePath(`/leads/${leadId}`);
}

export async function quitarEtiquetaDeLead(leadId: string, etiquetaId: string) {
  await supabase
    .from("lead_etiquetas")
    .delete()
    .eq("lead_id", leadId)
    .eq("etiqueta_id", etiquetaId);
  revalidatePath(`/leads/${leadId}`);
}

export async function anadirNota(
  leadId: string,
  _estadoPrevio: EstadoFormularioNota,
  formData: FormData
): Promise<EstadoFormularioNota> {
  const texto = String(formData.get("texto") || "").trim();
  if (!texto) {
    return { error: "Escribe algo antes de guardar la nota." };
  }

  const { error } = await supabase.from("notas").insert({ lead_id: leadId, texto });
  if (error) {
    return { error: "No se ha podido guardar la nota." };
  }

  revalidatePath(`/leads/${leadId}`);
  return undefined;
}
