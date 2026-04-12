// Countdown.js

const countdown = (endDate) => {
    const end = new Date(endDate).getTime();
    const timer = setInterval(() => {
        const now = new Date().getTime();
        const distance = end - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        console.log(`${days}d ${hours}h ${minutes}m ${seconds}s`);

        if (distance < 0) {
            clearInterval(timer);
            console.log('Countdown ended');
        }
    }, 1000);
};

// Example usage:
// countdown('2026-04-13T00:00:00');