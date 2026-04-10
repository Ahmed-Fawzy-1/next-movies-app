"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [favCount, setFavCount] = useState(0);

  useEffect(() => {
    const update = () => {
      const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
      setFavCount(favs.length);
    };
    update();
    window.addEventListener("favoritesUpdated", update);
    return () => window.removeEventListener("favoritesUpdated", update);
  }, []);

  return (
    <nav className="bg-gray-900 px-6 py-4 flex items-center justify-between border-b border-gray-800">
      <Link href="/" className="flex items-center gap-2 text-xl font-extrabold text-white">
        🎬 <span>Movies App</span>
      </Link>
      <Link
        href="/favorites"
        className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-full transition"
      >
        ❤️ <span className="font-bold">{favCount}</span>
      </Link>
    </nav>
  );
}