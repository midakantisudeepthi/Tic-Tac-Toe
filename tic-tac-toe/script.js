 const board = document.getElementById("board");
    const status = document.getElementById("status");
    const resetBtn = document.getElementById("reset");

    let currentPlayer = "X";
    let gameState = Array(9).fill("");
    let gameActive = true;

    const winCombos = [
      [0,1,2], [3,4,5], [6,7,8],
      [0,3,6], [1,4,7], [2,5,8],
      [0,4,8], [2,4,6]
    ];

    function checkWin() {
      for (let combo of winCombos) {
        const [a, b, c] = combo;
        if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
          gameActive = false;
          status.textContent = `Player ${gameState[a]} wins!`;
          return;
        }
      }
      if (!gameState.includes("")) {
        gameActive = false;
        status.textContent = "It's a draw!";
      }
    }

    function handleClick(e) {
      const index = e.target.dataset.index;
      if (!gameState[index] && gameActive) {
        gameState[index] = currentPlayer;
        e.target.textContent = currentPlayer;
        checkWin();
        if (gameActive) {
          currentPlayer = currentPlayer === "X" ? "O" : "X";
          status.textContent = `Player ${currentPlayer}'s turn`;
        }
      }
    }

    function initBoard() {
      board.innerHTML = "";
      gameState = Array(9).fill("");
      gameActive = true;
      currentPlayer = "X";
      status.textContent = "Player X's turn";
      for (let i = 0; i < 9; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.dataset.index = i;
        cell.addEventListener("click", handleClick);
        board.appendChild(cell);
      }
    }

    resetBtn.addEventListener("click", initBoard);
    initBoard();

    function handleClick(e) {   
  const index = e.target.dataset.index;
  if (!gameState[index] && gameActive) {
    gameState[index] = currentPlayer;
    e.target.textContent = currentPlayer;
    e.target.style.color = currentPlayer === "X" ? "#2196f3" : "#4caf50"; // Blue for X, Green for O
    checkWin();
    if (gameActive) {
      currentPlayer = currentPlayer === "X" ? "O" : "X";
      status.textContent = `Player ${currentPlayer}'s turn`;
    }
  }
}