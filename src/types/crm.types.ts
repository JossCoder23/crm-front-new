export type StageTipo = 'INICIAL' | 'PROCESO' | 'GANADO' | 'PERDIDO';
export type GestionEstado = 'ABIERTO' | 'GANADO' | 'PERDIDO';
export type NivelInteres = 'ALTA' | 'MEDIA' | 'BAJA';
export type EstadoVenta = 'PENDIENTE' | 'PARCIAL' | 'PAGADO' | 'ANULADO';
export type TipoInteraccion =
  | 'LLAMADA'
  | 'LLAMADA_EFECTIVA'
  | 'WHATSAPP'
  | 'CORREO'
  | 'REUNION'
  | 'NOTA'
  | 'REASIGNACION';

export interface Tenant {
  id: number;
  nombre: string;
  dominio?: string | null;
  configuracion?: Record<string, any>;
  limite_leads_mensual: number;
  permitir_excedentes: boolean;
  createdAt?: string;
}

export interface RoleItem {
  id: number;
  nombre_rol: string;
  permisos: Record<string, any>;
  tenant_id: number | null;
}

export interface UserSummary {
  id: number;
  nombres: string;
  apellidos: string;
  correo: string;
}

export interface UserItem extends UserSummary {
  role_id: number;
  tenant_id: number;
  supervisor_id?: number | null;
  status: boolean;
  recibe_leads: boolean;
  ultima_asignacion?: string | null;
  rol?: RoleItem | null;
  supervisor?: { id: number; nombres: string; apellidos: string } | null;
}

export interface UserSession extends UserSummary {
  tenantId: number;
  roleId: number;
  rol: string | null;
  permisos: Record<string, any>;
  tenant?: { id: number; nombre: string } | null;
}

export interface LoginResponse {
  access_token: string;
  user?: UserSession;
}

export interface ApiKeyItem {
  id: number;
  tenant_id: number;
  prefix: string;
  status: boolean;
  allowed_ips: string[];
  createdAt?: string;
}

export interface Stage {
  id: number;
  tenant_id: number;
  nombre_fase: string;
  tipo: StageTipo;
  orden: number;
}

export interface Comercial {
  id: number;
  tenant_id: number;
  unidad_negocio?: string | null;
  producto?: string | null;
  precio: number;
  activo: boolean;
}

export interface Contacto {
  id: number;
  celular_1?: string | null;
  celular_2?: string | null;
  correo_1?: string | null;
  correo_2?: string | null;
  zona?: string | null;
  distrito?: string | null;
  provincia?: string | null;
  departamento?: string | null;
  pais?: string | null;
  direccion?: string | null;
  horario_preferido_contacto?: string | null;
}

export interface InformacionAcademica {
  id: number;
  nivel_estudios?: string | null;
  institucion_educativa?: string | null;
  grado_estudio_actual?: string | null;
  ano_egreso?: string | null;
  carrera_especialidad?: string | null;
}

export interface InformacionLaboral {
  id: number;
  lugar_trabajo?: string | null;
  cargo?: string | null;
  profesion?: string | null;
  sector_economico?: string | null;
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
  lead_id: number;
  parentesco_relacion: string;
  nombre: string;
  apellido: string;
  tipo_documento?: string | null;
  numero_documento?: string | null;
  celular?: string | null;
  correo?: string | null;
  datos_adicionales?: Record<string, any> | null;
}

export interface IndicadoresGestion {
  id: number;
  lead_id: number;
  tenant_id: number;
  fecha_primer_contacto?: string | null;
  fecha_ultimo_contacto?: string | null;
  fecha_transicion_fase?: string | null;
  fecha_promesa_pago?: string | null;
  tiempo_primer_contacto_min?: number | null;
  contador_total_interacciones: number;
  contador_llamadas: number;
  contador_llamadas_efectivas: number;
  contador_whatsapp: number;
  contador_correos: number;
  contador_duplicados: number;
}

