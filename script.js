
const cells = [...document.querySelectorAll('[data-cell]')];
const statusText = document.getElementById('status');
const restartButton = document.getElementById('restart');
const resetScoreButton = document.getElementById('reset-score');
const scoreXElement = document.getElementById('score-x');
const scoreOElement = document.getElementById('score-o');
const scoreDrawElement = document.getElementById('score-draw');

const winningCombinations = [
    // Rows
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    // Columns
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    // Diagonals
    [0, 4, 8],
    [2, 4, 6]
];
function checkWinner() {

    for (const combination of winningCombinations) {
        const [a, b, c] = combination;

        if (
            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {
            return {
                winner: board[a],
                combination: combination
            };
        }
    }

    return null;
}

let board = [
    null, null, null,
    null, null, null,
    null, null, null
];
function makeMove(index) {
    // Prevent playing if the cell is occupied or game is over
    if (board[index] !== null || gameOver) {
        return;
    }

    // Store X or O
    board[index] = currentPlayer;

    // Display the mark
    cells[index].textContent = currentPlayer;

    // Check winner
    const result = checkWinner();

    if (result) {
        console.log(`${result.winner} wins!`);
        gameOver = true;
        return;
    }

    // Switch player
    currentPlayer = currentPlayer === "X" ? "O" : "X";
}
function resetBoard() {
    board = Array(9).fill(null);
    currentPlayer = "X";
    gameOver = false;

    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("winner");
    });
}
function checkWinner() {
    for (const combination of winningCombinations) {
        const [a, b, c] = combination;

        if (
            board[a] !== null &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {
            return combination;
        }
    }

    return null;
}
const winningCombination = checkWinner();

if (winningCombination !== null) {
    gameOver = true;

    winningCombination.forEach(index => {
        cells[index].classList.add("winner");
    });

    statusElement.textContent = `${currentPlayer} wins!`;

    return;
}
if (board.every(cell => cell !== null)) {
    gameOver = true;
    statusElement.textContent = "It's a draw!";
    return;
}

//this is a commment for my branch pull request
