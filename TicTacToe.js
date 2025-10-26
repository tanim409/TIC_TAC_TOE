let boxes = document.querySelectorAll(".box");
let msg = document.querySelector(".msg");
let msgBox = document.querySelector(".msgBox");
let resetButton = document.querySelector("#resetButton");
let startButton = document.querySelector(".startButton");

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let Turn0 = true;
let moves = 0;

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (Turn0) {
      box.innerText = "O";
      Turn0 = false;
    } else {
      box.innerText = "X";
      Turn0 = true;
    }
    box.disabled = true;
    moves++;

    let isWinner = checkWinner();
    
    if(moves === 9 && !isWinner){
      msg.innerText = "It's a Draw!";
      msgBox.classList.remove("hide");
    }

  });
});
const checkWinner = () => {
  for (let pattern of winningCombinations) {
    let val1 = boxes[pattern[0]].innerText;
    let val2 = boxes[pattern[1]].innerText;
    let val3 = boxes[pattern[2]].innerText;
    if (val1 != "" && val2 != "" && val3 != "") {
      if (val1 === val2 && val2 === val3) {
        showWinner(val1);
        return true;
      }
    }
  }
};

const showWinner = (winner) => {
  msg.innerText = `Congratulations! Winnere is ${winner}`;
  msgBox.classList.remove("hide");
  disableboxes();
};

const resetGame = () => {
  enableboxes();
  msgBox.classList.add("hide");
};

const disableboxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enableboxes = () => {
  Turn0 = true;
  moves = 0;
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

startButton.addEventListener("click", resetGame);
resetButton.addEventListener("click", resetGame);
