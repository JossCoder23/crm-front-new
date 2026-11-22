export interface Contacto {
  id: number;
  celular_1?: string | null;
  correo_1?: string | null;
  distrito?: string | null;
}

export interface Marketing {
  id: number;
  campaign_origin?: string | null;
  fuente?: string | null;
  utm_campaign?: string | null;
  utm_medium?: string | null;
  utm_source?: string | null;
  utm_content?: string | null;
  utm_term?: string | null;
  url_referencia?: string | null;
}

export interface Companion {
  id: number;
  parentesco_relacion: string;
  nombre: string;
  apellido: string;
  datos_adicionales?: Record<string, any> | null;
}

export interface Lead {
  id: number;
  tenant_id: number;
  primer_nombre: string;
  segundo_nombre?: string | null;
  apellido_paterno?: string | null;
  apellido_materno?: string | null;
  cliente_potencial: boolean;
  edad?: number | null;
  createdAt?: string;
  datos_adicionales?: Record<string, any> | null;
  contacto_rel?: Contacto | null;
  marketing_rel?: Marketing | null;
  companions?: Companion[];
}

export interface UserSession {
  id: number;
  nombres: string;
  apellidos: string;
  correo: string;
  tenantId: number;
}

export interface LoginResponse {
  access_token: string;
  user?: UserSession;
}