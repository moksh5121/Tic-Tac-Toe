let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameOver = false;

let xScore = 0;
let oScore = 0;

let cells = document.querySelectorAll(".cell");
let winnerText = document.getElementById("winner");
let xScoreText = document.getElementById("x-score");
let oScoreText = document.getElementById("o-score");

for (let i = 0; i < cells.length; i++) {

    cells[i].addEventListener("click", function () {
        placeMark(cells[i], i);
    });

}

function placeMark(cell, index) {

    if (board[index] != "" || gameOver == true) {
        return;
    }

    board[index] = currentPlayer;

    cell.innerText = currentPlayer;

    if (currentPlayer == "X") {
        cell.classList.add("X");
    }
    else {
        cell.classList.add("O");
    }

    if (checkWinner() == true) {

        winnerText.innerText = currentPlayer + " Wins!";
        gameOver = true;

        if (currentPlayer == "X") {
            xScore++;
            xScoreText.innerText = xScore;
        }
        else {
            oScore++;
            oScoreText.innerText = oScore;
        }

        return;
    }

    let draw = true;

    for (let i = 0; i < board.length; i++) {

        if (board[i] == "") {
            draw = false;
        }

    }

    if (draw == true) {
        winnerText.innerText = "Draw!";
        gameOver = true;
        return;
    }

    if (currentPlayer == "X") {
        currentPlayer = "O";
    }
    else {
        currentPlayer = "X";
    }

}

function checkWinner() {

    // Row 1
    if (board[0] != "" &&
        board[0] == board[1] &&
        board[1] == board[2]) {
        return true;
    }

    // Row 2
    if (board[3] != "" &&
        board[3] == board[4] &&
        board[4] == board[5]) {
        return true;
    }

    // Row 3
    if (board[6] != "" &&
        board[6] == board[7] &&
        board[7] == board[8]) {
        return true;
    }

    // Column 1
    if (board[0] != "" &&
        board[0] == board[3] &&
        board[3] == board[6]) {
        return true;
    }

    // Column 2
    if (board[1] != "" &&
        board[1] == board[4] &&
        board[4] == board[7]) {
        return true;
    }

    // Column 3
    if (board[2] != "" &&
        board[2] == board[5] &&
        board[5] == board[8]) {
        return true;
    }

    // Diagonal 1
    if (board[0] != "" &&
        board[0] == board[4] &&
        board[4] == board[8]) {
        return true;
    }

    // Diagonal 2
    if (board[2] != "" &&
        board[2] == board[4] &&
        board[4] == board[6]) {
        return true;
    }

    return false;
}