// Feature 1: Check if the current grid is valid (no duplicates in row, col, or 3x3 box)
export const isValidGrid = (grid) => {
    for (let i = 0; i < 9; i++) {
        const row = new Set();
        const col = new Set();
        const box = new Set();
        for (let j = 0; j < 9; j++) {
            let rVal = grid[i][j];
            let cVal = grid[j][i];
            let bVal = grid[3 * Math.floor(i / 3) + Math.floor(j / 3)][3 * (i % 3) + (j % 3)];

            if (rVal !== 0) {
                if (row.has(rVal)) return false;
                row.add(rVal);
            }
            if (cVal !== 0) {
                if (col.has(cVal)) return false;
                col.add(cVal);
            }
            if (bVal !== 0) {
                if (box.has(bVal)) return false;
                box.add(bVal);
            }
        }
    }
    return true;
};

// Feature 2: Auto Solve
export const solveSudoku = (grid) => {
    const board = grid.map(row => [...row]);

    const solve = () => {
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                if (board[r][c] === 0) {
                    for (let num = 1; num <= 9; num++) {
                        if (isValidPlacement(board, r, c, num)) {
                            board[r][c] = num;
                            if (solve()) return true;
                            board[r][c] = 0; // backtrack
                        }
                    }
                    return false;
                }
            }
        }
        return true;
    };

    solve();
    return board;
};

// Helper for solver
const isValidPlacement = (board, row, col, num) => {
    for (let i = 0; i < 9; i++) {
        if (board[row][i] === num) return false;
        if (board[i][col] === num) return false;
        if (board[3 * Math.floor(row / 3) + Math.floor(i / 3)][3 * Math.floor(col / 3) + i % 3] === num) return false;
    }
    return true;
};

// Feature 3: Check Answer
export const isAnswerCorrect = (grid) => {
    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            if (grid[r][c] === 0) return false;
        }
    }
    return isValidGrid(grid);
};