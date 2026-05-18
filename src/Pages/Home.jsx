import { useState, useEffect } from 'react';
import MovieForm from '../Components/MovieForm';
import MovieList from '../Components/MovieList';

export default function Home() {
  // State: Sayfa açıldığında Local Storage'dan filmleri yükle (Anahtar adını 'movies' yaptık)
  const [movies, setMovies] = useState(() => {
    const savedMovies = localStorage.getItem('movies');
    return savedMovies ? JSON.parse(savedMovies) : [];
  });

  const [editingMovie, setEditingMovie] = useState(null);

  // Local Storage Güncellemesi
  useEffect(() => {
    localStorage.setItem('movies', JSON.stringify(movies));
  }, [movies]);

  // [C] - CREATE: Film Ekleme
  const handleAddMovie = (newMovie) => {
    const movieWithId = {
      ...newMovie,
      id: Date.now().toString()
    };
    setMovies([...movies, movieWithId]);
  };

  // [D] - DELETE: Film Silme
  const handleDeleteMovie = (id) => {
    if (window.confirm("Bu filmi listenizden silmek istediğinize emin misiniz?")) {
      setMovies(movies.filter(movie => movie.id !== id));
      if (editingMovie && editingMovie.id === id) {
        setEditingMovie(null);
      }
    }
  };

  // [U] - UPDATE: Film Güncelleme
  const handleUpdateMovie = (updatedMovie) => {
    setMovies(movies.map(movie => movie.id === updatedMovie.id ? updatedMovie : movie));
    setEditingMovie(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Başlık Kartı */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-700 rounded-2xl p-8 shadow-xl mb-10 text-white text-center">
          <h1 className="text-4xl font-extrabold tracking-tight mb-2">
            🎬 Movie Watchlist
          </h1>
          <p className="text-purple-100 text-sm">
            İzlemek İstediğiniz Filmleri Kaydedin, Düzenleyin ve Yönetin
          </p>
        </div>

        {/* Ana Grid Yapısı */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Sol Sütun: Form */}
          <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-fit">
            <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">
              {editingMovie ? "📝 Filmi Düzenle" : "🍿 Yeni Film Ekle"}
            </h2>
            <MovieForm 
              onAddMovie={handleAddMovie} 
              editingMovie={editingMovie} 
              onUpdateMovie={handleUpdateMovie}
            />
          </div>

          {/* Sağ Sütun: Liste */}
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-4 border-b pb-2">
              <h2 className="text-xl font-bold text-gray-800">
                📋 İzleme Listem
              </h2>
              <span className="bg-purple-100 text-purple-800 text-xs font-bold px-3 py-1 rounded-full">
                Film Sayısı: {movies.length}
              </span>
            </div>
            
            <MovieList 
              movies={movies} 
              onDeleteMovie={handleDeleteMovie} 
              onEditSelect={setEditingMovie}
            />
          </div>

        </div>
      </div>
    </div>
  );
}