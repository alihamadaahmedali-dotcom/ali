const clock = document.getElementById("clock");

function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    hours = hours.toString().padStart(2, "0");
    minutes = minutes.toString().padStart(2, "0");
    seconds = seconds.toString().padStart(2, "0");

    clock.innerHTML = `${hours}:${minutes}:${seconds}`;
}

updateClock();

setInterval(updateClock, 1000);

