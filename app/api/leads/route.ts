import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { errorJSON, esTextoValido } from "@/lib/api";
import { ESTADOS_LEAD, type EstadoLead, type Etiqueta, type Lead } from "@/lib/types";

type FilaLead = Lead & { lead_etiquetas: { etiqueta: Etiqueta | null }[] };

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const q = searchParams.get("q");
  const estado = searchParams.get("estado");
  const etiqueta = searchParams.get("etiqueta");

  if (estado && !ESTADOS_LEAD.includes(estado as EstadoLead)) {
    return errorJSON(`El estado debe ser uno de: ${ESTADOS_LEAD.join(", ")}.`, 400);
  }

  let consulta = supabase
    .from("leads")
    .select("*, lead_etiquetas(etiqueta:etiquetas(id, nombre, color))")
    .order("created_at", { ascending: false });

  if (q) {
    consulta = consulta.or(`nombre.ilike.%${q}%,email.ilike.%${q}%`);
  }
  if (estado) {
    consulta = consulta.eq("estado", estado);
  }

  const { data, error } = await consulta;
  if (error) {
    return errorJSON("No se han podido obtener los leads.", 500);
  }

  let leads = (data as FilaLead[]).map(({ lead_etiquetas, ...lead }) => ({
    ...lead,
    etiquetas: lead_etiquetas.map((le) => le.etiqueta).filter((e): e is Etiqueta => e !== null),
  }));

  if (etiqueta) {
    leads = leads.filter((lead) => lead.etiquetas.some((e) => e.id === etiqueta));
  }

  return NextResponse.json(leads);
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body || !esTextoValido(body.nombre)) {
    return errorJSON("El campo 'nombre' es obligatorio.", 400);
  }
  if (body.estado && !ESTADOS_LEAD.includes(body.estado)) {
    return errorJSON(`El estado debe ser uno de: ${ESTADOS_LEAD.join(", ")}.`, 400);
  }

  const { data, error } = await supabase
    .from("leads")
    .insert({
      nombre: body.nombre.trim(),
      email: body.email ?? null,
      telefono: body.telefono ?? null,
      empresa: body.empresa ?? null,
      origen: body.origen ?? null,
      estado: body.estado ?? "nuevo",
    })
    .select("*")
    .single();

  if (error) {
    return errorJSON("No se ha podido crear el lead.", 500);
  }

  return NextResponse.json(data, { status: 201 });
}
