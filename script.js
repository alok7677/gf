// Create floating hearts
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 7000);
}

// Continuous hearts
setInterval(createHeart, 400);

// Personalize name
document.getElementById('proposal-name').textContent = 'faaaa, Will You Marry Me?'; // CHANGE NAME HERE!

function acceptProposal() {
    document.getElementById('proposal-container').style.display = 'none';
    document.getElementById('success-screen').style.display = 'block';
    createFireworks();
}

function createFireworks() {
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const star = document.createElement('div');
            star.innerHTML = '✨';
            star.style.cssText = `
                position: fixed;
                left: ${Math.random() * 100}vw;
                top: ${Math.random() * 100}vh;
                font-size: 2rem;
                pointer-events: none;
                animation: float 2s ease-out forwards;
                z-index: 1000;
            `;
            document.body.appendChild(star);
            setTimeout(() => star.remove(), 2000);
        }, i * 80);
    }
}