import axiosClient from '../api/axiosClient';
import type {
  ApiKeyItem,
  Comercial,
  DashboardData,
  Gestion,
  Interaccion,
  RoleItem,
  Stage,
  Tenant,
  UserItem,
  Venta,
} from '../types/crm.types';

export const crmService = {
  // --- Tenants & API Keys ---
  async getTenants(): Promise<Tenant[]> {
    const { data } = await axiosClient.get<Tenant[]>('/tenants');
    return data;
  },
  async getCurrentTenant(): Promise<Tenant> {
    const { data } = await axiosClient.get<Tenant>('/tenants/current');
    return data;
  },
  async createTenant(payload: Partial<Tenant>) {
    const { data } = await axiosClient.post('/tenants', payload);
    return data;
  },
  async getApiKeys(): Promise<ApiKeyItem[]> {
    const { data } = await axiosClient.get<ApiKeyItem[]>('/api-keys');
    return data;
  },
  async createApiKey(allowed_ips: string[] = []) {
    const { data } = await axiosClient.post('/api-keys', { allowed_ips });
    return data;
  },
  async toggleApiKey(id: number) {
    const { data } = await axiosClient.patch(`/api-keys/${id}/toggle`);
    return data;
  },

  // --- Roles & Usuarios ---
  async getRoles(): Promise<RoleItem[]> {
    const { data } = await axiosClient.get<RoleItem[]>('/roles');
    return data;
  },
  async createRole(payload: {
    nombre_rol: string;
    permisos?: Record<string, any>;
  }): Promise<RoleItem> {
    const { data } = await axiosClient.post<RoleItem>('/roles', payload);
    return data;
  },
  async getUsers(): Promise<UserItem[]> {
    const { data } = await axiosClient.get<UserItem[]>('/users');
    return data;
  },
  async createUser(payload: Record<string, any>): Promise<UserItem> {
    const { data } = await axiosClient.post<UserItem>('/users', payload);
    return data;
  },
  async updateUser(id: number, payload: Record<string, any>): Promise<UserItem> {
    const { data } = await axiosClient.patch<UserItem>(`/users/${id}`, payload);
    return data;
  },

  // --- Catálogos: Stages & Comerciales ---
  async getStages(): Promise<Stage[]> {
    const { data } = await axiosClient.get<Stage[]>('/stages');
    return data;
  },
  async createStage(payload: Omit<Stage, 'id' | 'tenant_id'>): Promise<Stage> {
    const { data } = await axiosClient.post<Stage>('/stages', payload);
    return data;
  },
  async updateStage(id: number, payload: Partial<Stage>): Promise<Stage> {
    const { data } = await axiosClient.patch<Stage>(`/stages/${id}`, payload);
    return data;
  },
  async removeStage(id: number): Promise<void> {
    await axiosClient.delete(`/stages/${id}`);
  },
  async getComerciales(soloActivos = false): Promise<Comercial[]> {
    const { data } = await axiosClient.get<Comercial[]>('/comerciales', {
      params: soloActivos ? { activo: 'true' } : undefined,
    });
    return data;
  },
  async createComercial(
    payload: Omit<Comercial, 'id' | 'tenant_id'>,
  ): Promise<Comercial> {
    const { data } = await axiosClient.post<Comercial>('/comerciales', payload);
    return data;
  },
  async updateComercial(
    id: number,
    payload: Partial<Comercial>,
  ): Promise<Comercial> {
    const { data } = await axiosClient.patch<Comercial>(
      `/comerciales/${id}`,
      payload,
    );
    return data;
  },

  // --- Gestiones (Embudo & Reasignación) ---
  async getGestiones(params?: {
    stage_id?: number;
    user_id?: number;
    comercial_id?: number;
    estado?: string;
  }): Promise<Gestion[]> {
    const { data } = await axiosClient.get<Gestion[]>('/gestiones', { params });
    return data;
  },
  async updateGestion(
    id: number,
    payload: Record<string, any>,
  ): Promise<Gestion> {
    const { data } = await axiosClient.patch<Gestion>(
      `/gestiones/${id}`,
      payload,
    );
    return data;
  },
  async reassignBulk(payload: {
    gestion_ids: number[];
    nuevo_user_id: number;
    motivo?: string;
  }) {
    const { data } = await axiosClient.post(
      '/gestiones/reasignar-masivo',
      payload,
    );
    return data;
  },

  // --- Interacciones ---
  async getInteracciones(params?: {
    lead_id?: number;
    gestion_id?: number;
  }): Promise<Interaccion[]> {
    const { data } = await axiosClient.get<Interaccion[]>('/interacciones', {
      params,
    });
    return data;
  },
  async createInteraccion(payload: {
    lead_id: number;
    gestion_id?: number;
    tipo_interaccion: string;
    comentarios_texto?: string;
    duracion?: number;
    fecha_promesa_pago?: string;
  }) {
    const { data } = await axiosClient.post('/interacciones', payload);
    return data;
  },

  // --- Ventas & Pagos ---
  async getVentas(params?: Record<string, any>): Promise<Venta[]> {
    const { data } = await axiosClient.get<Venta[]>('/ventas', { params });
    return data;
  },
  async getCalendarioVentas(desde?: string, hasta?: string) {
    const { data } = await axiosClient.get('/ventas/calendario', {
      params: { desde, hasta },
    });
    return data;
  },
  async createVenta(payload: {
    gestion_id: number;
    cantidad_personas_final?: number;
    precio_unitario?: number;
    descuento?: number;
    fecha_inicio?: string;
    fecha_fin?: string;
  }): Promise<Venta> {
    const { data } = await axiosClient.post<Venta>('/ventas', payload);
    return data;
  },
  async addPago(
    ventaId: number,
    payload: {
      monto_pagado: number;
      concepto: string;
      metodo_pago: string;
      fecha_pago?: string;
      comprobante_url?: string;
    },
  ): Promise<Venta> {
    const { data } = await axiosClient.post<Venta>(
      `/ventas/${ventaId}/pagos`,
      payload,
    );
    return data;
  },

  // --- Indicadores & SLA ---
  async getDashboard(params?: {
    desde?: string;
    hasta?: string;
    comercial_id?: number;
    user_id?: number;
  }): Promise<DashboardData> {
    const { data } = await axiosClient.get<DashboardData>(
      '/indicadores/dashboard',
      { params },
    );
    return data;
  },
  async getAlertasSla(horas = 24) {
    const { data } = await axiosClient.get('/indicadores/alertas-sla', {
      params: { horas },
    });
    return data;
  },
};