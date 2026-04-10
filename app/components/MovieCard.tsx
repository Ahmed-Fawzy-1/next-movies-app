"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useCallback } from "react";

interface Movie {
  id: number;
  title: string;
  poster_path: string;
}

function getFavs(): Movie[] {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem("favorites") || "[]");
}

export default function MovieCard({ movie }: { movie: Movie }) {
  const [isFav, setIsFav] = useState(() =>
    getFavs().some((f) => f.id === movie.id)
  );

  const toggleFav = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      const favs = getFavs();
      const exists = favs.some((f) => f.id === movie.id);
      const updated = exists
        ? favs.filter((f) => f.id !== movie.id)
        : [...favs, movie];
      localStorage.setItem("favorites", JSON.stringify(updated));
      setIsFav(!exists);
      window.dispatchEvent(new Event("favoritesUpdated"));
    },
    [movie]
  );

  return (
    <Link href={`/movies/${movie.id}`} className="group relative block rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300">
      {movie.poster_path ? (
        <Image
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          width={300}
          height={450}
          className="w-full object-cover"
        />
      ) : (
        <div className="w-full h-72 bg-gray-800 flex items-center justify-center text-gray-500">
          No Image
        </div>
      )}
      <button
        onClick={toggleFav}
        className="absolute top-3 right-3 bg-black/50 hover:bg-black/70 p-2 rounded-full text-xl transition"
      >
        {isFav ? "❤️" : "🤍"}
      </button>
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4">
        <p className="font-bold text-white text-sm">{movie.title}</p>
      </div>
    </Link>
  );
}