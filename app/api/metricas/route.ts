import { NextResponse } from "next/server";
import { errorJSON } from "@/lib/api";
import { obtenerMetricas } from "@/lib/metricas";

export async function GET() {
  try {
    const metricas = await obtenerMetricas();
    return NextResponse.json(metricas);
  } catch {
    return errorJSON("No se han podido calcular las métricas.", 500);
  }
}
