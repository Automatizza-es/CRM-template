"use client";

import { useState } from "react";
import type { EtapaEmbudo } from "@/lib/types";

const ANCHO = 720;
const ALTO = 220;
const FRACCION_SALIDA = 0.12;
const ALTURA_MINIMA = 6;
const PADDING_VERTICAL = 14;
const UMBRAL_AVISO = 0.6; // caída >= 60% se marca como fuerte

const COLOR_CLARO = { r: 0xef, g: 0xec, b: 0xe9 }; // cercano a canvas-soft
const COLOR_OSCURO = { r: 0x0c, g: 0x0a, b: 0x09 }; // ink

function mezclarColor(t: number) {
  const r = Math.round(COLOR_CLARO.r + (COLOR_OSCURO.r - COLOR_CLARO.r) * t);
  const g = Math.round(COLOR_CLARO.g + (COLOR_OSCURO.g - COLOR_CLARO.g) * t);
  const b = Math.round(COLOR_CLARO.b + (COLOR_OSCURO.b - COLOR_CLARO.b) * t);
  return `rgb(${r}, ${g}, ${b})`;
}

function aclarar(t: number, cantidad: number) {
  return mezclarColor(Math.max(0, t - cantidad));
}

const formateadorEntero = new Intl.NumberFormat("es-ES");

export function GraficoEmbudo({ etapas }: { etapas: EtapaEmbudo[] }) {
  const [activo, setActivo] = useState<number | null>(null);

  const numSegmentos = etapas.length - 1;
  const anchoContenido = ANCHO * (1 - FRACCION_SALIDA);
  const anchoSegmento = anchoContenido / numSegmentos;
  const valorMaximo = Math.max(etapas[0]?.valor ?? 1, 1);

  const alturaPara = (valor: number) =>
    Math.max(ALTURA_MINIMA, (valor / valorMaximo) * (ALTO - PADDING_VERTICAL * 2));

  const limites = etapas.map((etapa, indice) => {
    const h = alturaPara(etapa.valor);
    const x = indice * anchoSegmento;
    return { x, arriba: (ALTO - h) / 2, abajo: (ALTO + h) / 2 };
  });

  return (
    <div>
      <svg
        viewBox={`0 0 ${ANCHO} ${ALTO}`}
        className="w-full"
        role="img"
        aria-label={`Embudo con ${etapas.length} etapas: ${etapas
          .map((e) => `${e.etiqueta} ${e.valor}`)
          .join(", ")}`}
      >
        {Array.from({ length: numSegmentos }).map((_, i) => {
          const inicio = limites[i];
          const fin = limites[i + 1];
          const medioX = (inicio.x + fin.x) / 2;
          const t = numSegmentos === 1 ? 1 : i / (numSegmentos - 1);
          const estaActivo = activo === i;

          const d = `M ${inicio.x},${inicio.arriba}
            C ${medioX},${inicio.arriba} ${medioX},${fin.arriba} ${fin.x},${fin.arriba}
            L ${fin.x},${fin.abajo}
            C ${medioX},${fin.abajo} ${medioX},${inicio.abajo} ${inicio.x},${inicio.abajo}
            Z`;

          return (
            <path
              key={i}
              d={d}
              fill={estaActivo ? aclarar(t, 0.12) : mezclarColor(t)}
              className="cursor-default transition-[fill] duration-150"
              aria-label={`${etapas[i].etiqueta}: ${formateadorEntero.format(etapas[i].valor)}`}
              onMouseEnter={() => setActivo(i)}
              onMouseLeave={() => setActivo(null)}
              onFocus={() => setActivo(i)}
              onBlur={() => setActivo(null)}
              tabIndex={0}
            />
          );
        })}

        {/* Salida final: banda plana que continúa la última etapa */}
        {numSegmentos >= 0 && (
          <rect
            x={limites[numSegmentos].x}
            y={limites[numSegmentos].arriba}
            width={ANCHO - limites[numSegmentos].x}
            height={limites[numSegmentos].abajo - limites[numSegmentos].arriba}
            fill={mezclarColor(1)}
          />
        )}

        {/* Separadores + etiquetas de caída entre etapas (todo límite menos el inicial tiene una transición) */}
        {limites.slice(1).map((limite, indice) => {
          const i = indice + 1;
          const anterior = etapas[i - 1].valor;
          const actual = etapas[i].valor;
          const caida = anterior > 0 ? (anterior - actual) / anterior : 0;
          const esFuerte = caida >= UMBRAL_AVISO;
          const texto = `-${Math.round(caida * 100)}%`;

          return (
            <g key={`sep-${i}`}>
              <line
                x1={limite.x}
                x2={limite.x}
                y1={6}
                y2={ALTO - 6}
                stroke="var(--color-hairline-strong)"
                strokeWidth={1}
                strokeDasharray="3 3"
              />
              <EtiquetaCaida x={limite.x} y={ALTO / 2} texto={texto} esFuerte={esFuerte} />
            </g>
          );
        })}
      </svg>

      <div className="relative mt-2" style={{ height: 36 }}>
        {etapas.map((etapa, i) => {
          const posicion = (limites[i].x / ANCHO) * 100;
          const alineacion = i === 0 ? "left" : i === etapas.length - 1 ? "right" : "center";
          return (
            <div
              key={etapa.etiqueta}
              className="absolute top-0 text-xs"
              style={{
                left: `${posicion}%`,
                transform:
                  alineacion === "center"
                    ? "translateX(-50%)"
                    : alineacion === "right"
                      ? "translateX(-100%)"
                      : undefined,
                textAlign: alineacion,
              }}
            >
              <p className="font-medium text-ink">{etapa.etiqueta}</p>
              <p className="text-muted">{formateadorEntero.format(etapa.valor)}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function EtiquetaCaida({
  x,
  y,
  texto,
  esFuerte,
}: {
  x: number;
  y: number;
  texto: string;
  esFuerte: boolean;
}) {
  const ancho = esFuerte ? 76 : 56;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        x={-ancho / 2}
        y={-13}
        width={ancho}
        height={26}
        rx={13}
        fill="var(--color-surface-card)"
        stroke="var(--color-hairline-strong)"
        strokeWidth={1}
      />
      {esFuerte && (
        <text x={-ancho / 2 + 14} y={4} textAnchor="middle" fontSize={12} fill="var(--color-error)">
          ⚠
        </text>
      )}
      <text
        x={esFuerte ? 8 : 0}
        y={4}
        textAnchor="middle"
        fontSize={12}
        fontWeight={600}
        fill={esFuerte ? "var(--color-error)" : "var(--color-ink)"}
      >
        {texto}
      </text>
    </g>
  );
}
