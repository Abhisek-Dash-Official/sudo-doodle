import React from "react";

export default function Header() {
  return (
    <header className="w-full max-w-3xl pt-8 pb-6 px-4 text-center">
      <div className="flex items-center justify-center gap-3 mb-2">
        <img
          src="/logo.png"
          alt="Sudo Doodle Logo"
          className="w-12 h-12 md:w-16 md:h-16 drop-shadow-lg"
        />
        <h1 className="font-display text-4xl md:text-6xl tracking-wide text-white drop-shadow-md">
          SUDO DOODLE
        </h1>
      </div>
      <p className="text-white/70 font-medium text-sm md:text-base">
        Drop your puzzle in, lock it, and beat the grid.
      </p>
    </header>
  );
}
