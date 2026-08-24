import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { errorJSON } from "@/lib/api";
import { ESTADOS_LEAD } from "@/lib/types";

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const { data, error } = await supabase.from("leads").select("*").eq("id", id).single();

  if (error || !data) {
    return errorJSON("No existe un lead con ese id.", 404);
  }

  return NextResponse.json(data);
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json().catch(() => null);
  if (!body) {
    return errorJSON("El cuerpo de la petición debe ser JSON.", 400);
  }
  if (body.estado && !ESTADOS_LEAD.includes(body.estado)) {
    return errorJSON(`El estado debe ser uno de: ${ESTADOS_LEAD.join(", ")}.`, 400);
  }
  if (body.nombre !== undefined && typeof body.nombre === "string" && body.nombre.trim() === "") {
    return errorJSON("El campo 'nombre' no puede quedar vacío.", 400);
  }

  const camposPermitidos = ["nombre", "email", "telefono", "empresa", "origen", "estado"] as const;
  const cambios: Record<string, unknown> = {};
  for (const campo of camposPermitidos) {
    if (body[campo] !== undefined) {
      cambios[campo] = body[campo];
    }
  }

  if (Object.keys(cambios).length === 0) {
    return errorJSON("No se ha enviado ningún campo para actualizar.", 400);
  }

  const { data, error } = await supabase
    .from("leads")
    .update(cambios)
    .eq("id", id)
    .select("*")
    .single();

  if (error || !data) {
    return errorJSON("No existe un lead con ese id.", 404);
  }

  return NextResponse.json(data);
}
