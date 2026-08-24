export type EstadoLead = "nuevo" | "cualificado" | "descartado";

export type FaseOportunidad =
  | "contactado"
  | "propuesta"
  | "negociacion"
  | "ganada"
  | "perdida";

export type Lead = {
  id: string;
  nombre: string;
  email: string | null;
  telefono: string | null;
  empresa: string | null;
  estado: EstadoLead;
  origen: string | null;
  created_at: string;
};

export type Etiqueta = {
  id: string;
  nombre: string;
  color: string | null;
};

export type Oportunidad = {
  id: string;
  lead_id: string;
  titulo: string;
  valor: number;
  fase: FaseOportunidad;
  cierre_estimado: string | null;
  created_at: string;
};

export type Nota = {
  id: string;
  lead_id: string;
  texto: string;
  created_at: string;
};

export const ESTADOS_LEAD: EstadoLead[] = ["nuevo", "cualificado", "descartado"];

export const FASES_OPORTUNIDAD: FaseOportunidad[] = [
  "contactado",
  "propuesta",
  "negociacion",
  "ganada",
  "perdida",
];

/** Fases que forman el embudo de ventas (excluye "perdida": es una salida, no un paso). */
export const FASES_PIPELINE: FaseOportunidad[] = [
  "contactado",
  "propuesta",
  "negociacion",
  "ganada",
];

export type EtapaEmbudo = { etiqueta: string; valor: number };

export const ETIQUETA_ESTADO: Record<EstadoLead, string> = {
  nuevo: "Nuevo",
  cualificado: "Cualificado",
  descartado: "Descartado",
};

export const ETIQUETA_FASE: Record<FaseOportunidad, string> = {
  contactado: "Contactado",
  propuesta: "Propuesta",
  negociacion: "Negociación",
  ganada: "Ganada",
  perdida: "Perdida",
};

export type LeadConEtiquetas = Lead & { etiquetas: Etiqueta[] };

export type OportunidadConLead = Oportunidad & { nombreLead: string };

export type EstadoFormularioLead = { error?: string } | undefined;
export type EstadoFormularioNota = { error?: string } | undefined;
export type EstadoFormularioEtiqueta = { error?: string } | undefined;
export type EstadoFormularioOportunidad = { error?: string } | undefined;
