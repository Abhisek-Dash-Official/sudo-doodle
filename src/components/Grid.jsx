import React from "react";
import { Trash2 } from "lucide-react";

export default function Grid({
  grid,
  selectedCell,
  setSelectedCell,
  clearGrid,
}) {
  return (
    <div className="w-full bg-screen rounded-3xl border-[3px] border-ink shadow-dome-lg p-2 md:p-4 relative">
      <button
        onClick={clearGrid}
        className="absolute -top-3 -right-3 bg-white border-2 border-ink rounded-full p-2 text-error-text shadow-dome hover:brightness-95 active:translate-y-1 active:shadow-none z-10"
        title="Clear Grid"
      >
        <Trash2 size={20} strokeWidth={3} />
      </button>

      <div className="grid grid-cols-9 grid-rows-9 aspect-square border-[3px] border-ink bg-ink gap-px w-full">
        {grid.map((row, r) =>
          row.map((cell, c) => {
            const boxIndex = Math.floor(r / 3) * 3 + Math.floor(c / 3);
            const isLightBox = [0, 2, 4, 6, 8].includes(boxIndex);
            const baseBg = isLightBox ? "bg-screen" : "bg-lavender";

            const isSelected =
              selectedCell?.[0] === r && selectedCell?.[1] === c;
            const isPeer =
              !isSelected &&
              selectedCell &&
              (selectedCell[0] === r ||
                selectedCell[1] === c ||
                (Math.floor(selectedCell[0] / 3) === Math.floor(r / 3) &&
                  Math.floor(selectedCell[1] / 3) === Math.floor(c / 3)));

            let cellBg = baseBg;
            if (isSelected) cellBg = "bg-spotlight";
            else if (isPeer) cellBg = "bg-spotlight-soft";
            if (cell.isError) cellBg = "bg-error-bg";

            let borders = "";
            if (r % 3 === 0 && r !== 0)
              borders += "border-t-[3px] border-t-ink ";
            if (c % 3 === 0 && c !== 0)
              borders += "border-l-[3px] border-l-ink ";

            return (
              <div
                key={`${r}-${c}`}
                onClick={() => setSelectedCell([r, c])}
                className={`flex items-center justify-center cursor-pointer select-none transition-colors duration-75
                  ${cellBg} ${borders} 
                  ${isSelected ? "ring-inset ring-4 ring-check z-10" : ""}
                `}
              >
                <span
                  className={`font-heading text-xl md:text-2xl 
                  ${cell.value === 0 ? "text-transparent" : ""}
                  ${cell.isGiven ? "text-ink font-extrabold" : "text-userinput font-semibold"}
                  ${cell.isError ? "text-error-text" : ""}
                `}
                >
                  {cell.value !== 0 ? cell.value : "0"}
                </span>
              </div>
            );
          }),
        )}
      </div>
    </div>
  );
}
