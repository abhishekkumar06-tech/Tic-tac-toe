const cells= document.querySelectorAll(".cell");

let currentPlayer = "X";

for(let i=0; i<cells.length; i++){
    cells[i].addEventListener("click",  ()=>{

        if (cells[i].textContent != "") return
        
        cells[i].textContent = currentPlayer;

        if(isWinner()){
            setTimeout(()=>{
                alert(`${currentPlayer} wins`)
                reset();
            }, 100)
            return 
        }

        if(isDraw()){
            setTimeout(() => {
                alert(`It's a draw`);
                reset();
            }, 100);
            return 
        }

        currentPlayer = currentPlayer === "X"? "O": "X";

    })
}

const winPatterns = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];


function isWinner(){
    for(let pattern of winPatterns){
        const [a,b,c] =pattern;

        if( cells[a].textContent &&
            cells[a].textContent == cells[b].textContent && 
            cells[a].textContent == cells[c].textContent
        ){
            return true;
        }
    }
    return false;
}

function isDraw(){
    for(let i=0; i<cells.length; i++){
        if(cells[i].textContent == ""){
            return false;
        }
    }
    return true;
}

function reset(){
    for (let i=0; i<cells.length; i++){
        cells[i].textContent ="";

    }
            currentPlayer = "X";
}