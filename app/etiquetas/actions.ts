"use server";

import { revalidatePath } from "next/cache";
import { supabase } from "@/lib/supabase";
import type { EstadoFormularioEtiqueta } from "@/lib/types";

export async function crearEtiqueta(
  _estadoPrevio: EstadoFormularioEtiqueta,
  formData: FormData
): Promise<EstadoFormularioEtiqueta> {
  const nombre = String(formData.get("nombre") || "").trim();
  const color = String(formData.get("color") || "").trim();

  if (!nombre) {
    return { error: "El nombre es obligatorio." };
  }

  const { error } = await supabase.from("etiquetas").insert({
    nombre,
    color: color || null,
  });

  if (error) {
    if (error.code === "23505") {
      return { error: "Ya existe una etiqueta con ese nombre." };
    }
    return { error: "No se ha podido crear la etiqueta." };
  }

  revalidatePath("/etiquetas");
  revalidatePath("/leads");
}

export async function borrarEtiqueta(id: string) {
  await supabase.from("etiquetas").delete().eq("id", id);
  revalidatePath("/etiquetas");
  revalidatePath("/leads");
}
