"use client";

interface Props {
  value: string;
  onChange: (val: string) => void;
}

export default function SearchBar({ value, onChange }: Props) {
  return (
    <input
      type="text"
      placeholder="Search for movies..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-gray-800 text-white placeholder-gray-500 px-5 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
    />
  );
}