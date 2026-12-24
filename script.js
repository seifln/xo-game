const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart-btn");

let boardState = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;
