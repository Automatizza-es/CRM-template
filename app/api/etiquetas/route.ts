import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { errorJSON, esTextoValido } from "@/lib/api";

export async function GET() {
  const { data, error } = await supabase.from("etiquetas").select("*").order("nombre");

  if (error) {
    return errorJSON("No se han podido obtener las etiquetas.", 500);
  }

  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body || !esTextoValido(body.nombre)) {
    return errorJSON("El campo 'nombre' es obligatorio.", 400);
  }

  const { data, error } = await supabase
    .from("etiquetas")
    .insert({ nombre: body.nombre.trim(), color: body.color ?? null })
    .select("*")
    .single();

  if (error) {
    if (error.code === "23505") {
      return errorJSON("Ya existe una etiqueta con ese nombre.", 409);
    }
    return errorJSON("No se ha podido crear la etiqueta.", 500);
  }

  return NextResponse.json(data, { status: 201 });
}
