import { useState } from 'react';

export default function App() {
const [activeTab, setActiveTab] = useState('Dashboard');

const tabs = ['Dashboard', 'Novel Saya', 'Karakter', 'Dunia Cerita', 'Catatan'];

return (
<div className="app">
<header className="header">
<h1>MEMO NOVEL AI</h1>
<p>Ruang kreatif untuk membangun duniamu.</p>
</header>

  <nav className="navigation">
    {tabs.map((tab) => (
      <button
        key={tab}
        onClick={() => setActiveTab(tab)}
        className={activeTab === tab ? 'active' : ''}
      >
        {tab}
      </button>
    ))}
  </nav>

  <main className="content">
    <h2>{activeTab}</h2>
    <p>Selamat datang di Memo Novel AI.</p>

    {activeTab === 'Dashboard' && (
      <section className="panel">
        <h3>Dashboard Penulis</h3>
        <p>Mulai bangun cerita, karakter, dan dunia novelmu.</p>
      </section>
    )}

    {activeTab === 'Novel Saya' && (
      <section className="panel">
        <h3>Proyek Novel</h3>
        <p>Kelola semua proyek novelmu di sini.</p>
      </section>
    )}

    {activeTab === 'Karakter' && (
      <section className="panel">
        <h3>Database Karakter</h3>
        <p>Simpan profil dan perkembangan karakter.</p>
      </section>
    )}

    {activeTab === 'Dunia Cerita' && (
      <section className="panel">
        <h3>World Building</h3>
        <p>Bangun sejarah, lokasi, dan sistem kekuatan.</p>
      </section>
    )}

    {activeTab === 'Catatan' && (
      <section className="panel">
        <h3>Catatan Cerita</h3>
        <p>Simpan ide dan perkembangan alur cerita.</p>
      </section>
    )}
  </main>
</div>

);
                   }
