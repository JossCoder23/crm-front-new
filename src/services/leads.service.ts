import axiosClient from '../api/axiosClient';
import type { Companion, Lead } from '../types/crm.types';

export interface LeadFilters {
  stage_id?: number;
  user_id?: number;
  estado?: string;
  search?: string;
}

export const leadsService = {
  async getAll(filters?: LeadFilters): Promise<Lead[]> {
    const { data } = await axiosClient.get<Lead[]>('/leads', {
      params: filters,
    });
    return data;
  },

  async getById(id: number): Promise<Lead> {
    const { data } = await axiosClient.get<Lead>(`/leads/${id}`);
    return data;
  },

  async update(id: number, payload: Record<string, any>): Promise<Lead> {
    const { data } = await axiosClient.patch<Lead>(`/leads/${id}`, payload);
    return data;
  },

  async remove(id: number): Promise<void> {
    await axiosClient.delete(`/leads/${id}`);
  },

  async addCompanion(
    leadId: number,
    payload: Omit<Companion, 'id' | 'lead_id'>,
  ): Promise<Companion> {
    const { data } = await axiosClient.post<Companion>(
      `/leads/${leadId}/companions`,
      payload,
    );
    return data;
  },

  async removeCompanion(leadId: number, companionId: number): Promise<void> {
    await axiosClient.delete(`/leads/${leadId}/companions/${companionId}`);
  },
};