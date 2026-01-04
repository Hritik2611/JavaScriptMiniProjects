
function displayTime (){
    // let setTime = ;

    const now = new Date();

    let hours = now.getHours();
    const AMPM = hours >=12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    hours = hours.toString().padStart(2,0)

    let minutes = now.getMinutes().toString().padStart(2,0);
    let seconds = now.getSeconds().toString().padStart(2,0);
    const timeString = `${hours}: ${minutes}: ${seconds} ${AMPM}`;

    document.getElementById("clock").textContent = timeString;
}

displayTime()
setInterval(displayTime, 1000)