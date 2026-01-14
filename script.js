const messages = [
    "Are you sure?",
    "Really sure??",
    "Pookie please...",
    "Think again!",
    "Don't do this to me :(",
    "I will be very sad...",
    "I will be very very very sad...",
    "Ok fine, I will stop asking...",
    "Just kidding, PLEASE SAY YES ❤️"
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.getElementById('no-btn');
    const yesButton = document.querySelector('.yes-button');
    
    // 1. Change the text of the No button
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    
    // 2. Make the Yes button grow
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
    yesButton.style.padding = `${currentSize * 0.8}px ${currentSize * 1.2}px`;
}

function handleYesClick() {
    document.querySelector('.container').innerHTML = `
        <h1 class="header_text">Yayyyyy!!! ❤️</h1>
        <p style="color: white; font-size: 2.5rem;">I knew you'd say yes! 🥰</p>
    `;
}

// Background Heart Animation logic
function createHeart() {
    const container = document.getElementById('hearts-container');
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 3 + 2 + "s";
    heart.style.opacity = Math.random();
    container.appendChild(heart);
    setTimeout(() => { heart.remove(); }, 5000);
}

setInterval(createHeart, 300);