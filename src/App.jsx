import React, { useState, useEffect, useRef } from "react";
import { isValidGrid, solveSudoku, isAnswerCorrect } from "./sudokuLogic";

import Header from "./components/Header";
import FeedbackBanner from "./components/FeedbackBanner";
import Legend from "./components/Legend";
import Grid from "./components/Grid";
import Numpad from "./components/Numpad";
import ActionButtons from "./components/ActionButtons";

const createEmptyGrid = () =>
  Array(9)
    .fill(null)
    .map(() => Array(9).fill({ value: 0, isGiven: false, isError: false }));

export default function App() {
  const [grid, setGrid] = useState(createEmptyGrid());
  const [selectedCell, setSelectedCell] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [isQuestionLocked, setIsQuestionLocked] = useState(false);

  const topRef = useRef(null);

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedCell) return;
      const [r, c] = selectedCell;
      if (grid[r][c].isGiven) return;

      if (e.key >= "1" && e.key <= "9") handleInput(parseInt(e.key));
      else if (e.key === "Backspace" || e.key === "Delete") handleInput(0);
      else if (e.key === "ArrowUp" && r > 0) setSelectedCell([r - 1, c]);
      else if (e.key === "ArrowDown" && r < 8) setSelectedCell([r + 1, c]);
      else if (e.key === "ArrowLeft" && c > 0) setSelectedCell([r, c - 1]);
      else if (e.key === "ArrowRight" && c < 8) setSelectedCell([r, c + 1]);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCell, grid]);

  useEffect(() => {
    if (feedback && topRef.current) {
      topRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [feedback]);

  const handleInput = (value) => {
    if (!selectedCell) return;
    const [r, c] = selectedCell;
    if (grid[r][c].isGiven) return;

    const newGrid = grid.map((row) => [...row]);
    newGrid[r][c] = { ...newGrid[r][c], value, isError: false };
    setGrid(newGrid);
    setFeedback(null);
  };

  const getSimpleGrid = () => grid.map((row) => row.map((cell) => cell.value));

  const lockQuestion = () => {
    const newGrid = grid.map((row) =>
      row.map((cell) => ({
        ...cell,
        isGiven: cell.value !== 0,
      })),
    );
    setGrid(newGrid);
    setIsQuestionLocked(true);
    setFeedback({ type: "success", msg: "Question locked! Time to play." });
  };

  const unlockQuestion = () => {
    const newGrid = grid.map((row) =>
      row.map((cell) => ({
        ...cell,
        isGiven: false,
      })),
    );
    setGrid(newGrid);
    setIsQuestionLocked(false);
    setFeedback({
      type: "success",
      msg: "Grid unlocked! You can edit the puzzle again.",
    });
  };

  const handleValidate = () => {
    if (isValidGrid(getSimpleGrid())) {
      setFeedback({
        type: "success",
        msg: "Looking sharp — no conflicts found!",
      });
    } else {
      setFeedback({
        type: "error",
        msg: "Uh-oh, a couple numbers do not add up.",
      });
    }
  };

  const handleCheckAnswer = () => {
    if (isAnswerCorrect(getSimpleGrid())) {
      setFeedback({ type: "success", msg: "Boom! You solved it correctly!" });
    } else {
      setFeedback({ type: "error", msg: "Not quite right yet. Keep trying!" });
    }
  };

  const handleAutoSolve = () => {
    const simpleGrid = getSimpleGrid();

    if (!isValidGrid(simpleGrid)) {
      setFeedback({
        type: "error",
        msg: "Fix the conflicts first! The current grid is invalid.",
      });
      return;
    }

    const solvedSimpleGrid = solveSudoku(simpleGrid);

    if (solvedSimpleGrid) {
      const newGrid = grid.map((row, r) =>
        row.map((cell, c) => ({
          ...cell,
          value: solvedSimpleGrid[r][c],
          isError: false,
        })),
      );
      setGrid(newGrid);
      setFeedback({ type: "solved", msg: "Ta-da! Solved it for you." });
    } else {
      setFeedback({ type: "error", msg: "This grid is impossible to solve!" });
    }
  };

  const clearGrid = () => {
    setGrid(createEmptyGrid());
    setIsQuestionLocked(false);
    setSelectedCell(null);
    setFeedback(null);
  };

  return (
    <div className="min-h-screen bg-cabinet text-screen font-body pb-12 flex flex-col items-center">
      <Header />

      <main className="w-full max-w-130 px-4 flex flex-col gap-6 items-center">
        <div ref={topRef} className="absolute -top-4"></div>
        <FeedbackBanner feedback={feedback} />

        <Legend
          isQuestionLocked={isQuestionLocked}
          lockQuestion={lockQuestion}
          unlockQuestion={unlockQuestion}
        />

        <Grid
          grid={grid}
          selectedCell={selectedCell}
          setSelectedCell={setSelectedCell}
          clearGrid={clearGrid}
        />

        <Numpad handleInput={handleInput} />

        <ActionButtons
          handleValidate={handleValidate}
          handleCheckAnswer={handleCheckAnswer}
          handleAutoSolve={handleAutoSolve}
        />
      </main>
    </div>
  );
}
