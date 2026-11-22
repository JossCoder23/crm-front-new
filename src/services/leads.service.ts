import axiosClient from '../api/axiosClient';
import type { Lead } from '../types/crm.types';

export const leadsService = {
  async getAll(): Promise<Lead[]> {
    const { data } = await axiosClient.get<Lead[]>('/leads');
    return data;
  },

  async remove(id: number): Promise<void> {
    await axiosClient.delete(`/leads/${id}`);
  },
};