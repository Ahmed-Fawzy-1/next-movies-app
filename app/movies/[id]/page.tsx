import Image from "next/image";
import Link from "next/link";

interface MovieDetail {
  id: number;
  title: string;
  poster_path: string;
  overview: string;
  vote_average: number;
  release_date: string;
  genres: { id: number; name: string }[];
}

export default async function MovieDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${id}?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=en-US`
  );
  const movie: MovieDetail = await res.json();

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Poster Background */}
      <div className="relative h-96 w-full">
        {movie.poster_path && (
          <Image
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            fill
            className="object-cover object-top opacity-40"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 to-transparent" />

        {/* Back Button */}
        <Link
          href="/"
          className="absolute top-4 left-4 bg-black/50 hover:bg-black/70 p-3 rounded-full text-white transition"
        >
          ←
        </Link>
      </div>

      {/* Details */}
      <div className="max-w-2xl mx-auto px-6 -mt-20 relative z-10 pb-12">
        {movie.poster_path && (
          <Image
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            width={160}
            height={240}
            className="rounded-2xl shadow-2xl mb-6"
          />
        )}

        <h1 className="text-3xl font-extrabold mb-3">{movie.title}</h1>

        {/* Rating + Date */}
        <div className="flex items-center gap-3 mb-4">
          <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-sm font-bold">
            ⭐ {movie.vote_average.toFixed(1)}
          </span>
          <span className="bg-gray-800 text-gray-400 px-3 py-1 rounded-full text-sm">
            {movie.release_date}
          </span>
        </div>

        {/* Genres */}
        <div className="flex gap-2 flex-wrap mb-6">
          {movie.genres.map((g) => (
            <span key={g.id} className="bg-indigo-500/20 text-indigo-400 px-3 py-1 rounded-full text-sm">
              {g.name}
            </span>
          ))}
        </div>

        {/* Overview */}
        <p className="text-gray-400 leading-relaxed">{movie.overview}</p>
      </div>
    </div>
  );
}