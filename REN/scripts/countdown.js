// Full countdown.js content
function startCountdown(duration) {
    let timer = duration, seconds;
    setInterval(function () {
        seconds = parseInt(timer % 60, 10);
        seconds = seconds < 10 ? "0" + seconds : seconds;
        console.log(seconds);
        if (--timer < 0) {
            clearInterval(this);
        }
    }, 1000);
}
startCountdown(60); // Example start for 1 minute countdown
