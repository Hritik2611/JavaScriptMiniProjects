
const form = document.querySelector('form');

form.addEventListener('submit', (e)=>{
    e.preventDefault()

    const YourName = document.getElementById("your-name");

    const crushName = document.getElementById("crush-name");

    const len1 = YourName.value.length; // find the length of your name
    const len2 = crushName.value.length

    const res = Math.pow(len1+len2, 3)%101  // esme hum lengths ko add krke uska qube(power three) kr rhe hai and fir uska Mod le rhe 101 se jo ki hume 0-100 ke beech ki ek value dega 

    const showResult = document.querySelector('h1');
    showResult.textContent = `Result: ${res} %`

})