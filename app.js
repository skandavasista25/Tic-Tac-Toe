let boxes = document.querySelectorAll(".box");
let reset = document.querySelector(".reset");

let turnO = true;
let gameOver = false;
let winnerMsg = null;



boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (gameOver) return;

        if (box.innerText !== "") return;

        if (turnO) {
            box.innerText = "O";
            box.style.color = "#F5F5DC";
            box.style.backgroundImage = "url('background.jpg')";
            turnO = false;
        } else {
            box.innerText = "X";
            box.style.color = "#F5F5DC";
            box.style.backgroundImage = "url('backgroundX.jpg')";
            turnO = true;
        }

        checkWinner();
        checkDraw();
    });
});

reset.addEventListener("click", () => {
    boxes.forEach((box) => {
        box.innerText = "";
        box.style.color = "";
        box.style.textDecoration = "none";
        box.style.backgroundImage = "none";
    });
    

    turnO = true;
    gameOver = false;

    if (winnerMsg) {
        winnerMsg.remove();
        winnerMsg = null;
    }
});
function checkDraw() {
    let isDraw = true;

    boxes.forEach((box) => {
        if (box.innerText === "") {
            isDraw = false;
        }
    });

    if (isDraw && !gameOver) {
        if (winnerMsg) {
            winnerMsg.remove();
        }

        winnerMsg = document.createElement("div");
        winnerMsg.innerText = "🤝 Game Over! It's a Draw!";
        winnerMsg.style.color = "white";
        winnerMsg.style.fontSize = "30px";
        winnerMsg.style.fontWeight = "bold";
        winnerMsg.style.marginTop = "20px";

        reset.after(winnerMsg);

        gameOver = true;
    }
}

function showWinner(player) {
    if (winnerMsg) {
        winnerMsg.remove();
    }

    winnerMsg = document.createElement("div");
    winnerMsg.innerText = `Congrats! \n Player ${player} Wins! `;
    winnerMsg.style.color = "white";
    winnerMsg.style.fontSize = "30px";
    winnerMsg.style.marginTop = "20px";
    winnerMsg.style.fontWeight = "bold";

    reset.after(winnerMsg);

    gameOver = true;
}

function strikeBoxes(a, b, c) {
    boxes[a].style.textDecoration = "line-through";
    boxes[b].style.textDecoration = "line-through";
    boxes[c].style.textDecoration = "line-through";
}

function checkWinner() {

    // O Wins

    if (boxes[0].innerText == "O" && boxes[1].innerText == "O" && boxes[2].innerText == "O") {
        strikeBoxes(0, 1, 2);
        showWinner("O");
    }
    else if (boxes[3].innerText == "O" && boxes[4].innerText == "O" && boxes[5].innerText == "O") {
        strikeBoxes(3, 4, 5);
        showWinner("O");
    }
    else if (boxes[6].innerText == "O" && boxes[7].innerText == "O" && boxes[8].innerText == "O") {
        strikeBoxes(6, 7, 8);
        showWinner("O");
    }
    else if (boxes[0].innerText == "O" && boxes[3].innerText == "O" && boxes[6].innerText == "O") {
        strikeBoxes(0, 3, 6);
        showWinner("O");
    }
    else if (boxes[1].innerText == "O" && boxes[4].innerText == "O" && boxes[7].innerText == "O") {
        strikeBoxes(1, 4, 7);
        showWinner("O");
    }
    else if (boxes[2].innerText == "O" && boxes[5].innerText == "O" && boxes[8].innerText == "O") {
        strikeBoxes(2, 5, 8);
        showWinner("O");
    }
    else if (boxes[0].innerText == "O" && boxes[4].innerText == "O" && boxes[8].innerText == "O") {
        strikeBoxes(0, 4, 8);
        showWinner("O");
    }
    else if (boxes[2].innerText == "O" && boxes[4].innerText == "O" && boxes[6].innerText == "O") {
        strikeBoxes(2, 4, 6);
        showWinner("O");
    }

    // X Wins

    else if (boxes[0].innerText == "X" && boxes[1].innerText == "X" && boxes[2].innerText == "X") {
        strikeBoxes(0, 1, 2);
        showWinner("X");
    }
    else if (boxes[3].innerText == "X" && boxes[4].innerText == "X" && boxes[5].innerText == "X") {
        strikeBoxes(3, 4, 5);
        showWinner("X");
    }
    else if (boxes[6].innerText == "X" && boxes[7].innerText == "X" && boxes[8].innerText == "X") {
        strikeBoxes(6, 7, 8);
        showWinner("X");
    }
    else if (boxes[0].innerText == "X" && boxes[3].innerText == "X" && boxes[6].innerText == "X") {
        strikeBoxes(0, 3, 6);
        showWinner("X");
    }
    else if (boxes[1].innerText == "X" && boxes[4].innerText == "X" && boxes[7].innerText == "X") {
        strikeBoxes(1, 4, 7);
        showWinner("X");
    }
    else if (boxes[2].innerText == "X" && boxes[5].innerText == "X" && boxes[8].innerText == "X") {
        strikeBoxes(2, 5, 8);
        showWinner("X");
    }
    else if (boxes[0].innerText == "X" && boxes[4].innerText == "X" && boxes[8].innerText == "X") {
        strikeBoxes(0, 4, 8);
        showWinner("X");
    }
    else if (boxes[2].innerText == "X" && boxes[4].innerText == "X" && boxes[6].innerText == "X") {
        strikeBoxes(2, 4, 6);
        showWinner("X");
    }
}