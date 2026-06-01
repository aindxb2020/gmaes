const emojis = [
"🚀","🚀",
"🎮","🎮",
"⚡","⚡",
"🤖","🤖",
"🔥","🔥",
"🌟","🌟",
"💎","💎",
"👑","👑"
];

const board = document.getElementById("game-board");

let firstCard = null;
let secondCard = null;
let lockBoard = false;

let moves = 0;
let xp = 0;
let timer = 0;

function shuffle(arr){
  return arr.sort(()=>Math.random()-0.5);
}

function createBoard(){

  board.innerHTML="";

  shuffle([...emojis]).forEach(emoji=>{

    const card = document.createElement("div");

    card.classList.add("card");

    card.innerHTML=`
      <div class="front">?</div>
      <div class="back">${emoji}</div>
    `;

    card.dataset.emoji = emoji;

    card.addEventListener("click",flipCard);

    board.appendChild(card);
  });
}

function flipCard(){

  if(lockBoard) return;

  if(this===firstCard) return;

  this.classList.add("flip");

  if(!firstCard){
    firstCard=this;
    return;
  }

  secondCard=this;

  moves++;
  document.getElementById("moves").textContent=moves;

  if(firstCard.dataset.emoji===secondCard.dataset.emoji){

    xp+=25;
    document.getElementById("xp").textContent=xp;

    firstCard=null;
    secondCard=null;

    checkWin();

  }else{

    lockBoard=true;

    setTimeout(()=>{

      firstCard.classList.remove("flip");
      secondCard.classList.remove("flip");

      firstCard=null;
      secondCard=null;

      lockBoard=false;

    },900);
  }
}

function checkWin(){

  const cards =
  document.querySelectorAll(".card");

  const flipped =
  document.querySelectorAll(".flip");

  if(cards.length===flipped.length){

    document.getElementById("winModal")
    .style.display="flex";

    launchConfetti();
  }
}

function closeModal(){

  document.getElementById("winModal")
  .style.display="none";

  restartGame();
}

function restartGame(){

  moves=0;
  xp=0;
  timer=0;

  document.getElementById("moves")
  .textContent=0;

  document.getElementById("xp")
  .textContent=0;

  document.getElementById("timer")
  .textContent=0;

  firstCard=null;
  secondCard=null;
  lockBoard=false;

  createBoard();
}

document
.getElementById("restart")
.addEventListener("click",restartGame);

setInterval(()=>{
  timer++;
  document.getElementById("timer")
  .textContent=timer;
},1000);

function launchConfetti(){

  for(let i=0;i<60;i++){

    const confetti=
    document.createElement("div");

    confetti.innerHTML="✨";

    confetti.style.position="fixed";
    confetti.style.left=Math.random()*100+"vw";
    confetti.style.top="-20px";
    confetti.style.fontSize="25px";

    document.body.appendChild(confetti);

    confetti.animate([
      {transform:"translateY(0)"},
      {transform:"translateY(100vh)"}
    ],{
      duration:2500+Math.random()*2000
    });

    setTimeout(()=>{
      confetti.remove();
    },4000);
  }
}

createBoard();