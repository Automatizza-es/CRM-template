import { NextResponse } from "next/server";

export function errorJSON(mensaje: string, status: number) {
  return NextResponse.json({ error: mensaje }, { status });
}

export function esTextoValido(valor: unknown): valor is string {
  return typeof valor === "string" && valor.trim().length > 0;
}

export function esNumeroValido(valor: unknown): valor is number {
  return typeof valor === "number" && Number.isFinite(valor);
}
