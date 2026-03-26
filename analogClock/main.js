
const hourHand = document.getElementById('hour-hand')
const minutHand = document.getElementById('minute-hand')
const secondHand = document.getElementById('second-hand')
const date = document.getElementById('date');
const month = document.getElementById('month')

function setRotation(hand, rotation) {
    hand.style.setProperty('--rotation', rotation + 'deg');
}

function clock(){
    const currentDate = new Date();
    const seconds = currentDate.getSeconds();
    const minutes = currentDate.getMinutes();
    const hours = currentDate.getHours();
    const milliseconds = currentDate.getMilliseconds();

    const secondRotation = (seconds / 60) * 360 + (milliseconds /1000) *6;
    const minuteRotation = (minutes + seconds / 60 )/60 *360;
    const hourRotion = (hours + minutes / 60) /12 * 360;

    setRotation(secondHand, secondRotation);
    setRotation(minutHand, minuteRotation);
    setRotation(hourHand, hourRotion);

    date.textContent = currentDate.getDate();
    month.textContent = currentDate.toLocaleString('default', {month: 'short'});
}

clock();
setInterval(clock, 1000);
