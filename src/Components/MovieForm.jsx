import { useState, useEffect } from 'react';

export default function MovieForm({ onAddMovie, editingMovie, onUpdateMovie }) {
  const [movie, setMovie] = useState({
    title: '',
    director: '',
    genre: '',
    year: ''
  });

  useEffect(() => {
    if (editingMovie) {
      setMovie(editingMovie);
    } else {
      setMovie({ title: '', director: '', genre: '', year: '' });
    }
  }, [editingMovie]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMovie({ ...movie, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!movie.title || !movie.director || !movie.genre || !movie.year) {
      alert("Lütfen tüm alanları doldurun!");
      return;
    }

    if (editingMovie) {
      onUpdateMovie(movie);
    } else {
      onAddMovie(movie);
    }

    setMovie({ title: '', director: '', genre: '', year: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Film Adı</label>
        <input
          type="text"
          name="title"
          value={movie.title}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-purple-500 outline-none transition-all"
          placeholder="Inception"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Yönetmen</label>
        <input
          type="text"
          name="director"
          value={movie.director}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-purple-500 outline-none transition-all"
          placeholder="Christopher Nolan"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Film Türü</label>
        <input
          type="text"
          name="genre"
          value={movie.genre}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-purple-500 outline-none transition-all"
          placeholder="Bilim Kurgu, Aksiyon"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Yayın Yılı</label>
        <input
          type="text"
          name="year"
          value={movie.year}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-purple-500 outline-none transition-all"
          placeholder="2010"
        />
      </div>

      <button
        type="submit"
        className={`w-full text-white font-bold py-2 px-4 rounded-md transition-colors ${
          editingMovie ? 'bg-amber-500 hover:bg-amber-600' : 'bg-purple-600 hover:bg-purple-700'
        }`}
      >
        {editingMovie ? 'Değişiklikleri Kaydet' : 'Filmi Listeye Ekle'}
      </button>
    </form>
  );
}