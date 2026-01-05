

setInterval(()=>{

const timer = document.getElementById('timer');

const currentTime = Date.now();

const countDownTime = new Date(2069,6,9).getTime();

let remainTime = countDownTime - currentTime;

const days = Math.floor((remainTime)/(1000*60*60*24))
remainTime%1000*60*60*24;

const hours = Math.floor((remainTime)/(1000*60*60))
remainTime%1000*60*60

const minuts = Math.floor((remainTime)/(1000*60))
remainTime%1000*60

const sec = Math.floor((remainTime)/(1000))
remainTime%1000

timer.textContent = ` ${days}:Days ${hours}:hours ${minuts}:minuts ${sec}:sec`;

},1000)

