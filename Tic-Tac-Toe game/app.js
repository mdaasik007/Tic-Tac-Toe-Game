// select all buttons
let boxes = document.querySelectorAll(".box");
let resetButton = document.querySelector("#reset-btn");
//adding new btn and all btn

let newBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#message");

// put value for X and O 2 players
let turnO = true; // player X , player 0

// add winning pattern in arrays (use 2 d array)
const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// creating reset function to reset game (note : after creating all after create reset function)

const resetGame = () => {
  turnO = true;
  enableBoxes(); // calling enble boxes funcion
  msgContainer.classList.add("hide");// adding hide class ( it will hide the winnr)
};

// add Event listener for all buttons
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("Box was Clicked"); // Your code to handle the click event will go here
    if (turnO) {
      //player O turn
      box.innerText = "O";
      turnO = false;
    } else {
      // player x turn
      box.innerText = "X";
      turnO = true;
    }
    box.disable = true; // if one time clicked then next time not change
    checkWinner(); // calling the check winner function after created ! important
  });
});

// creating show winner function

// disable and enable function
const disableBoxes = () => {
  // disable all boxes after game win
  for (let box of boxes) {
    box.disabled = true; // disabling
  }
};
// enable function
const enableBoxes = () => {
  // disable all boxes after game win
  for (let box of boxes) {
    box.disabled = false; // disabling
    box.innerText = ""; // removing value ( reset buton)
  }
};

// winner function
const showWinner = (winner) => {
  msg.innerText = `Congratulations, winner is ${winner}`;
  msgContainer.classList.remove("hide");
  disableBoxes(); // calling disable function to find winner and dont overwright in buttons
};

// checking winner ( creating winner function) ! important

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        console.log("Winner", pos1Val);
        showWinner(pos1Val); // pass pos1val to the function
      }
    }
  }
};

newBtn.addEventListener("click",resetGame);
resetButton.addEventListener("click", resetGame);