import React from "react";
import { Lock, Unlock } from "lucide-react";

export default function Legend({
  isQuestionLocked,
  lockQuestion,
  unlockQuestion,
}) {
  return (
    <div className="flex flex-wrap justify-center items-center gap-2 mb-2">
      <span className="bg-screen border border-ink text-ink rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide shadow-sm flex items-center gap-1">
        <div className="w-3 h-3 bg-ink rounded-sm"></div> Given
      </span>

      <span className="bg-screen border border-ink text-userinput rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide shadow-sm flex items-center gap-1">
        <div className="w-3 h-3 bg-userinput rounded-full"></div> Your Entry
      </span>

      {!isQuestionLocked ? (
        <button
          onClick={lockQuestion}
          className="bg-validate text-white border border-ink rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide shadow-sm hover:brightness-110 active:translate-y-1 flex items-center gap-1 transition-all"
        >
          <Lock size={14} /> Lock Question
        </button>
      ) : (
        <button
          onClick={unlockQuestion}
          className="bg-error-bg text-error-text border border-ink rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide shadow-sm hover:brightness-95 active:translate-y-1 flex items-center gap-1 transition-all"
        >
          <Unlock size={14} strokeWidth={2.5} /> Unlock
        </button>
      )}
    </div>
  );
}
