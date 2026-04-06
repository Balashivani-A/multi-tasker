let currentGame; 
let score = 0;

function updateScore(val){ 
  score += val; 
  document.getElementById('score').innerText = "Score: " + score; 
  localStorage.setItem('score', score); 
}

window.onload = ()=>{
  score = parseInt(localStorage.getItem('score')) || 0; 
  updateScore(0); 
};

function loadGame(g){ 
  if(g==='tic') startTic(); 
  if(g==='snake') startSnake(); 
  if(g==='quiz') startQuiz(); 
  if(g==='water') startWater(); 
  if(g==='ludo') startLudo(); 
  if(g==='sudoku') startSudoku(); 
  if(g==='plane') startPlane(); 
  if(g==='hill') startHill(); 
}

function pauseGame(){ currentGame?.pause?.(); } 
function resumeGame(){ currentGame?.resume?.(); } 
function restartGame(){ currentGame?.restart?.(); }

function motivate(){ alert("🔥 Try again! You got this!"); } 
function vibrate(){ navigator.vibrate?.(200); }
