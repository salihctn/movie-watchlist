export default function MovieItem({ movie, onDeleteMovie, onEditSelect }) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 my-2 bg-gray-50 rounded-xl border border-gray-200 hover:shadow-sm transition-shadow">
      <div>
        <h3 className="text-lg font-bold text-gray-800">
          {movie.title} <span className="text-sm font-normal text-gray-400">({movie.year})</span>
        </h3>
        <p className="text-sm text-gray-500">Yönetmen: {movie.director}</p>
        <p className="text-xs font-semibold text-purple-600 uppercase tracking-wider mt-1">
          {movie.genre}
        </p>
      </div>
      
      <div className="flex gap-2 mt-3 sm:mt-0 w-full sm:w-auto">
        <button
          onClick={() => onEditSelect(movie)}
          className="flex-1 sm:flex-none bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold py-1.5 px-3 rounded-lg transition-colors"
        >
          Düzenle
        </button>
        <button
          onClick={() => onDeleteMovie(movie.id)}
          className="flex-1 sm:flex-none bg-red-500 hover:bg-red-600 text-white text-xs font-bold py-1.5 px-3 rounded-lg transition-colors"
        >
          Sil
        </button>
      </div>
    </div>
  );
}