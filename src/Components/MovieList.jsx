import MovieItem from './MovieItem';

export default function MovieList({ movies, onDeleteMovie, onEditSelect }) {
  if (movies.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400 italic">
        İzleme listeniz henüz boş. Soldaki formu kullanarak ilk filminizi ekleyebilirsiniz! 🍿
      </div>
    );
  }

  return (
    <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
      {movies.map((movie) => (
        <MovieItem 
          key={movie.id} 
          movie={movie} 
          onDeleteMovie={onDeleteMovie} 
          onEditSelect={onEditSelect} 
        />
      ))}
    </div>
  );
}