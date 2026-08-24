import Link from "next/link";
import type { ButtonHTMLAttributes } from "react";

type Variante = "primario" | "contorno";

const CLASES_BASE =
  "inline-flex h-10 items-center justify-center whitespace-nowrap rounded-full px-5 text-[15px] font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50";

const CLASES_VARIANTE: Record<Variante, string> = {
  primario: "bg-primary text-on-primary hover:bg-primary-active",
  contorno: "border border-hairline-strong bg-transparent text-ink hover:bg-surface-strong",
};

type PropsBoton = ButtonHTMLAttributes<HTMLButtonElement> & {
  variante?: Variante;
};

export function Boton({ variante = "primario", className = "", ...props }: PropsBoton) {
  return (
    <button
      className={`${CLASES_BASE} ${CLASES_VARIANTE[variante]} ${className}`}
      {...props}
    />
  );
}

export function EnlaceBoton({
  href,
  variante = "primario",
  className = "",
  children,
}: {
  href: string;
  variante?: Variante;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={`${CLASES_BASE} ${CLASES_VARIANTE[variante]} ${className}`}>
      {children}
    </Link>
  );
}
