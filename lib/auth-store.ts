'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  avatar: string; // initials e.g. "AB"
  joinDate: string;
};

type AuthStore = {
  user: AuthUser | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => { success: boolean; message: string };
  register: (name: string, email: string, password: string) => { success: boolean; message: string };
  logout: () => void;
  updateProfile: (updates: Partial<AuthUser>) => void;
  resetPassword: (email: string, newPassword: string) => { success: boolean; message: string };
};

// Mock users database
const mockUsers: (AuthUser & { password: string })[] = [
  {
    id: 'u001',
    name: 'Rina Wulandari',
    email: 'rina@email.com',
    password: 'password123',
    phone: '081234567890',
    address: 'Jl. Sudirman No. 45, Jakarta Pusat 10220',
    avatar: 'RW',
    joinDate: '2024-03-15',
  },
  {
    id: 'u002',
    name: 'Demo User',
    email: 'demo@oneshope.id',
    password: 'demo123',
    phone: '085999888777',
    address: 'Jl. Merdeka No. 1, Jakarta',
    avatar: 'DU',
    joinDate: new Date().toISOString().split('T')[0],
  },
];

// In-memory registered users (added via register)
let registeredUsers: (AuthUser & { password: string })[] = [];

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isLoggedIn: false,

      login: (email, password) => {
        const allUsers = [...mockUsers, ...registeredUsers];
        const user = allUsers.find(
          (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
        );
        if (user) {
          const { password: _, ...userData } = user;
          set({ user: userData, isLoggedIn: true });
          return { success: true, message: `Selamat datang, ${userData.name}!` };
        }
        return { success: false, message: 'Email atau password salah.' };
      },

      register: (name, email, password) => {
        const allUsers = [...mockUsers, ...registeredUsers];
        if (allUsers.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
          return { success: false, message: 'Email sudah terdaftar.' };
        }
        const initials = name
          .split(' ')
          .map((w) => w[0]?.toUpperCase() || '')
          .slice(0, 2)
          .join('');
        const newUser: AuthUser & { password: string } = {
          id: `u-${Date.now()}`,
          name,
          email,
          password,
          phone: '',
          address: '',
          avatar: initials,
          joinDate: new Date().toISOString().split('T')[0],
        };
        registeredUsers = [...registeredUsers, newUser];
        const { password: _, ...userData } = newUser;
        set({ user: userData, isLoggedIn: true });
        return { success: true, message: `Akun berhasil dibuat! Selamat datang, ${name}!` };
      },

      logout: () => set({ user: null, isLoggedIn: false }),

      resetPassword: (email: string, newPassword: string) => {
        const allUsers = [...mockUsers, ...registeredUsers];
        const found = allUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
        if (!found) return { success: false, message: 'Email tidak ditemukan.' };
        if (newPassword.length < 6) return { success: false, message: 'Password minimal 6 karakter.' };
        // Update password in registeredUsers or mock (mock only lasts session)
        const idx = registeredUsers.findIndex(u => u.email.toLowerCase() === email.toLowerCase());
        if (idx >= 0) registeredUsers[idx].password = newPassword;
        else { const mu = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase()); if (mu) mu.password = newPassword; }
        return { success: true, message: 'Password berhasil direset! Silakan login.' };
      },

      updateProfile: (updates) => {
        const currentUser = get().user;
        if (!currentUser) return;
        const initials = (updates.name || currentUser.name)
          .split(' ')
          .map((w: string) => w[0]?.toUpperCase() || '')
          .slice(0, 2)
          .join('');
        set({ user: { ...currentUser, ...updates, avatar: initials } });
      },
    }),
    { name: 'oneshope-auth' }
  )
);



