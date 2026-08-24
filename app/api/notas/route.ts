import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { errorJSON, esTextoValido } from "@/lib/api";

export async function GET(request: NextRequest) {
  const leadId = request.nextUrl.searchParams.get("leadId");
  if (!esTextoValido(leadId)) {
    return errorJSON("Falta el parámetro 'leadId'.", 400);
  }

  const { data, error } = await supabase
    .from("notas")
    .select("*")
    .eq("lead_id", leadId)
    .order("created_at", { ascending: false });

  if (error) {
    return errorJSON("No se han podido obtener las notas.", 500);
  }

  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);

  if (!body || !esTextoValido(body.lead_id)) {
    return errorJSON("El campo 'lead_id' es obligatorio.", 400);
  }
  if (!esTextoValido(body.texto)) {
    return errorJSON("El campo 'texto' es obligatorio.", 400);
  }

  const { data, error } = await supabase
    .from("notas")
    .insert({ lead_id: body.lead_id, texto: body.texto.trim() })
    .select("*")
    .single();

  if (error) {
    if (error.code === "23503") {
      return errorJSON("No existe un lead con ese id.", 404);
    }
    return errorJSON("No se ha podido crear la nota.", 500);
  }

  return NextResponse.json(data, { status: 201 });
}
