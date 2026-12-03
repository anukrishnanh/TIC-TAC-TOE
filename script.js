// ---------- 1. Grab the elements we need from the page ----------
const cells = document.querySelectorAll(".cell");
const board = document.getElementById("board");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");

// ---------- 2. Game data (variables and arrays) ----------
// Each slot in this array matches a cell: index 0 is the top-left cell, 8 is the bottom-right.
let boardState = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

// All 8 ways to win: 3 rows, 3 columns, 2 diagonals
const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],   // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8],   // columns
  [0, 4, 8], [2, 4, 6]               // diagonals
];

// ---------- 3. Handle a player's move ----------
function handleCellClick(event) {
  const cell = event.target;
  const index = cell.dataset.index;      // which cell was clicked (0 to 8)

  // Stop if the cell is already taken or the game is over
  if (boardState[index] !== "" || !gameActive) {
    return;
  }

  // Save the move and show it on the screen
  boardState[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());   // adds class "x" or "o" for colors

  // Check what happened after this move
  const winningCombo = checkWin();

  if (winningCombo) {
    endGameWithWin(winningCombo);
  } else if (checkDraw()) {
    endGameWithDraw();
  } else {
    switchPlayer();
  }
}

// ---------- 4. Check winning combinations ----------
// Returns the winning combination (like [0, 1, 2]) or null if nobody has won
function checkWin() {
  for (let i = 0; i < winningCombinations.length; i++) {
    const combo = winningCombinations[i];
    const a = boardState[combo[0]];
    const b = boardState[combo[1]];
    const c = boardState[combo[2]];

    // All three must be filled AND the same
    if (a !== "" && a === b && b === c) {
      return combo;
    }
  }
  return null;
}

// ---------- 5. Check for a draw ----------
// A draw means every cell is filled (and we already know nobody won)
function checkDraw() {
  for (let i = 0; i < boardState.length; i++) {
    if (boardState[i] === "") {
      return false;   // found an empty cell, game is not over
    }
  }
  return true;
}

// ---------- 6. Switch between players ----------
function switchPlayer() {
  if (currentPlayer === "X") {
    currentPlayer = "O";
  } else {
    currentPlayer = "X";
  }
  updateStatus();
}

// Show whose turn it is
function updateStatus() {
  statusText.textContent = "Player " + currentPlayer + "'s turn";
  statusText.className = "status " + currentPlayer.toLowerCase() + "-turn";
}

// ---------- 7. End of game ----------
function endGameWithWin(winningCombo) {
  gameActive = false;
  board.classList.add("finished");

  // Highlight the three winning cells
  for (let i = 0; i < winningCombo.length; i++) {
    cells[winningCombo[i]].classList.add("winning");
  }

  statusText.textContent = "🎉 Player " + currentPlayer + " wins!";
  statusText.className = "status game-end";
}

function endGameWithDraw() {
  gameActive = false;
  board.classList.add("finished");
  statusText.textContent = "It's a draw! 🤝";
  statusText.className = "status game-end";
}

// ---------- 8. Restart the game ----------
function restartGame() {
  boardState = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  board.classList.remove("finished");

  // Clear every cell on the screen
  for (let i = 0; i < cells.length; i++) {
    cells[i].textContent = "";
    cells[i].classList.remove("x", "o", "winning");
  }

  updateStatus();
}

// ---------- 9. Event listeners ----------
// Listen for a click on each of the 9 cells
for (let i = 0; i < cells.length; i++) {
  cells[i].addEventListener("click", handleCellClick);
}

// Listen for a click on the Restart button
restartButton.addEventListener("click", restartGame);
