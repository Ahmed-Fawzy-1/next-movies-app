"use client";

import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

interface Movie {
  id: number;
  title: string;
  poster_path: string;
}

export default function Favorites() {
  const [favs, setFavs] = useState<Movie[]>([]);

  useEffect(() => {
    const update = () => {
      setFavs(JSON.parse(localStorage.getItem("favorites") || "[]"));
    };
    update();
    window.addEventListener("favoritesUpdated", update);
    return () => window.removeEventListener("favoritesUpdated", update);
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 px-6 py-8 max-w-5xl mx-auto">
      <h1 className="text-4xl font-extrabold text-white mb-2">My Favorites</h1>
      <div className="w-16 h-1 bg-indigo-500 rounded mb-8"></div>

      {favs.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 text-gray-500">
          <p className="text-5xl mb-4">🤍</p>
          <p className="text-lg">No favorites yet!</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {favs.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}