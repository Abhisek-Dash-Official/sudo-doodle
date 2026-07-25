import React from "react";
import { Search, CheckCircle2, Wand2 } from "lucide-react";

export default function ActionButtons({
  handleValidate,
  handleCheckAnswer,
  handleAutoSolve,
}) {
  return (
    <div className="w-full flex flex-col md:flex-row gap-4 md:gap-6 justify-center">
      <button
        onClick={handleValidate}
        className="flex-1 bg-validate text-white border-[3px] border-ink rounded-2xl px-4 py-4 font-heading font-bold text-lg shadow-dome hover:brightness-110 active:translate-x-1 active:translate-y-1 active:shadow-none flex items-center justify-center gap-2 transition-all whitespace-nowrap"
      >
        <Search size={24} strokeWidth={3} /> Validate
      </button>

      <button
        onClick={handleCheckAnswer}
        className="flex-1 bg-check text-ink border-[3px] border-ink rounded-2xl px-4 py-4 font-heading font-bold text-lg shadow-dome hover:brightness-110 active:translate-x-1 active:translate-y-1 active:shadow-none flex items-center justify-center gap-2 transition-all whitespace-nowrap"
      >
        <CheckCircle2 size={24} strokeWidth={3} /> Check
      </button>

      <button
        onClick={handleAutoSolve}
        className="flex-1 bg-solve-gradient text-white border-[3px] border-ink rounded-2xl px-4 py-4 font-heading font-bold text-lg shadow-dome hover:brightness-110 active:translate-x-1 active:translate-y-1 active:shadow-none flex items-center justify-center gap-2 transition-all whitespace-nowrap"
      >
        <Wand2 size={24} strokeWidth={3} /> Solve It!
      </button>
    </div>
  );
}
