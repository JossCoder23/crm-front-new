import { createContext, useContext, useState, type ReactNode } from 'react';
import { authService } from '../services/auth.service';
import type { UserSession } from '../types/crm.types';

interface AuthContextType {
  token: string | null;
  user: UserSession | null;
  isAuthenticated: boolean;
  activeTenantId: number | null;
  canSwitchTenant: boolean;
  isAdmin: boolean;
  hasPermission: (key: string) => boolean;
  selectTenant: (tenantId: number | null) => void;
  login: (correo: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem('crm_token'),
  );
  const [user, setUser] = useState<UserSession | null>(() => {
    const saved = localStorage.getItem('crm_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [activeTenantId, setActiveTenantId] = useState<number | null>(() => {
    const saved = localStorage.getItem('crm_active_tenant_id');
    if (saved) return Number(saved);
    const savedUser = localStorage.getItem('crm_user');
    return savedUser ? JSON.parse(savedUser).tenantId : null;
  });

  const roleNorm = user?.rol?.toLowerCase() || '';
  const canSwitchTenant =
    roleNorm === 'superadmin' || roleNorm === 'admin_agency';
  const isAdmin =
    canSwitchTenant || roleNorm === 'admin' || roleNorm === 'supervisor';

  const hasPermission = (key: string): boolean => {
    if (roleNorm === 'superadmin') return true;
    if (user?.permisos?.all === true) return true;
    return user?.permisos?.[key] === true;
  };

  const selectTenant = (tenantId: number | null) => {
    if (!canSwitchTenant) return;
    if (!tenantId || tenantId === user?.tenantId) {
      localStorage.removeItem('crm_active_tenant_id');
      setActiveTenantId(user?.tenantId ?? null);
    } else {
      localStorage.setItem('crm_active_tenant_id', String(tenantId));
      setActiveTenantId(tenantId);
    }
  };

  const login = async (correo: string, password: string) => {
    const res = await authService.login(correo, password);
    localStorage.setItem('crm_token', res.access_token);
    localStorage.removeItem('crm_active_tenant_id');
    setToken(res.access_token);

    if (res.user) {
      localStorage.setItem('crm_user', JSON.stringify(res.user));
      setUser(res.user);
      setActiveTenantId(res.user.tenantId);
    }
  };

  const logout = () => {
    localStorage.removeItem('crm_token');
    localStorage.removeItem('crm_user');
    localStorage.removeItem('crm_active_tenant_id');
    setToken(null);
    setUser(null);
    setActiveTenantId(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isAuthenticated: !!token,
        activeTenantId,
        canSwitchTenant,
        isAdmin,
        hasPermission,
        selectTenant,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth debe usarse dentro de AuthProvider');
  return context;
}