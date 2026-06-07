let score=0;
let currentNumber=0;
let gameInterval;
let timerInterval;
let timeLeft=60;

const number=document.getElementById('number');
const scoreText=document.getElementById('score');
const timer=document.getElementById('timer');
const message=document.getElementById('message');

for(let i=1;i<=10;i++){
 let btn=document.createElement('button');
 btn.textContent=i;
 btn.onclick=()=>{
   if(i===currentNumber){
      score++;
      scoreText.textContent=score;
   }
 };
 document.getElementById('keypad').appendChild(btn);
}

document.getElementById('startBtn').onclick=()=>{
score=0;
 timeLeft=60;
 scoreText.textContent=score;
 timer.textContent=timeLeft;
 message.textContent='';

 gameInterval=setInterval(()=>{
   currentNumber=Math.floor(Math.random()*10)+1;
   number.textContent=currentNumber;
 },500);

 timerInterval=setInterval(()=>{
   timeLeft--;
   timer.textContent=timeLeft;
if(timeLeft<=0){
      clearInterval(gameInterval);
      clearInterval(timerInterval);
      message.textContent='Fin du jeu';
   }
 },1000);
};

