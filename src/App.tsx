
import { useEffect, useState } from 'react';
import { getNovels, createNovel } from './novelService';

type Novel = {
  id: string;
  title: string;
  description: string;
  created_at: string;
};

export default function App() {
  const [novels, setNovels] = useState<Novel[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  function getErrorMessage(err: unknown): string {
    console.error('Supabase error:', err);

    if (typeof err === 'object' && err !== null) {
      const e = err as Record<string, unknown>;

      return [
        e.message,
        e.details,
        e.hint,
        e.code
      ]
        .filter(Boolean)
        .map(String)
        .join(' | ') || JSON.stringify(e);
    }

    return String(err);
  }

  async function loadNovels() {
    try {
      setError('');
      const data = await getNovels();
      setNovels(data || []);
    } catch (err) {
      setError('Gagal mengambil novel: ' + getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadNovels();
  }, []);

  async function handleCreateNovel() {
    if (!title.trim()) {
      setError('Judul novel wajib diisi.');
      return;
    }

    try {
      setSaving(true);
      setError('');
      setSuccess('');

      await createNovel(title.trim(), description.trim());

      setTitle('');
      setDescription('');

      setSuccess('Novel berhasil disimpan!');
      await loadNovels();
    } catch (err) {
      setError('Gagal menyimpan novel: ' + getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>MEMO NOVEL AI</h1>
        <p>Ruang kreatif untuk membangun duniamu.</p>
      </header>

      <main className="content">
        <h2>Dashboard Penulis</h2>

        <section className="panel">
          <h3>Buat Proyek Novel</h3>

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Judul novel..."
          />

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Deskripsi novel..."
          />

          <button onClick={handleCreateNovel} disabled={saving}>
            {saving ? 'Menyimpan...' : 'Buat Novel'}
          </button>
        </section>

        {success && (
          <p role="status" style={{ color: 'green' }}>
            {success}
          </p>
        )}

        {error && (
          <section className="panel">
            <h3>Informasi Error</h3>
            <p role="alert" style={{ color: '#dc5555', overflowWrap: 'anywhere' }}>
              {error}
            </p>
          </section>
        )}

        <section className="panel">
          <h3>Novel Saya</h3>

          {loading && <p>Memuat daftar novel...</p>}

          {!loading && novels.length === 0 && (
            <p>Belum ada proyek novel.</p>
          )}

          {novels.map((novel) => (
            <article key={novel.id}>
              <h4>{novel.title}</h4>
              <p>{novel.description}</p>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
    }
