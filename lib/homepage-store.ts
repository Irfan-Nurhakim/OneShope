'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type PromoBanner = {
  id: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  bgColor: string;
  textColor: string;
  active: boolean;
};

export type HomepageContent = {
  // Hero Section
  heroTitle: string;
  heroTitleHighlight: string;
  heroSubtitle: string;
  heroCtaText: string;
  heroCtaLink: string;
  heroBadgeText: string;

  // Theme
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;

  // Featured Section
  featuredSectionTitle: string;
  featuredProductIds: string[]; // IDs of products to feature

  // Flash Sale
  flashSaleEnabled: boolean;
  flashSaleTitle: string;
  flashSaleCountdown: string;

  // Promo Banners
  promoBanners: PromoBanner[];

  // Announcement Bar
  announcementEnabled: boolean;
  announcementText: string;
  announcementColor: string;
};

const defaultContent: HomepageContent = {
  heroTitle: 'Belanja Apapun,',
  heroTitleHighlight: 'Semua Ada',
  heroSubtitle: 'Temukan jutaan produk terbaik dari ribuan penjual terpercaya. Harga terbaik, pengiriman cepat, dan berbelanja dengan aman.',
  heroCtaText: 'Mulai Belanja',
  heroCtaLink: '/products',
  heroBadgeText: 'Flash Sale Setiap Hari!',

  primaryColor: '#2563EB',
  secondaryColor: '#F5B800',
  accentColor: '#F97316',

  featuredSectionTitle: 'Produk Pilihan',
  featuredProductIds: ['p001', 'p002', 'p003', 'p004', 'p005', 'p006', 'p007', 'p008'],

  flashSaleEnabled: true,
  flashSaleTitle: 'Flash Sale',
  flashSaleCountdown: '12:34:56',

  promoBanners: [
    ],

  announcementEnabled: false,
  announcementText: '🎉 Promo Hari Ini: Gratis ongkir untuk semua pesanan di atas Rp 100.000!',
  announcementColor: '#F5B800',
};

type HomepageStore = {
  content: HomepageContent;
  updateContent: (updates: Partial<HomepageContent>) => void;
  updateHero: (hero: Partial<Pick<HomepageContent, 'heroTitle' | 'heroTitleHighlight' | 'heroSubtitle' | 'heroCtaText' | 'heroBadgeText'>>) => void;
  updateTheme: (theme: Partial<Pick<HomepageContent, 'primaryColor' | 'secondaryColor' | 'accentColor'>>) => void;
  addBanner: (banner: Omit<PromoBanner, 'id'>) => void;
  updateBanner: (id: string, updates: Partial<PromoBanner>) => void;
  deleteBanner: (id: string) => void;
  toggleBanner: (id: string) => void;
  setFeaturedProducts: (ids: string[]) => void;
  resetToDefault: () => void;
};

export const useHomepageStore = create<HomepageStore>()(
  persist(
    (set) => ({
      content: defaultContent,

      updateContent: (updates) =>
        set((state) => ({ content: { ...state.content, ...updates } })),

      updateHero: (hero) =>
        set((state) => ({ content: { ...state.content, ...hero } })),

      updateTheme: (theme) =>
        set((state) => ({ content: { ...state.content, ...theme } })),

      addBanner: (banner) =>
        set((state) => ({
          content: {
            ...state.content,
            promoBanners: [
              ...state.content.promoBanners,
              { ...banner, id: `b-${Date.now()}` },
            ],
          },
        })),

      updateBanner: (id, updates) =>
        set((state) => ({
          content: {
            ...state.content,
            promoBanners: state.content.promoBanners.map((b) =>
              b.id === id ? { ...b, ...updates } : b
            ),
          },
        })),

      deleteBanner: (id) =>
        set((state) => ({
          content: {
            ...state.content,
            promoBanners: state.content.promoBanners.filter((b) => b.id !== id),
          },
        })),

      toggleBanner: (id) =>
        set((state) => ({
          content: {
            ...state.content,
            promoBanners: state.content.promoBanners.map((b) =>
              b.id === id ? { ...b, active: !b.active } : b
            ),
          },
        })),

      setFeaturedProducts: (ids) =>
        set((state) => ({
          content: { ...state.content, featuredProductIds: ids },
        })),

      resetToDefault: () => set({ content: defaultContent }),
    }),
    { name: 'oneshope-homepage' }
  )
);

