let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset-btn");
let win_msg = document.querySelector("#winner");
let NewBtn = document.querySelector("#new-game");
let msgcontainer = document.querySelector(".msg_container");

let turno = true;
const winpatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const resetBtn = () => {
    turno = true;
    enableBoxes();
    msgcontainer.classList.add("hide");
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("clicked")
        if (turno == true) {
            box.innerText = "x";
            turno = false;
        }
        else {
            box.innerText = "O";
            turno = true;
        }
        box.disabled = true;

        chekwinner();
    })
});

const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

const showwinner = (winner) => {
    win_msg.innerText = `congratulations, winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableBoxes();
};

const chekwinner = () => {
    let winnerFound = false;

    for (let pattern of winpatterns) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 != "" && pos2 != "" && pos3 != "") {
            if (pos1 === pos2 && pos2 === pos3) {
                console.log("winner", pos1);
                showwinner(pos1);
                winnerFound = true;
                break; 
            }
        }
    }

    if (!winnerFound) {
        let allFilled = true;
        boxes.forEach((box) => {
            if (box.innerText === "") {
                allFilled = false;
            }
        });

        if (allFilled) {
            win_msg.innerText = "Match Tied! Both players played smart 🤝";
            msgcontainer.classList.remove("hide");
        }
    }
};

NewBtn.addEventListener("click", resetBtn);
reset.addEventListener("click", resetBtn);

