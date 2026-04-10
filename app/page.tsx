"use client";

import { useEffect, useState } from "react";
import MovieCard from "./components/MovieCard";
import SearchBar from "./components/SearchBar";

interface Movie {
  id: number;
  title: string;
  poster_path: string;
  genre_ids: number[];
}

const GENRES: Record<number, string> = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  18: "Drama",
  27: "Horror",
  10749: "Romance",
  878: "Sci-Fi",
};

const CATEGORIES = ["All", "Action", "Adventure", "Animation", "Comedy"];

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=en-US&page=1`
    )
      .then((res) => res.json())
      .then((data) => {
        setMovies(data.results);
        setLoading(false);
      });
  }, []);

  const filtered = movies.filter((movie) => {
    const matchSearch = movie.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory =
      category === "All" ||
      movie.genre_ids.some(
        (id) => GENRES[id]?.toLowerCase() === category.toLowerCase()
      );
    return matchSearch && matchCategory;
  });

  return (
    <div className="min-h-screen bg-gray-950 px-6 py-8 max-w-5xl mx-auto">
      {/* Search */}
      <div className="mb-6">
        <SearchBar value={search} onChange={setSearch} />
      </div>

      {/* Categories */}
      <div className="flex gap-3 mb-8 flex-wrap">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full font-semibold text-sm transition ${
              category === cat
                ? "bg-white text-black"
                : "border border-gray-600 text-gray-300 hover:border-white hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Movies Grid */}
      {loading ? (
        <div className="flex items-center justify-center h-64 text-gray-500 text-lg">
          Loading movies...
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex items-center justify-center h-64 text-gray-500 text-lg">
          No movies found 🎬
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}