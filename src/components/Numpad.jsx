import React from "react";
import { Delete } from "lucide-react";

export default function Numpad({ handleInput }) {
  return (
    <div className="grid grid-cols-5 gap-2 w-full max-w-100 mt-2 mb-4">
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
        <button
          key={num}
          onClick={() => handleInput(num)}
          className="bg-screen text-ink border-2 border-ink rounded-xl py-2 font-heading font-bold text-xl shadow-dome hover:bg-spotlight active:translate-y-1 active:translate-x-1 active:shadow-none transition-all"
        >
          {num}
        </button>
      ))}
      <button
        onClick={() => handleInput(0)}
        className="bg-error-bg text-error-text border-2 border-ink rounded-xl py-2 font-heading font-bold text-lg shadow-dome hover:brightness-95 active:translate-y-1 active:translate-x-1 active:shadow-none flex items-center justify-center transition-all"
      >
        <Delete size={24} strokeWidth={2.5} />
      </button>
    </div>
  );
}
