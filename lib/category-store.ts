'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type CategoryItem = {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  count: number;
};

const defaultCategories: CategoryItem[] = [
  { id: 'elektronik', name: 'Elektronik', icon: 'Cpu', color: '#2563EB', description: 'Gadget, smartphone, laptop, dan perangkat elektronik lainnya', count: 8 },
  { id: 'fashion', name: 'Fashion', icon: 'Shirt', color: '#8B5CF6', description: 'Pakaian, sepatu, aksesori, dan fashion terkini', count: 6 },
  { id: 'rumah-dapur', name: 'Rumah & Dapur', icon: 'Home', color: '#16A34A', description: 'Peralatan rumah tangga dan perlengkapan dapur', count: 4 },
  { id: 'olahraga', name: 'Olahraga', icon: 'Dumbbell', color: '#F97316', description: 'Peralatan olahraga, fitness, dan outdoor', count: 3 },
  { id: 'kecantikan', name: 'Kecantikan', icon: 'Sparkles', color: '#EC4899', description: 'Skincare, makeup, dan produk kecantikan', count: 2 },
  { id: 'mainan', name: 'Mainan', icon: 'Gamepad2', color: '#F5B800', description: 'Mainan anak, edukatif, dan koleksi', count: 1 },
];

const iconOptions = [
  'Cpu', 'Shirt', 'Home', 'Dumbbell', 'Sparkles', 'Gamepad2', 'ShoppingBag',
  'Book', 'Music', 'Camera', 'Car', 'Bike', 'Utensils', 'Heart', 'Star',
  'Laptop', 'Phone', 'Watch', 'Glasses', 'Package', 'Gift', 'Tag',
];

export { iconOptions };

type CategoryStore = {
  categories: CategoryItem[];
  addCategory: (cat: Omit<CategoryItem, 'id' | 'count'>) => void;
  updateCategory: (id: string, updates: Partial<CategoryItem>) => void;
  deleteCategory: (id: string) => void;
  getCategoryById: (id: string) => CategoryItem | undefined;
};

export const useCategoryStore = create<CategoryStore>()(
  persist(
    (set, get) => ({
      categories: defaultCategories,
      addCategory: (cat) => {
        const id = cat.name.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').trim();
        const newCat: CategoryItem = { ...cat, id: `cat-${Date.now()}-${id}`, count: 0 };
        set((state) => ({ categories: [...state.categories, newCat] }));
      },
      updateCategory: (id, updates) => {
        set((state) => ({
          categories: state.categories.map((c) => c.id === id ? { ...c, ...updates } : c),
        }));
      },
      deleteCategory: (id) => {
        set((state) => ({ categories: state.categories.filter((c) => c.id !== id) }));
      },
      getCategoryById: (id) => get().categories.find((c) => c.id === id),
    }),
    { name: 'oneshope-categories' }
  )
);

