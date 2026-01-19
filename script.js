const targetDate = new Date("January 19, 2026 14:00:00").getTime();

const updateCountdown = () => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    // Time calculations
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    // Update the HTML
    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;

    // If countdown finishes
    if (difference < 0) {
        clearInterval(timerInterval);
        document.getElementById("countdown").innerHTML = "<h2>DOOMSDAY IS HERE</h2>";
    }
};

// Run every second
const timerInterval = setInterval(updateCountdown, 1000);
updateCountdown(); // Run immediately on load
