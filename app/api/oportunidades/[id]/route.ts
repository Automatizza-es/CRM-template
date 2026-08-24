import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { errorJSON, esNumeroValido } from "@/lib/api";
import { FASES_OPORTUNIDAD } from "@/lib/types";

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json().catch(() => null);
  if (!body) {
    return errorJSON("El cuerpo de la petición debe ser JSON.", 400);
  }
  if (body.fase && !FASES_OPORTUNIDAD.includes(body.fase)) {
    return errorJSON(`La fase debe ser una de: ${FASES_OPORTUNIDAD.join(", ")}.`, 400);
  }
  if (body.valor !== undefined && (!esNumeroValido(body.valor) || body.valor < 0)) {
    return errorJSON("El campo 'valor' debe ser un número igual o mayor que 0.", 400);
  }

  const cambios: Record<string, unknown> = {};
  if (body.fase !== undefined) cambios.fase = body.fase;
  if (body.valor !== undefined) cambios.valor = body.valor;
  if (body.titulo !== undefined) cambios.titulo = body.titulo;
  if (body.cierre_estimado !== undefined) cambios.cierre_estimado = body.cierre_estimado;

  if (Object.keys(cambios).length === 0) {
    return errorJSON("No se ha enviado ningún campo para actualizar.", 400);
  }

  const { data, error } = await supabase
    .from("oportunidades")
    .update(cambios)
    .eq("id", id)
    .select("*")
    .single();

  if (error || !data) {
    return errorJSON("No existe una oportunidad con ese id.", 404);
  }

  return NextResponse.json(data);
}