export interface Gestion {
  id: number;
  tenant_id: number;
  lead_id: number;
  user_id: number;
  comercial_id: number;
  stage_id: number;
  estado: GestionEstado;
  nivel_interes?: NivelInteres | null;
  createdAt?: string;
  updatedAt?: string;
  stage?: Stage | null;
  comercial?: Comercial | null;
  propietario?: UserSummary | null;
  lead?: Lead | null;
}

export interface Interaccion {
  id: number;
  tenant_id: number;
  lead_id: number;
  user_id: number;
  gestion_id?: number | null;
  tipo_interaccion: TipoInteraccion;
  comentarios_texto?: string | null;
  duracion?: number | null;
  createdAt?: string;
  usuario?: UserSummary | null;
}

export interface Pago {
  id: number;
  venta_id: number;
  monto_pagado: number;
  concepto: string;
  metodo_pago: string;
  fecha_pago: string;
  comprobante_url?: string | null;
}

export interface Venta {
  id: number;
  tenant_id: number;
  gestion_id: number;
  precio_unitario: number;
  descuento: number;
  monto_final: number;
  saldo_pendiente: number;
  cantidad_personas_final: number;
  estado_venta: EstadoVenta;
  fecha_inicio?: string | null;
  fecha_fin?: string | null;
  createdAt?: string;
  gestion?: Gestion | null;
  pagos: Pago[];
}

export interface Lead {
  id: number;
  tenant_id: number;
  primer_nombre: string;
  segundo_nombre?: string | null;
  apellido_paterno?: string | null;
  apellido_materno?: string | null;
  cliente_potencial: boolean;
  tipo_documento?: string | null;
  numero_documento?: string | null;
  genero?: string | null;
  fecha_nacimiento?: string | null;
  edad?: number | null;
  estado_civil?: string | null;
  createdAt?: string;
  datos_adicionales?: Record<string, any> | null;
  contacto_rel?: Contacto | null;
  academica_rel?: InformacionAcademica | null;
  laboral_rel?: InformacionLaboral | null;
  marketing_rel?: Marketing | null;
  companions?: Companion[];
  indicadores_gestion?: IndicadoresGestion | null;
  gestion_activa?: Gestion | null;
  gestiones?: Gestion[];
  interacciones?: Interaccion[];
}

export interface DashboardData {
  resumen: {
    total_leads: number;
    gestiones_abiertas: number;
    gestiones_ganadas: number;
    gestiones_perdidas: number;
    tasa_conversion_pct: number;
    leads_sin_contactar: number;
    leads_sin_seguimiento_48h: number;
    tiempo_promedio_primer_contacto_min: number | null;
    total_duplicados: number;
  };
  finanzas: {
    ventas_cerradas: number;
    ingresos_totales: number;
    total_recaudado: number;
    saldo_por_cobrar: number;
  };
  actividad_canales: {
    total_interacciones: number;
    llamadas: number;
    llamadas_efectivas: number;
    whatsapp: number;
    correos: number;
  };
  embudo_etapas: Array<{
    stage_id: number;
    nombre_fase: string;
    tipo: StageTipo;
    orden: number;
    cantidad: number;
    porcentaje: number;
    valor_estimado: number;
  }>;
  rendimiento_asesores: Array<{
    user_id: number;
    asesor: string;
    correo: string;
    leads_asignados: number;
    sin_contactar: number;
    gestiones_ganadas: number;
    tasa_conversion_pct: number;
    tiempo_promedio_respuesta_min: number | null;
    total_interacciones: number;
    llamadas_efectivas: number;
    whatsapp: number;
    monto_vendido: number;
    monto_recaudado: number;
  }>;
  atribucion_marketing: {
    por_campana: Array<{
      utm_campaign: string;
      total_leads: number;
      contactados: number;
      ganados: number;
      ingresos: number;
      tasa_conversion_pct: number;
    }>;
    por_fuente: Array<{
      fuente: string;
      total_leads: number;
      contactados: number;
      ganados: number;
      ingresos: number;
      tasa_conversion_pct: number;
    }>;
  };
}