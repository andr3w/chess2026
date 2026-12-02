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
        }
    }
}
