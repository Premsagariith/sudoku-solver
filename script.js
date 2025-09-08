// Select all 81 boxes
const cells = document.querySelectorAll(".sudoku_grid > div");

document.getElementById("GetPuzzle").addEventListener("click", getPuzzle);
document.getElementById("SolvePuzzle").addEventListener("click", solvePuzzle);

let board = [];


async function getPuzzle() {
  try {
    const res = await fetch("https://sudoku-api.vercel.app/api/dosuku");
    const data = await res.json();

    // API gives puzzle in nested array format
    board = data.newboard.grids[0].value;

    renderPuzzle(board);
  } catch (err) {
    console.error("Error fetching puzzle:", err);
  }
}

// Render puzzle into grid
function renderPuzzle(board) {
  let k = 0;
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      const value = board[i][j];
      cells[k].textContent = value === 0 ? "" : value;
      k++;
    }
  }
}

// Solve puzzle with backtracking
function solvePuzzle() {
  if (solve(board, 0, 0)) {
    renderPuzzle(board);
  } else {
    alert("No solution found!");
  }
}

function isSafe(board, row, col, num) {
  // Row & col check
  for (let x = 0; x < 9; x++) {
    if (board[row][x] === num || board[x][col] === num) return false;
  }

  // 3x3 box check
  let startRow = row - (row % 3);
  let startCol = col - (col % 3);
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (board[i + startRow][j + startCol] === num) return false;
    }
  }
  return true;
}

function solve(board, row, col) {
  if (row === 9) return true;
  if (col === 9) return solve(board, row + 1, 0);

  if (board[row][col] !== 0) return solve(board, row, col + 1);

  for (let num = 1; num <= 9; num++) {
    if (isSafe(board, row, col, num)) {
      board[row][col] = num;
      if (solve(board, row, col + 1)) return true;
      board[row][col] = 0;
    }
  }
  return false;
}
