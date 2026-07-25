# Sudo Doodle

**Sudo Doodle** is a fun, arcade-style, cartoon-themed Sudoku solver and player. Built as a single-page application, it allows users to input custom Sudoku puzzles, lock them in, play them, and even solve them automatically using a backtracking algorithm.

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)

---

## Features

- **Custom Puzzle Entry:** Type in any standard 9x9 Sudoku puzzle.
- **Lock/Unlock Mechanism:** Lock the initial "given" numbers so you don't accidentally delete them while playing.
- **Validate Grid:** Instantly checks the current board for any Sudoku rule violations (conflicting rows, columns, or 3x3 subgrids).
- **Check Answer:** Validates if the fully filled grid is the correct solution.
- **Auto-Solve:** Employs a recursive backtracking algorithm to instantly solve the puzzle for you. Includes pre-validation to prevent solving impossible/broken boards.
- **Arcade UI/UX:** Features chunky, domed buttons, marquee-style feedback banners, smart auto-scrolling, and a custom on-screen mobile numpad.

---

## Tech Stack

- **Frontend Library:** React 18
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4 (CSS-first architecture)
- **Icons:** Lucide React
- **Fonts:** Bungee (Display), Baloo 2 (Headings), Nunito (Body) via Google Fonts

---

## Getting Started

To get a local copy up and running, follow these simple steps.

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/Abhisek-Dash-Official/sudo-doodle.git
   ```

2. **Navigate into the directory:**

   ```bash
   cd sudo-doodle
   ```

3. **Install the dependencies:**

   ```bash
   npm install
   ```

4. **Start the development server:**

   ```bash
   npm run dev
   ```

5. Open your browser and visit `http://localhost:5173` to play!

---

## Component Architecture

The app is modularly built for clean, maintainable code:

- `App.jsx`: Main state manager and logic connector.
- `sudokuLogic.js`: The algorithmic brain (Validation & Backtracking Solver).
- `components/Grid.jsx`: 9x9 interactive game board.
- `components/ActionButtons.jsx`: Primary arcade interaction buttons.
- `components/Numpad.jsx`: Custom on-screen number pad.
- `components/FeedbackBanner.jsx`: Animated status messaging.
