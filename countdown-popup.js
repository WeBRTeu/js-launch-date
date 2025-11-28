class CountdownPopup {
    constructor(options = {}) {
        this.targetDate = options.targetDate || "2025-12-31T23:59:59";
        this.title = options.title || "Countdown";
        this.description = options.description || "";
        this.init();
    }

    init() {
        this.injectStyles();
        this.createElements();
        this.startCountdown();
    }

    injectStyles() {
        const style = document.createElement("style");
        style.textContent = `
#countdownOverlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.75);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 99999;
}
#countdownPopup {
    position: relative;
    text-align: center;
    background: rgba(0,0,0,0.85);
    padding: 30px;
    border-radius: 15px;
    backdrop-filter: blur(10px);
    border: 1px solid lime;
    box-shadow: 0 10px 30px rgba(0,0,0,0.9);
    max-width: 90vw;
    color: lime;
    font-family: system-ui, Arial, sans-serif;
}
#countdownPopup h2 {
    font-size: 2.5rem;
    margin-bottom: 30px;
    text-shadow: 0 2px 4px rgba(0,0,0,0.8);
}
.countdown-row {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 30px;
    margin: 20px 0;
}
.countdown-unit {
    display: flex;
    flex-direction: column;
    align-items: center;
}
.countdown-unit .number {
    font-size: 3rem;
    font-weight: bold;
    color: lime;
    text-shadow: 0 2px 4px rgba(0,0,0,0.8);
}
.countdown-unit .label {
    margin-top: 5px;
    font-size: 0.9rem;
    color: lime;
    text-transform: uppercase;
    letter-spacing: 1px;
}
.countdown-description {
    font-size: 1.2rem;
    margin-top: 20px;
    color: #f30;
    font-weight: bold;
    text-shadow: 0 1px 2px rgba(0,0,0,0.8);
}
        `;
        document.head.appendChild(style);
    }

    createElements() {
        this.overlay = document.createElement("div");
        this.overlay.id = "countdownOverlay";

        this.popup = document.createElement("div");
        this.popup.id = "countdownPopup";

        this.popup.innerHTML = `
            <h2>${this.title}</h2>
            <div class="countdown-row" id="countdownRow">
                <div class="countdown-unit">
                    <div class="number" id="days">0</div>
                    <div class="label">Zile</div>
                </div>
                <div class="countdown-unit">
                    <div class="number" id="hours">0</div>
                    <div class="label">Ore</div>
                </div>
                <div class="countdown-unit">
                    <div class="number" id="minutes">0</div>
                    <div class="label">Minute</div>
                </div>
                <div class="countdown-unit">
                    <div class="number" id="seconds">0</div>
                    <div class="label">Secunde</div>
                </div>
            </div>
            <div class="countdown-description">${this.description}</div>
        `;

        this.overlay.appendChild(this.popup);
        document.body.appendChild(this.overlay);
    }

    startCountdown() {
        const target = new Date(this.targetDate).getTime();

        const update = () => {
            const now = new Date().getTime();
            const distance = target - now;

            if (distance < 0) {
                document.getElementById('days').textContent = 0;
                document.getElementById('hours').textContent = 0;
                document.getElementById('minutes').textContent = 0;
                document.getElementById('seconds').textContent = 0;
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            document.getElementById('days').textContent = days;
            document.getElementById('hours').textContent = hours;
            document.getElementById('minutes').textContent = minutes;
            document.getElementById('seconds').textContent = seconds;
        };

        update();
        this.interval = setInterval(update, 1000);
    }

    close() {
        clearInterval(this.interval);
        this.overlay.remove();
    }
}

/* ---- Auto-init la DOM ready ---- */
document.addEventListener("DOMContentLoaded", () => {
    window.countdownPopup = new CountdownPopup({
        targetDate: "2025-12-31T00:00:00",
        title: "Countdown până la 2025",
        description: "Rămâneți aproape pentru eveniment!"
    });
});

