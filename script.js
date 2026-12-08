const time = document.getElementById("time");
const timeformat = document.getElementById("timeformat");

document.addEventListener("DOMContentLoaded", () => {
    setInterval(showTime, 1000);
});

const showTime = () => {
    let date = new Date();

    let hr = date.getHours();
    let mins = date.getMinutes();
    let secs = date.getSeconds();

    // Determine AM or PM
    let format = hr >= 12 ? "PM" : "AM";

    // Convert 24-hour to 12-hour format
    hr = hr % 12;
    hr = hr ? hr : 12; // if 0, show 12 instead

    // Add leading zero
    hr = hr < 10 ? `0${hr}` : hr;
    mins = mins < 10 ? `0${mins}` : mins;
    secs = secs < 10 ? `0${secs}` : secs;

    // Display time
    time.innerHTML = `${hr}:${mins}:${secs}`;
    timeformat.innerHTML = format;
};
