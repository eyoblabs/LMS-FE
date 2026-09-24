import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import {
  PermissionDefinition,
  PermissionStats,
  PermissionModule,
  SystemRole,
} from '@/types/admin/permissions';

interface PermissionsResponse {
  permissions: PermissionDefinition[];
  roleCounts: Record<SystemRole, number>;
  stats: PermissionStats;
}

interface AdminPermissionsState {
  permissions: PermissionDefinition[];
  stats: PermissionStats | null;
  roleCounts: Record<SystemRole, number>;
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  moduleFilter: PermissionModule | 'All';
  roleFilter: SystemRole | 'all';
  selectedPermission: PermissionDefinition | null;
  isDrawerOpen: boolean;

  fetchPermissions: () => Promise<void>;
  setSearchQuery: (query: string) => void;
  setModuleFilter: (module: PermissionModule | 'All') => void;
  setRoleFilter: (role: SystemRole | 'all') => void;
  openDrawer: (perm: PermissionDefinition) => void;
  closeDrawer: () => void;
}

export const useAdminPermissionsStore = create<AdminPermissionsState>()(
  devtools((set) => ({
    permissions: [],
    stats: null,
    roleCounts: { admin: 0, committee: 0, teacher: 0, student: 0 },
    isLoading: false,
    error: null,
    searchQuery: '',
    moduleFilter: 'All',
    roleFilter: 'all',
    selectedPermission: null,
    isDrawerOpen: false,

    fetchPermissions: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<PermissionsResponse>('/api/admin/permissions');
        set({
          permissions: res.data.permissions || [],
          roleCounts: res.data.roleCounts || { admin: 0, committee: 0, teacher: 0, student: 0 },
          stats: res.data.stats || null,
          isLoading: false,
        });
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Failed to fetch platform permissions';
        set({ error: msg, isLoading: false });
      }
    },

    setSearchQuery: (searchQuery) => set({ searchQuery }),
    setModuleFilter: (moduleFilter) => set({ moduleFilter }),
    setRoleFilter: (roleFilter) => set({ roleFilter }),
    openDrawer: (selectedPermission) => set({ selectedPermission, isDrawerOpen: true }),
    closeDrawer: () => set({ selectedPermission: null, isDrawerOpen: false }),
  }))
);
