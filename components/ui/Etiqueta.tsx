export function EtiquetaPill({
  texto,
  color,
}: {
  texto: string;
  color?: string | null;
}) {
  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-ink"
      style={{ backgroundColor: color || "var(--color-surface-strong)" }}
    >
      {texto}
    </span>
  );
}
