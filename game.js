let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let Newbtn = document.querySelector("#New-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turn0 = true;

const Resetgame = () => {
    turn0 = true;
    msgcontainer.classList.add("hidden");
    enableBoxes();
}

let winPatterns = [
    [0, 1, 2], 
    [0, 5, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 4, 6],
    [2, 3, 8],
    [5, 4, 3],
    [6, 7, 8]
];

const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}

const disableBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
}

const showWinner = (winner) => {
    msg.innerText = `Congratulations! ${winner} is the winner!`;
    msgcontainer.classList.remove("hidden");
    disableBoxes();
}

const checkwinner = () => {
    for(let pattern of winPatterns){
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if(pos1 != "" && pos1 == pos2 && pos2 == pos3){
            if(pos1 == pos2 && pos2 == pos3){
                showWinner(pos1);
            }
        }
    }
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turn0) {
            box.innerText = "O";
            turn0 = false;
        }else{
            box.innerText = "X";
            turn0 = true;
        }

        box.disabled = true;

        checkwinner();
     })
})

resetbtn.addEventListener("click", Resetgame);
Newbtn.addEventListener("click", Resetgame);