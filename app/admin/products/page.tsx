'use client';
import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, X, Package, AlertTriangle } from 'lucide-react';
import { products as initialProducts, formatPrice, type Product } from '@/lib/data';
import { useCategoryStore } from '@/lib/category-store';

export default function AdminProductsPage() {
  const { categories } = useCategoryStore();
  const [productList, setProductList] = useState(initialProducts);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', price: '', stock: '', category: '', description: '', weight: '' });

  const filtered = productList.filter(p => {
    if (catFilter && p.category !== catFilter) return false;
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const openAdd = () => {
    setEditing(null);
    setForm({ name: '', price: '', stock: '', category: categories[0]?.id || '', description: '', weight: '' });
    setShowModal(true);
  };

  const openEdit = (p: Product) => {
    setEditing(p);
    setForm({ name: p.name, price: p.price.toString(), stock: p.stock.toString(), category: p.category, description: p.description, weight: p.weight.toString() });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name || !form.price || !form.stock) return;
    if (editing) {
      setProductList(list => list.map(p => p.id === editing.id ? { ...p, ...form, price: Number(form.price), stock: Number(form.stock), weight: Number(form.weight) } : p));
    } else {
      const newP: Product = { id: `p${Date.now()}`, name: form.name, description: form.description, price: Number(form.price), stock: Number(form.stock), sold: 0, rating: 5.0, reviewCount: 0, category: form.category, image: 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=400&h=400&fit=crop', images: [], weight: Number(form.weight) };
      setProductList(list => [...list, newP]);
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    setProductList(list => list.filter(p => p.id !== id));
    setDeleteId(null);
  };

  const inputStyle = { width: '100%', border: '1px solid var(--border)', borderRadius: 6, padding: '9px 12px', fontSize: 13, fontFamily: "'Work Sans', sans-serif", outline: 'none', background: 'white' };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Manajemen Produk</h1>
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>{productList.length} total produk</p>
        </div>
        <button onClick={openAdd}
          style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--blue)', color: 'white', border: 'none', borderRadius: 8, padding: '10px 18px', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: "'Work Sans', sans-serif" }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
          <Plus size={16} /> Tambah Produk
        </button>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 200, display: 'flex', alignItems: 'center', background: 'white', border: '1px solid var(--border)', borderRadius: 6, overflow: 'hidden' }}>
          <Search size={15} color="var(--text-muted)" style={{ marginLeft: 12, flexShrink: 0 }} />
          <input placeholder="Cari produk..." value={search} onChange={e => setSearch(e.target.value)}
            style={{ flex: 1, border: 'none', outline: 'none', padding: '9px 12px', fontSize: 13, fontFamily: "'Work Sans', sans-serif" }} />
        </div>
        <select value={catFilter} onChange={e => setCatFilter(e.target.value)}
          style={{ border: '1px solid var(--border)', borderRadius: 6, padding: '9px 12px', fontSize: 13, fontFamily: "'Work Sans', sans-serif", outline: 'none', background: 'white', cursor: 'pointer' }}>
          <option value="">Semua Kategori</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      {/* Products Table */}
      <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--bg)', borderBottom: '1px solid var(--border)' }}>
                {['Produk', 'Kategori', 'Harga', 'Stok', 'Terjual', 'Aksi'].map(h => (
                  <th key={h} style={{ padding: '12px 16px', fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textAlign: 'left', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(product => {
                const cat = categories.find(c => c.id === product.category);
                return (
                  <tr key={product.id} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.1s' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'white')}>
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <img src={product.image} alt={product.name} style={{ width: 40, height: 40, objectFit: 'cover', borderRadius: 6, border: '1px solid var(--border)', flexShrink: 0 }} />
                        <div>
                          <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 2 }}>{product.name}</p>
                          {product.badge && <span style={{ fontSize: 10, background: 'var(--orange)', color: 'white', padding: '1px 6px', borderRadius: 3, fontWeight: 700 }}>{product.badge}</span>}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      {cat ? (
                        <span style={{ fontSize: 11, background: `${cat.color}15`, color: cat.color, padding: '3px 10px', borderRadius: 4, fontWeight: 700 }}>{cat.name}</span>
                      ) : (
                        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{product.category}</span>
                      )}
                    </td>
                    <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 700 }}>{formatPrice(product.price)}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: product.stock < 5 ? 'var(--error)' : product.stock < 20 ? 'var(--yellow)' : 'var(--success)' }}>
                        {product.stock} unit
                      </span>
                    </td>
                    <td style={{ padding: '12px 16px', fontSize: 13, color: 'var(--text-muted)' }}>{product.sold}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button onClick={() => openEdit(product)}
                          style={{ width: 30, height: 30, borderRadius: 6, background: 'var(--blue-light)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--blue)' }}>
                          <Edit2 size={13} />
                        </button>
                        <button onClick={() => setDeleteId(product.id)}
                          style={{ width: 30, height: 30, borderRadius: 6, background: 'var(--error-light)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--error)' }}>
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div style={{ padding: '32px', textAlign: 'center' }}>
            <Package size={36} color="var(--border)" style={{ margin: '0 auto 12px' }} />
            <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>Tidak ada produk ditemukan</p>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 16 }}>
          <div style={{ background: 'white', borderRadius: 12, padding: 24, width: '100%', maxWidth: 480, boxShadow: '0 20px 60px rgba(0,0,0,0.2)', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 18, fontWeight: 700 }}>{editing ? 'Edit Produk' : 'Tambah Produk'}</h2>
              <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 4 }}><X size={18} /></button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Nama Produk *</label>
                <input style={inputStyle} placeholder="Nama produk" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Deskripsi</label>
                <textarea style={{ ...inputStyle, height: 72, resize: 'vertical' }} placeholder="Deskripsi produk" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Harga (Rp) *</label>
                  <input type="number" style={inputStyle} placeholder="50000" value={form.price} onChange={e => setForm({...form, price: e.target.value})} />
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Stok *</label>
                  <input type="number" style={inputStyle} placeholder="100" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Kategori *</label>
                  <select style={inputStyle} value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Berat (gram)</label>
                  <input type="number" style={inputStyle} placeholder="500" value={form.weight} onChange={e => setForm({...form, weight: e.target.value})} />
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              <button onClick={() => setShowModal(false)} style={{ flex: 1, border: '1px solid var(--border)', borderRadius: 8, padding: '10px', cursor: 'pointer', background: 'white', fontSize: 14, fontWeight: 600, fontFamily: "'Work Sans', sans-serif" }}>Batal</button>
              <button onClick={handleSave} style={{ flex: 2, background: 'var(--blue)', color: 'white', border: 'none', borderRadius: 8, padding: '10px', cursor: 'pointer', fontSize: 14, fontWeight: 700, fontFamily: "'Work Sans', sans-serif" }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
                {editing ? 'Simpan Perubahan' : 'Tambah Produk'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteId && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 16 }}>
          <div style={{ background: 'white', borderRadius: 12, padding: 24, width: '100%', maxWidth: 360, textAlign: 'center' }}>
            <AlertTriangle size={40} color="var(--error)" style={{ margin: '0 auto 16px' }} />
            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Hapus Produk?</h3>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 20 }}>Produk ini akan dihapus permanen.</p>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setDeleteId(null)} style={{ flex: 1, border: '1px solid var(--border)', borderRadius: 8, padding: '10px', cursor: 'pointer', background: 'white', fontSize: 14, fontWeight: 600, fontFamily: "'Work Sans', sans-serif" }}>Batal</button>
              <button onClick={() => handleDelete(deleteId)} style={{ flex: 1, background: 'var(--error)', color: 'white', border: 'none', borderRadius: 8, padding: '10px', cursor: 'pointer', fontSize: 14, fontWeight: 700, fontFamily: "'Work Sans', sans-serif" }}>Hapus</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

