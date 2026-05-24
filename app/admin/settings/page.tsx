'use client';
import { useState } from 'react';
import { Save, RotateCcw, Plus, Trash2, Eye, EyeOff, Palette, Layout, Star, Megaphone, ChevronDown, ChevronUp, Check } from 'lucide-react';
import Link from 'next/link';
import { useHomepageStore, type PromoBanner } from '@/lib/homepage-store';
import { products } from '@/lib/data';

const colorPresets = [
  { name: 'Biru (Default)', primary: '#2563EB', secondary: '#F5B800', accent: '#F97316' },
  { name: 'Hijau Segar', primary: '#16A34A', secondary: '#FCD34D', accent: '#F97316' },
  { name: 'Ungu Elegan', primary: '#7C3AED', secondary: '#F5B800', accent: '#EC4899' },
  { name: 'Merah Berani', primary: '#DC2626', secondary: '#FCD34D', accent: '#F97316' },
  { name: 'Teal Modern', primary: '#0891B2', secondary: '#F5B800', accent: '#F97316' },
];

const SectionCard = ({ title, icon: Icon, children, defaultOpen = true }: { title: string; icon: React.ElementType; children: React.ReactNode; defaultOpen?: boolean }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden', marginBottom: 16 }}>
      <button onClick={() => setOpen(!open)}
        style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'Work Sans', sans-serif" }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--blue-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon size={15} color="var(--blue)" />
          </div>
          <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 15, fontWeight: 700, color: 'var(--text)' }}>{title}</span>
        </div>
        {open ? <ChevronUp size={16} color="var(--text-muted)" /> : <ChevronDown size={16} color="var(--text-muted)" />}
      </button>
      {open && <div style={{ padding: '0 18px 18px', borderTop: '1px solid var(--border)' }}>{children}</div>}
    </div>
  );
};

