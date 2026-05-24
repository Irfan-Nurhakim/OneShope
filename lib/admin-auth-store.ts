'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: 'superadmin' | 'admin' | 'editor';
  avatar: string;
};

type AdminAuthStore = {
  admin: AdminUser | null;
  isAdminLoggedIn: boolean;
  adminLogin: (email: string, password: string) => { success: boolean; message: string };
  adminLogout: () => void;
};

// Admin credentials database
const adminAccounts: (AdminUser & { password: string })[] = [
  {
    id: 'a001',
    name: 'Super Admin',
    email: 'admin@oneshope.id',
    password: 'admin123',
    role: 'superadmin',
    avatar: 'SA',
  },
  {
    id: 'a002',
    name: 'Manajer Toko',
    email: 'manager@oneshope.id',
    password: 'manager123',
    role: 'admin',
    avatar: 'MT',
  },
];

export const useAdminAuthStore = create<AdminAuthStore>()(
  persist(
    (set) => ({
      admin: null,
      isAdminLoggedIn: false,

      adminLogin: (email, password) => {
        const account = adminAccounts.find(
          (a) => a.email.toLowerCase() === email.toLowerCase() && a.password === password
        );
        if (account) {
          const { password, ...adminData } = account;
          set({ admin: adminData, isAdminLoggedIn: true });
          return { success: true, message: `Selamat datang, ${adminData.name}!` };
        }
        return { success: false, message: 'Email atau password admin salah.' };
      },

      adminLogout: () => set({ admin: null, isAdminLoggedIn: false }),
    }),
    { name: 'oneshope-admin-auth' }
  )
);

