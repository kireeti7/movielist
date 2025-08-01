// File: MovieCard.jsx
export default function MovieCard({ movie }) {
  return (
    <div className="bg-white border border-gray-200 p-4 rounded-lg shadow-sm hover:shadow-lg transition-shadow">
      <img src={movie.poster} alt={movie.title} className="rounded mb-4 w-full h-64 object-cover" />
      <h2 className="text-xl font-semibold mb-2 text-[#202124]">{movie.title}</h2>
      <p className="text-sm text-gray-600 mb-1">🎥 Budget: ₹{movie.budget} Cr</p>
      <p className="text-sm text-gray-600 mb-1">💰 Box Office: ₹{movie.boxOffice} Cr</p>
      <p className="text-green-600 font-semibold">ROI: {movie.roi}x</p>
    </div>
  );
}
