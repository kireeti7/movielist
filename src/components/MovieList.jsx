// File: App.jsx
import React, { useState, useEffect } from 'react';
import moviesData from './moviesData.json';
import MovieCard from './MovieCard';

export default function MovieList() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const processedMovies = moviesData.map(movie => ({
      ...movie,
      roi: ((movie.boxOffice - movie.budget) / movie.budget).toFixed(2),
    })).sort((a, b) => b.roi - a.roi);

    setMovies(processedMovies);
  }, []);

  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#fdfaf6] text-[#1c1b1f] p-6 font-sans">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-[#202124]">🎬 ROI-Based Movie Recommendations</h1>
        <input
          type="text"
          placeholder="Search movie title..."
          className="w-full p-3 mb-8 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#ffb703]"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredMovies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </div>
  );
}




// File: movies.json
