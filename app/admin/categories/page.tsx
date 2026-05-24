'use client';
import { useState } from 'react';
import { Plus, Edit2, Trash2, X, Tag, Palette } from 'lucide-react';
import { useCategoryStore, iconOptions, type CategoryItem } from '@/lib/category-store';

const colorPresets = [
  '#2563EB', '#8B5CF6', '#16A34A', '#F97316', '#EC4899', '#F5B800',
  '#DC2626', '#0891B2', '#7C3AED', '#059669', '#D97706', '#DB2777',
];

export default function AdminCategoriesPage() {
  const { categories, addCategory, updateCategory, deleteCategory } = useCategoryStore();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<CategoryItem | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '', icon: 'Tag', color: '#2563EB', description: ''
  });

  const inputStyle = {
    width: '100%', border: '1px solid var(--border)', borderRadius: 6,
    padding: '9px 12px', fontSize: 13, fontFamily: "'Work Sans', sans-serif",
    outline: 'none', background: 'white', color: 'var(--text)'
  };

  const openAdd = () => {
    setEditing(null);
    setForm({ name: '', icon: 'Tag', color: '#2563EB', description: '' });
    setShowModal(true);
  };

  const openEdit = (cat: CategoryItem) => {
    setEditing(cat);
    setForm({ name: cat.name, icon: cat.icon, color: cat.color, description: cat.description });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name.trim()) return;
    if (editing) {
      updateCategory(editing.id, form);
    } else {
      addCategory(form);
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    deleteCategory(id);
    setDeleteId(null);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Manajemen Kategori</h1>
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>{categories.length} kategori terdaftar</p>
        </div>
        <button onClick={openAdd}
          style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--blue)', color: 'white', border: 'none', borderRadius: 8, padding: '10px 18px', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: "'Work Sans', sans-serif" }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
          <Plus size={16} /> Tambah Kategori
        </button>
      </div>

      {/* Category Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
        {categories.map(cat => (
          <div key={cat.id} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden', transition: 'box-shadow 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.08)')}
            onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}>
            {/* Color banner */}
            <div style={{ height: 6, background: cat.color }} />
            <div style={{ padding: 16 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 10, background: `${cat.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Tag size={20} color={cat.color} />
                  </div>
                  <div>
                    <p style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)', marginBottom: 2 }}>{cat.name}</p>
                    <span style={{ fontSize: 11, background: `${cat.color}15`, color: cat.color, padding: '2px 8px', borderRadius: 4, fontWeight: 600 }}>{cat.count} produk</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button onClick={() => openEdit(cat)}
                    style={{ width: 32, height: 32, borderRadius: 6, background: 'var(--blue-light)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--blue)' }}>
                    <Edit2 size={14} />
                  </button>
                  <button onClick={() => setDeleteId(cat.id)}
                    style={{ width: 32, height: 32, borderRadius: 6, background: 'var(--error-light)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--error)' }}>
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              {cat.description && (
                <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5 }}>{cat.description}</p>
              )}
              <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: cat.color, flexShrink: 0 }} />
                <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'monospace' }}>{cat.color}</span>
                <span style={{ fontSize: 11, color: 'var(--text-light)', marginLeft: 4 }}>• Ikon: {cat.icon}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 16 }}>
          <div style={{ background: 'white', borderRadius: 12, padding: 24, width: '100%', maxWidth: 460, boxShadow: '0 20px 60px rgba(0,0,0,0.2)', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 18, fontWeight: 700 }}>
                {editing ? 'Edit Kategori' : 'Tambah Kategori'}
              </h2>
              <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 4 }}><X size={18} /></button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Name */}
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Nama Kategori *</label>
                <input style={inputStyle} placeholder="cth: Buku & Edukasi" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
              </div>

              {/* Description */}
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Deskripsi</label>
                <textarea style={{ ...inputStyle, height: 72, resize: 'vertical' }} placeholder="Deskripsi singkat kategori ini..." value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
              </div>

              {/* Icon */}
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Ikon</label>
                <select style={inputStyle} value={form.icon} onChange={e => setForm({...form, icon: e.target.value})}>
                  {iconOptions.map(icon => (
                    <option key={icon} value={icon}>{icon}</option>
                  ))}
                </select>
              </div>

              {/* Color */}
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>
                  <Palette size={12} style={{ display: 'inline', marginRight: 4 }} />Warna
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
                  {colorPresets.map(color => (
                    <button key={color} onClick={() => setForm({...form, color})}
                      style={{ width: 28, height: 28, borderRadius: 6, background: color, border: form.color === color ? '2px solid var(--text)' : '2px solid transparent', cursor: 'pointer', transition: 'transform 0.1s', boxShadow: form.color === color ? `0 0 0 3px ${color}40` : 'none' }}
                      onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.15)')}
                      onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                    />
                  ))}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <input type="color" value={form.color} onChange={e => setForm({...form, color: e.target.value})}
                    style={{ width: 40, height: 34, border: '1px solid var(--border)', borderRadius: 6, cursor: 'pointer', padding: 2 }} />
                  <input style={{ ...inputStyle, width: 120, fontFamily: 'monospace' }} value={form.color} onChange={e => setForm({...form, color: e.target.value})} />
                  <div style={{ width: 34, height: 34, borderRadius: 8, background: form.color, flexShrink: 0, border: '1px solid var(--border)' }} />
                </div>
              </div>

              {/* Preview */}
              <div style={{ background: 'var(--bg)', borderRadius: 8, padding: 12 }}>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8, fontWeight: 600 }}>PREVIEW</p>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: '8px 12px' }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: `${form.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Tag size={16} color={form.color} />
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>{form.name || 'Nama Kategori'}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              <button onClick={() => setShowModal(false)}
                style={{ flex: 1, border: '1px solid var(--border)', borderRadius: 8, padding: '10px', fontSize: 14, fontWeight: 600, cursor: 'pointer', background: 'white', fontFamily: "'Work Sans', sans-serif" }}>
                Batal
              </button>
              <button onClick={handleSave}
                style={{ flex: 2, background: 'var(--blue)', color: 'white', border: 'none', borderRadius: 8, padding: '10px', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: "'Work Sans', sans-serif" }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
                {editing ? 'Simpan Perubahan' : 'Tambah Kategori'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {deleteId && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 16 }}>
          <div style={{ background: 'white', borderRadius: 12, padding: 24, width: '100%', maxWidth: 360, textAlign: 'center' }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--error-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
              <Trash2 size={24} color="var(--error)" />
            </div>
            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Hapus Kategori?</h3>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 20 }}>Tindakan ini tidak dapat dibatalkan. Pastikan tidak ada produk yang menggunakan kategori ini.</p>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setDeleteId(null)}
                style={{ flex: 1, border: '1px solid var(--border)', borderRadius: 8, padding: '10px', cursor: 'pointer', background: 'white', fontSize: 14, fontWeight: 600, fontFamily: "'Work Sans', sans-serif" }}>
                Batal
              </button>
              <button onClick={() => handleDelete(deleteId)}
                style={{ flex: 1, background: 'var(--error)', color: 'white', border: 'none', borderRadius: 8, padding: '10px', cursor: 'pointer', fontSize: 14, fontWeight: 700, fontFamily: "'Work Sans', sans-serif" }}>
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

