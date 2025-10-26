let hr = document.getElementById("hr");
let min = document.getElementById("min");
let sec = document.getElementById("sec");

function displayTime() {
    let date = new Date();
    let hour = date.getHours();
    let minute = date.getMinutes();
    let second = date.getSeconds();
    let ms = date.getMilliseconds();

    // Smooth rotations
    let hRotation = 30 * hour + 0.5 * minute + 0.5 * (second / 60);
    let mRotation = 6 * minute + 0.1 * second;
    let sRotation = 6 * second + (6 * ms) / 1000;

    hr.style.transform = `rotate(${hRotation}deg)`;
    min.style.transform = `rotate(${mRotation}deg)`;
    sec.style.transform = `rotate(${sRotation}deg)`;
}

// Update often for smooth effect
setInterval(displayTime, 5);
