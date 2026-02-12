let elements = document.querySelectorAll(".dabba");
let turnX = true; 
let gameOver = false;

let board=["","","","","","","","",""];

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

function checkWinner() {
    for(let pattern of winPatterns){
        let[a,b,c]=pattern;

        if(board[a]!="" && board[a]==board[b] && board[b]==board[c]){
            alert(board[a]+" wins!");
            gameOver=true;
            return;
        }
    }
    if(!board.includes("")){
        alert("Draw!");
        gameOver = true;
    }
}

elements.forEach((element, index)=>{
    element.addEventListener("click", () => {
        if(board[index] !== ""||gameOver){ 
            return;
        }
        if(turnX){
            element.textContent = "X";
            board[index] = "X";
        }
        else{
            element.textContent = "O";
            board[index] = "O";
        }
        turnX=!turnX;
        checkWinner();
    });
});

/*
constraints: 
1. not duplicate (first x then o...)
2. if row/col/diag is same (x or o)... alert win
3. if not and all full then draw
*/