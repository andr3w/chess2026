//"♘♗♖♕♔♟♞♝♜♛♚",
const init = [
    "♜♞♝♛♚♝♞♜",
    "♟♟♟♟♟♟♟♟",
    "        ",
    "        ",
    "        ",
    "        ",
    "♙♙♙♙♙♙♙♙",
    "♖♘♗♕♔♗♘♖"
];
//Code to create a 8x8 board of gray and white squares
for(let r = 0;r<8;r++){
    let row = document.createElement("div");
    row.classList.add("row");
    document.getElementById("chessboard").appendChild(row);
    for (let c = 0;c<8;c++){
        let square = document.createElement("div");
        square.id = `s${r}${c}`;
        if ((c+r)%2==1){
            square.classList.add("gray");
        }
        square.classList.add("square");
        row.appendChild(square);
        if (init[r][c]!=" "){
            let piece = document.createElement("div");
            piece.classList.add("piece");
            piece.innerText = init[r][c];
            square.appendChild(piece);
        }else{
            addBlank(square);
        }
    }
}

document.querySelectorAll(".square").forEach(square=>{
    square.onclick = event =>{
        let src = document.body.querySelector(".selected .piece");
        if (src){
            //Second click
            let dst = square;
            makeMove(src.parentElement.id, dst.id);
        }else{
            //First click
            square.classList.add("selected");
        }
    }
})

function addBlank(square){
    let blank = document.createElement("div");
    blank.classList.add("blank");
    blank.innerHTML = "&nbsp;";
    square.appendChild(blank);
}
function makeMove(src,dst){
    console.log(`Moving ${src} to ${dst}`);
    document.getElementById(dst).replaceChildren(document.getElementById(src).firstChild);
    addBlank(document.getElementById(src));
    document.querySelectorAll(".selected").forEach(square=>{
        square.classList.remove("selected");
    });
}