import axiosClient from '../api/axiosClient';
import type { LoginResponse } from '../types/crm.types';

export const authService = {
  async login(correo: string, password: string): Promise<LoginResponse> {
    const { data } = await axiosClient.post<LoginResponse>('/auth/login', {
      correo,
      password,
    });
    return data;
  },

  async getMe() {
    const { data } = await axiosClient.get('/auth/me');
    return data;
  },
};