import { useState, useEffect } from 'react'

function App() {
  const [animeList, setAnimeList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnimes = async () => {
      try {
        setLoading(true);
        // Mengambil daftar anime top agar tampilan penuh dan ramai
        const response = await fetch('https://api.jikan.moe/v4/top/anime?limit=24');
        const data = await response.json();
        
        if (data && data.data) {
          setAnimeList(data.data);
        }
        setLoading(false);
      } catch (err) {
        console.error("Gagal mengambil data:", err);
        setLoading(false);
      }
    };

    fetchAnimes();
  }, []);

  return (
    <div style={{ 
      margin: 0, padding: '0', 
      fontFamily: "'Inter', sans-serif", 
      backgroundColor: '#0f0f0f', color: '#ffffff', 
      minHeight: '100vh', width: '100vw', overflowX: 'hidden' 
    }}>
      {/* HEADER DENGAN TAHUN 2026 */}
      <header style={{ padding: '60px 20px', textAlign: 'center' }}>
        <h1 style={{ 
          fontSize: 'clamp(2.5rem, 8vw, 4rem)', fontWeight: '900',
          letterSpacing: '8px', margin: '0', color: '#ffdd00',
          textTransform: 'uppercase', textShadow: '4px 4px 0px #d4af37'
        }}>
          ANIME LIST
        </h1>
        <p style={{ color: '#888', marginTop: '10px', letterSpacing: '2px', fontWeight: 'bold' }}>
          TECHNOFEST EXHIBITION 2026
        </p>
      </header>
      
      {loading ? (
        <div style={{ textAlign: 'center', padding: '100px' }}>
          <h2 style={{ letterSpacing: '3px', color: '#ffdd00' }}>MEMUAT DATA ANIME...</h2>
        </div>
      ) : (
        <main style={{ padding: '0 40px 60px 40px' }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', 
            gap: '30px', width: '100%', margin: '0 auto'
          }}>
            {animeList.map((anime) => (
              <div 
                key={anime.mal_id} 
                style={{ 
                  backgroundColor: '#1a1a1a', 
                  borderRadius: '15px', 
                  overflow: 'hidden', 
                  border: '1px solid #333',
                  transition: 'all 0.3s ease-in-out', // Animasi halus
                  cursor: 'pointer'
                }}
                // EFEK ANIMASI SAAT MOUSE MENDEKAT
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)';
                  e.currentTarget.style.boxShadow = '0 10px 20px rgba(255, 221, 0, 0.2)';
                  e.currentTarget.style.borderColor = '#ffdd00';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = '#333';
                }}
              >
                <img 
                  src={anime.images.jpg.large_image_url} 
                  alt={anime.title} 
                  style={{ width: '100%', height: '350px', objectFit: 'cover' }} 
                />
                <div style={{ padding: '20px' }}>
                  <h3 style={{ 
                    fontSize: '1rem', 
                    margin: '0 0 10px 0', 
                    height: '2.8em', 
                    overflow: 'hidden',
                    lineHeight: '1.4'
                  }}>
                    {anime.title}
                  </h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: '#ffdd00', fontWeight: 'bold' }}>⭐ {anime.score || 'N/A'}</span>
                    <span style={{ fontSize: '0.8rem', color: '#666' }}>{anime.type}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      )}

      <footer style={{ 
        padding: '40px', 
        textAlign: 'center', 
        color: '#444', 
        borderTop: '1px solid #222' 
      }}>
        <p>Created for Technofest UAS Project 2026</p>
      </footer>
    </div>
  )
}

export default App;