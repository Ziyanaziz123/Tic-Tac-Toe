let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newGamebtn = document.querySelector("#new-btn");
let msgContainar = document.querySelector(".msg-containar");
let msg= document.querySelector("#msg")


let turns0 = true;

const winPatterns = [
    [0 , 1 , 2],
    [0 , 3 , 6],
    [0 , 4 , 8],
    [1 , 4 , 7],
    [2 , 5 , 8],
    [2 , 4 , 6],
    [3 , 4 , 5],
    [6 , 7 , 8]
] 
const resetGame = ()=>{
       turns0 = true;
       enableBoxes()
       msgContainar.classList.add("hide")
}


boxes.forEach((box)=>{
   box.addEventListener("click",()=>{
 if (turns0) {
    box.innerHTML = "O";
    turns0 = false

 } else {
    box.innerHTML = "X"
    turns0 = true
    
 }  
 box.disabled = true
 checkwinner()
   })
})

const disableBoxes = ()=>{
    for(let box of boxes){
        box.disabled = true;
    }
}

const enableBoxes = ( ) =>{
    for(let box of boxes){
      box.disabled = false;
      box.innerHTML = ""
    }
}


const showWinner = (winner)=>{
  msg.innerHTML = `congratulations winner is ${winner}`;
  msgContainar.classList.remove("hide");
  disableBoxes()
}


const checkwinner = () =>{
    for(let pattern of winPatterns){

    let pos1 = boxes[pattern[0]].innerHTML;
    let pos2 = boxes[pattern[1]].innerHTML;
    let pos3 = boxes[pattern[2]].innerHTML;
if(pos1 != "" && pos2 !="" && pos3 !=""){
    if (pos1 === pos2 && pos2 === pos3) {
        showWinner(pos1)
        
    }
}

        
    }
}

newGamebtn.addEventListener("click",resetGame);
resetbtn.addEventListener("click",resetGame)

