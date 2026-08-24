import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { errorJSON, esNumeroValido, esTextoValido } from "@/lib/api";
import { FASES_OPORTUNIDAD } from "@/lib/types";

export async function GET(request: NextRequest) {
  const leadId = request.nextUrl.searchParams.get("leadId");

  let consulta = supabase.from("oportunidades").select("*").order("created_at", { ascending: false });
  if (leadId) {
    consulta = consulta.eq("lead_id", leadId);
  }

  const { data, error } = await consulta;
  if (error) {
    return errorJSON("No se han podido obtener las oportunidades.", 500);
  }

  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);

  if (!body || !esTextoValido(body.lead_id)) {
    return errorJSON("El campo 'lead_id' es obligatorio.", 400);
  }
  if (!esTextoValido(body.titulo)) {
    return errorJSON("El campo 'titulo' es obligatorio.", 400);
  }
  if (body.valor !== undefined && (!esNumeroValido(body.valor) || body.valor < 0)) {
    return errorJSON("El campo 'valor' debe ser un número igual o mayor que 0.", 400);
  }
  if (body.fase && !FASES_OPORTUNIDAD.includes(body.fase)) {
    return errorJSON(`La fase debe ser una de: ${FASES_OPORTUNIDAD.join(", ")}.`, 400);
  }

  const { data, error } = await supabase
    .from("oportunidades")
    .insert({
      lead_id: body.lead_id,
      titulo: body.titulo.trim(),
      valor: body.valor ?? 0,
      fase: body.fase ?? "contactado",
      cierre_estimado: body.cierre_estimado ?? null,
    })
    .select("*")
    .single();

  if (error) {
    if (error.code === "23503") {
      return errorJSON("No existe un lead con ese id.", 404);
    }
    return errorJSON("No se ha podido crear la oportunidad.", 500);
  }

  return NextResponse.json(data, { status: 201 });
}
