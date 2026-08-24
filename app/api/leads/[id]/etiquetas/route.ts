import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { errorJSON, esTextoValido } from "@/lib/api";

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json().catch(() => null);

  if (!body || !esTextoValido(body.etiquetaId)) {
    return errorJSON("El campo 'etiquetaId' es obligatorio.", 400);
  }

  const { error } = await supabase
    .from("lead_etiquetas")
    .insert({ lead_id: id, etiqueta_id: body.etiquetaId });

  if (error) {
    if (error.code === "23503") {
      return errorJSON("El lead o la etiqueta indicados no existen.", 404);
    }
    if (error.code === "23505") {
      return errorJSON("El lead ya tiene esa etiqueta.", 409);
    }
    return errorJSON("No se ha podido añadir la etiqueta.", 500);
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const etiquetaId = request.nextUrl.searchParams.get("etiquetaId");

  if (!esTextoValido(etiquetaId)) {
    return errorJSON("Falta el parámetro 'etiquetaId'.", 400);
  }

  const { error } = await supabase
    .from("lead_etiquetas")
    .delete()
    .eq("lead_id", id)
    .eq("etiqueta_id", etiquetaId);

  if (error) {
    return errorJSON("No se ha podido quitar la etiqueta.", 500);
  }

  return NextResponse.json({ ok: true });
}