export default function AdminSettingsPage() {
  const { content, updateContent, updateHero, updateTheme, addBanner, deleteBanner, toggleBanner, setFeaturedProducts, resetToDefault } = useHomepageStore();
  const [saved, setSaved] = useState(false);
  const [showBannerForm, setShowBannerForm] = useState(false);
  const [bannerForm, setBannerForm] = useState<Omit<PromoBanner, 'id'>>({
    title: '', subtitle: '', ctaText: 'Lihat Sekarang', ctaLink: '/products',
    bgColor: '#1E40AF', textColor: '#FFFFFF', active: true,
  });

  const inputStyle = {
    width: '100%', border: '1px solid var(--border)', borderRadius: 6,
    padding: '9px 12px', fontSize: 13, fontFamily: "'Work Sans', sans-serif",
    outline: 'none', background: 'white', color: 'var(--text)',
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const toggleProduct = (id: string) => {
    const current = content.featuredProductIds;
    if (current.includes(id)) {
      setFeaturedProducts(current.filter(p => p !== id));
    } else {
      setFeaturedProducts([...current, id]);
    }
  };

  const handleAddBanner = () => {
    if (!bannerForm.title) return;
    addBanner(bannerForm);
    setBannerForm({ title: '', subtitle: '', ctaText: 'Lihat Sekarang', ctaLink: '/products', bgColor: '#1E40AF', textColor: '#FFFFFF', active: true });
    setShowBannerForm(false);
  };

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Pengaturan Beranda</h1>
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Kelola tampilan dan konten halaman utama</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link href="/" target="_blank"
            style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'white', color: 'var(--blue)', border: '1px solid var(--blue)', borderRadius: 8, padding: '9px 14px', fontSize: 13, fontWeight: 600 }}>
            <Eye size={14} /> Preview
          </Link>
          <button onClick={() => { if (confirm('Reset semua pengaturan ke default?')) resetToDefault(); }}
            style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'white', color: 'var(--text-muted)', border: '1px solid var(--border)', borderRadius: 8, padding: '9px 14px', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: "'Work Sans', sans-serif" }}>
            <RotateCcw size={14} /> Reset
          </button>
          <button onClick={handleSave}
            style={{ display: 'flex', alignItems: 'center', gap: 6, background: saved ? 'var(--success)' : 'var(--blue)', color: 'white', border: 'none', borderRadius: 8, padding: '9px 18px', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: "'Work Sans', sans-serif", transition: 'background 0.3s' }}>
            {saved ? <><Check size={14} /> Tersimpan!</> : <><Save size={14} /> Simpan Semua</>}
          </button>
        </div>
      </div>

      {/* Live preview banner */}
      {content.announcementEnabled && (
        <div style={{ background: content.announcementColor, color: '#1E293B', padding: '8px 16px', borderRadius: 8, marginBottom: 16, fontSize: 13, fontWeight: 600, textAlign: 'center' }}>
          {content.announcementText}
        </div>
      )}

      {/* ─── SECTION: Announcement Bar ─── */}
      <SectionCard title="Bar Pengumuman" icon={Megaphone}>
        <div style={{ paddingTop: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ fontSize: 13, fontWeight: 600 }}>Aktifkan Bar Pengumuman</span>
            <div
              onClick={() => updateContent({ announcementEnabled: !content.announcementEnabled })}
              style={{ width: 44, height: 24, borderRadius: 12, background: content.announcementEnabled ? 'var(--blue)' : 'var(--border)', cursor: 'pointer', position: 'relative', transition: 'background 0.2s' }}>
              <div style={{ position: 'absolute', top: 3, left: content.announcementEnabled ? 23 : 3, width: 18, height: 18, borderRadius: '50%', background: 'white', transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
            </div>
          </div>
          {content.announcementEnabled && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Teks Pengumuman</label>
                <input style={inputStyle} value={content.announcementText}
                  onChange={e => updateContent({ announcementText: e.target.value })}
                  placeholder="🎉 Promo Hari Ini: Gratis ongkir..." />
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Warna Latar</label>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <input type="color" value={content.announcementColor} onChange={e => updateContent({ announcementColor: e.target.value })}
                      style={{ width: 36, height: 32, border: '1px solid var(--border)', borderRadius: 6, cursor: 'pointer', padding: 2 }} />
                    <input style={{ ...inputStyle, width: 100, fontFamily: 'monospace' }} value={content.announcementColor}
                      onChange={e => updateContent({ announcementColor: e.target.value })} />
                    <div style={{ width: 32, height: 32, borderRadius: 6, background: content.announcementColor, border: '1px solid var(--border)' }} />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </SectionCard>

      {/* ─── SECTION: Hero Section ─── */}
      <SectionCard title="Hero Section" icon={Layout}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingTop: 14 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Judul (Baris 1)</label>
              <input style={inputStyle} value={content.heroTitle} onChange={e => updateHero({ heroTitle: e.target.value })} placeholder="Belanja Apapun," />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Judul Highlight (Baris 2)</label>
              <input style={inputStyle} value={content.heroTitleHighlight} onChange={e => updateHero({ heroTitleHighlight: e.target.value })} placeholder="Semua Ada" />
            </div>
          </div>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Subjudul</label>
            <textarea style={{ ...inputStyle, height: 72, resize: 'vertical' }} value={content.heroSubtitle}
              onChange={e => updateHero({ heroSubtitle: e.target.value })} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Teks Badge</label>
              <input style={inputStyle} value={content.heroBadgeText} onChange={e => updateHero({ heroBadgeText: e.target.value })} placeholder="Flash Sale Setiap Hari!" />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Teks Tombol CTA</label>
              <input style={inputStyle} value={content.heroCtaText} onChange={e => updateHero({ heroCtaText: e.target.value })} placeholder="Mulai Belanja" />
            </div>
          </div>

          {/* Live preview */}
          <div style={{ background: 'linear-gradient(135deg, var(--blue-dark), var(--blue))', borderRadius: 8, padding: '20px 24px', marginTop: 4 }}>
            <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', marginBottom: 10, fontWeight: 600, textTransform: 'uppercase' }}>Preview Hero</p>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(245,184,0,0.2)', border: '1px solid rgba(245,184,0,0.4)', borderRadius: 20, padding: '4px 12px', marginBottom: 10 }}>
              <span style={{ fontSize: 11, color: '#F5B800', fontWeight: 600 }}>{content.heroBadgeText}</span>
            </div>
            <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 22, fontWeight: 800, color: 'white', lineHeight: 1.2 }}>
              {content.heroTitle}{' '}<span style={{ color: content.secondaryColor }}>{content.heroTitleHighlight}</span>
              <br />di OneShope
            </h2>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', margin: '8px 0 12px' }}>{content.heroSubtitle.slice(0, 80)}...</p>
            <div style={{ display: 'inline-block', background: content.accentColor, color: 'white', borderRadius: 6, padding: '8px 16px', fontSize: 13, fontWeight: 700 }}>
              {content.heroCtaText}
            </div>
          </div>
        </div>
      </SectionCard>

      {/* ─── SECTION: Warna Tema ─── */}
      <SectionCard title="Warna Tema" icon={Palette}>
        <div style={{ paddingTop: 14 }}>
          {/* Preset colors */}
          <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 10 }}>Preset Warna:</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
            {colorPresets.map((preset, i) => (
              <button key={i} onClick={() => updateTheme({ primaryColor: preset.primary, secondaryColor: preset.secondary, accentColor: preset.accent })}
                style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  border: content.primaryColor === preset.primary ? '2px solid var(--blue)' : '1px solid var(--border)',
                  borderRadius: 8, padding: '6px 12px', cursor: 'pointer', background: 'white',
                  fontFamily: "'Work Sans', sans-serif", fontSize: 12, fontWeight: 600,
                  boxShadow: content.primaryColor === preset.primary ? '0 0 0 3px var(--blue-light)' : 'none',
                }}>
                <div style={{ display: 'flex', gap: 2 }}>
                  <div style={{ width: 12, height: 12, borderRadius: 3, background: preset.primary }} />
                  <div style={{ width: 12, height: 12, borderRadius: 3, background: preset.secondary }} />
                  <div style={{ width: 12, height: 12, borderRadius: 3, background: preset.accent }} />
                </div>
                {preset.name}
              </button>
            ))}
          </div>

          {/* Manual color pickers */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {[
              { label: 'Warna Utama', key: 'primaryColor' as const },
              { label: 'Warna Sekunder', key: 'secondaryColor' as const },
              { label: 'Warna Aksen', key: 'accentColor' as const },
            ].map(({ label, key }) => (
              <div key={key}>
                <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>{label}</label>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <input type="color" value={content[key]}
                    onChange={e => updateTheme({ [key]: e.target.value } as Partial<Pick<typeof content, 'primaryColor' | 'secondaryColor' | 'accentColor'>>)}
                    style={{ width: 36, height: 32, border: '1px solid var(--border)', borderRadius: 6, cursor: 'pointer', padding: 2 }} />
                  <input style={{ ...inputStyle, fontFamily: 'monospace', fontSize: 12 }}
                    value={content[key]} onChange={e => updateTheme({ [key]: e.target.value } as Partial<Pick<typeof content, 'primaryColor' | 'secondaryColor' | 'accentColor'>>)} />
                </div>
                <div style={{ marginTop: 6, height: 6, borderRadius: 3, background: content[key] }} />
              </div>
            ))}
          </div>
        </div>
      </SectionCard>

      {/* ─── SECTION: Flash Sale ─── */}
      <SectionCard title="Flash Sale" icon={Star}>
        <div style={{ paddingTop: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ fontSize: 13, fontWeight: 600 }}>Tampilkan Section Flash Sale</span>
            <div onClick={() => updateContent({ flashSaleEnabled: !content.flashSaleEnabled })}
              style={{ width: 44, height: 24, borderRadius: 12, background: content.flashSaleEnabled ? 'var(--blue)' : 'var(--border)', cursor: 'pointer', position: 'relative', transition: 'background 0.2s' }}>
              <div style={{ position: 'absolute', top: 3, left: content.flashSaleEnabled ? 23 : 3, width: 18, height: 18, borderRadius: '50%', background: 'white', transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
            </div>
          </div>
          {content.flashSaleEnabled && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Judul Flash Sale</label>
                <input style={inputStyle} value={content.flashSaleTitle} onChange={e => updateContent({ flashSaleTitle: e.target.value })} />
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Countdown (teks)</label>
                <input style={inputStyle} value={content.flashSaleCountdown} onChange={e => updateContent({ flashSaleCountdown: e.target.value })} placeholder="12:34:56" />
              </div>
            </div>
          )}
        </div>
      </SectionCard>

      {/* ─── SECTION: Produk Unggulan ─── */}
      <SectionCard title="Produk Unggulan" icon={Star}>
        <div style={{ paddingTop: 14 }}>
          <div style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Judul Section</label>
            <input style={inputStyle} value={content.featuredSectionTitle} onChange={e => updateContent({ featuredSectionTitle: e.target.value })} />
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 10 }}>
            Pilih produk yang ditampilkan ({content.featuredProductIds.length} dipilih):
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 8, maxHeight: 320, overflowY: 'auto' }}>
            {products.map(p => {
              const selected = content.featuredProductIds.includes(p.id);
              return (
                <button key={p.id} onClick={() => toggleProduct(p.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    border: `2px solid ${selected ? 'var(--blue)' : 'var(--border)'}`,
                    borderRadius: 8, padding: '8px 10px', cursor: 'pointer',
                    background: selected ? 'var(--blue-light)' : 'white',
                    fontFamily: "'Work Sans', sans-serif", textAlign: 'left',
                    transition: 'all 0.15s',
                  }}>
                  <img src={p.image} alt={p.name} style={{ width: 36, height: 36, objectFit: 'cover', borderRadius: 4, flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 11, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: 'var(--text)' }}>{p.name}</p>
                    <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>{p.category}</p>
                  </div>
                  {selected && <Check size={14} color="var(--blue)" style={{ flexShrink: 0 }} />}
                </button>
              );
            })}
          </div>
        </div>
      </SectionCard>

      {/* ─── SECTION: Banner Promo ─── */}
      <SectionCard title="Banner Promo" icon={Megaphone}>
        <div style={{ paddingTop: 14 }}>
          {content.promoBanners.map(banner => (
            <div key={banner.id} style={{
              border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden',
              marginBottom: 10, opacity: banner.active ? 1 : 0.55,
            }}>
              {/* Preview */}
              <div style={{ background: banner.bgColor, padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <div>
                  <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, fontWeight: 700, color: banner.textColor, marginBottom: 2 }}>{banner.title}</p>
                  {banner.subtitle && <p style={{ fontSize: 11, color: banner.textColor, opacity: 0.8 }}>{banner.subtitle.slice(0, 60)}{banner.subtitle.length > 60 ? '...' : ''}</p>}
                </div>
                <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                  <button onClick={() => toggleBanner(banner.id)}
                    style={{ width: 30, height: 30, borderRadius: 6, background: 'rgba(255,255,255,0.2)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: banner.textColor }}>
                    {banner.active ? <Eye size={13} /> : <EyeOff size={13} />}
                  </button>
                  <button onClick={() => deleteBanner(banner.id)}
                    style={{ width: 30, height: 30, borderRadius: 6, background: 'rgba(255,255,255,0.2)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: banner.textColor }}>
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
              <div style={{ padding: '8px 16px', background: 'var(--bg)', display: 'flex', gap: 16, fontSize: 11, color: 'var(--text-muted)' }}>
                <span>CTA: <strong>{banner.ctaText}</strong></span>
                <span>Link: <strong>{banner.ctaLink}</strong></span>
                <span style={{ color: banner.active ? 'var(--success)' : 'var(--text-muted)' }}>{banner.active ? '● Aktif' : '○ Nonaktif'}</span>
              </div>
            </div>
          ))}

          {/* Add Banner Form */}
          {showBannerForm ? (
            <div style={{ border: '2px dashed var(--blue)', borderRadius: 8, padding: 16, background: 'var(--blue-light)' }}>
              <p style={{ fontSize: 13, fontWeight: 700, marginBottom: 12, color: 'var(--blue)' }}>Banner Baru</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <input style={inputStyle} placeholder="Judul banner *" value={bannerForm.title} onChange={e => setBannerForm({ ...bannerForm, title: e.target.value })} />
                <input style={inputStyle} placeholder="Subjudul (opsional)" value={bannerForm.subtitle} onChange={e => setBannerForm({ ...bannerForm, subtitle: e.target.value })} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <input style={inputStyle} placeholder="Teks tombol" value={bannerForm.ctaText} onChange={e => setBannerForm({ ...bannerForm, ctaText: e.target.value })} />
                  <input style={inputStyle} placeholder="Link tujuan" value={bannerForm.ctaLink} onChange={e => setBannerForm({ ...bannerForm, ctaLink: e.target.value })} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <label style={{ fontSize: 12, color: 'var(--text-muted)', flexShrink: 0 }}>Bg:</label>
                    <input type="color" value={bannerForm.bgColor} onChange={e => setBannerForm({ ...bannerForm, bgColor: e.target.value })}
                      style={{ width: 36, height: 32, border: '1px solid var(--border)', borderRadius: 4, cursor: 'pointer', padding: 2 }} />
                    <input style={{ ...inputStyle, fontFamily: 'monospace', fontSize: 12 }} value={bannerForm.bgColor} onChange={e => setBannerForm({ ...bannerForm, bgColor: e.target.value })} />
                  </div>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <label style={{ fontSize: 12, color: 'var(--text-muted)', flexShrink: 0 }}>Teks:</label>
                    <input type="color" value={bannerForm.textColor} onChange={e => setBannerForm({ ...bannerForm, textColor: e.target.value })}
                      style={{ width: 36, height: 32, border: '1px solid var(--border)', borderRadius: 4, cursor: 'pointer', padding: 2 }} />
                    <input style={{ ...inputStyle, fontFamily: 'monospace', fontSize: 12 }} value={bannerForm.textColor} onChange={e => setBannerForm({ ...bannerForm, textColor: e.target.value })} />
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                <button onClick={() => setShowBannerForm(false)}
                  style={{ flex: 1, border: '1px solid var(--border)', borderRadius: 6, padding: '8px', cursor: 'pointer', background: 'white', fontSize: 13, fontFamily: "'Work Sans', sans-serif" }}>Batal</button>
                <button onClick={handleAddBanner}
                  style={{ flex: 2, background: 'var(--blue)', color: 'white', border: 'none', borderRadius: 6, padding: '8px', cursor: 'pointer', fontSize: 13, fontWeight: 700, fontFamily: "'Work Sans', sans-serif" }}>Tambah Banner</button>
              </div>
            </div>
          ) : (
            <button onClick={() => setShowBannerForm(true)}
              style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'white', color: 'var(--blue)', border: '2px dashed var(--blue)', borderRadius: 8, padding: '10px 16px', width: '100%', justifyContent: 'center', cursor: 'pointer', fontSize: 13, fontWeight: 600, fontFamily: "'Work Sans', sans-serif", marginTop: content.promoBanners.length > 0 ? 4 : 0 }}>
              <Plus size={15} /> Tambah Banner Promo
            </button>
          )}
        </div>
      </SectionCard>

      {/* Bottom save */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, paddingTop: 8 }}>
        <button onClick={handleSave}
          style={{ display: 'flex', alignItems: 'center', gap: 6, background: saved ? 'var(--success)' : 'var(--blue)', color: 'white', border: 'none', borderRadius: 8, padding: '12px 24px', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: "'Work Sans', sans-serif", transition: 'background 0.3s' }}>
          {saved ? <><Check size={15} /> Perubahan Tersimpan!</> : <><Save size={15} /> Simpan Semua Perubahan</>}
        </button>
      </div>
    </div>
  );
}

