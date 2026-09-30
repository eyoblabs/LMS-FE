import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { CustomRole, CustomRoleFormData } from '@/components/dashboard/admin/views/roles/custom/customRolesTypes';

interface AdminCustomRolesState {
  customRoles: CustomRole[];
  isLoading: boolean;
  error: string | null;

  fetchCustomRoles: () => Promise<void>;
  createCustomRole: (data: CustomRoleFormData) => Promise<boolean>;
  updateCustomRole: (id: string, data: Partial<CustomRoleFormData>) => Promise<boolean>;
  deleteCustomRole: (id: string) => Promise<boolean>;
  duplicateCustomRole: (role: CustomRole) => Promise<boolean>;
}

export const useAdminCustomRolesStore = create<AdminCustomRolesState>()(
  devtools((set, get) => ({
    customRoles: [],
    isLoading: false,
    error: null,

    fetchCustomRoles: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<{ results: CustomRole[] }>('/api/admin/roles');
        set({ customRoles: res.data.results || [], isLoading: false });
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Failed to fetch custom roles';
        set({ error: msg, isLoading: false });
      }
    },

    createCustomRole: async (data: CustomRoleFormData) => {
      try {
        const res = await axiosInstance.post<CustomRole>('/api/admin/roles', data);
        set((state) => ({ customRoles: [res.data, ...state.customRoles] }));
        return true;
      } catch (err: unknown) {
        console.error('Failed to create custom role:', err);
        return false;
      }
    },

    updateCustomRole: async (id: string, data: Partial<CustomRoleFormData>) => {
      try {
        const res = await axiosInstance.patch<CustomRole>(`/api/admin/roles/${id}`, data);
        set((state) => ({
          customRoles: state.customRoles.map((r) => (r.id === id ? { ...r, ...res.data } : r)),
        }));
        return true;
      } catch (err: unknown) {
        console.error('Failed to update custom role:', err);
        return false;
      }
    },

    deleteCustomRole: async (id: string) => {
      try {
        await axiosInstance.delete(`/api/admin/roles/${id}`);
        set((state) => ({ customRoles: state.customRoles.filter((r) => r.id !== id) }));
        return true;
      } catch (err: unknown) {
        console.error('Failed to delete custom role:', err);
        return false;
      }
    },

    duplicateCustomRole: async (role: CustomRole) => {
      const dupData: CustomRoleFormData = {
        name: `${role.name} (Copy)`,
        description: role.description,
        baseRole: role.baseRole,
        permissionIds: [...role.permissionIds],
      };
      return get().createCustomRole(dupData);
    },
  }))
);
