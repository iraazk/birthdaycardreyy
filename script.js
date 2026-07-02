// State
let player;
let isMusicPlaying = false;

// Elements
const sceneTease = document.getElementById('scene-tease');
const sceneChase = document.getElementById('scene-chase');
const sceneReveal = document.getElementById('scene-reveal');

const btnTease = document.getElementById('btn-tease');
const btnChase = document.getElementById('btn-chase');

// --- Audio Setup ---
function startMusic() {
    if (!isMusicPlaying) {
        const bgMusic = document.getElementById('bg-music');
        if (bgMusic) {
            bgMusic.volume = 0.5;
            bgMusic.play().catch(e => console.log("Audio autoplay prevented", e));
        }
        isMusicPlaying = true;
    }
}

// --- Background Doodles Generator ---
function createDoodles() {
    const container = document.querySelector('.doodles-container');
    const svgTypes = [
        // Star
        `<svg class="doodle star" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L14.4 9.6H22L15.8 14.4L18.2 22L12 17.2L5.8 22L8.2 14.4L2 9.6H9.6L12 2Z"/></svg>`,
        // Leaf
        `<svg class="doodle leaf" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C12 2 4 6 4 14C4 18 8 22 12 22C16 22 20 18 20 14C20 6 12 2 12 2Z"/></svg>`,
        // Balloon
        `<svg class="doodle balloon" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C12 2 6 5 6 11C6 16 10 19 11 22L12 24L13 22C14 19 18 16 18 11C18 5 12 2 12 2Z"/></svg>`
    ];

    const numDoodles = window.innerWidth < 480 ? 15 : 30;

    for (let i = 0; i < numDoodles; i++) {
        const svgString = svgTypes[Math.floor(Math.random() * svgTypes.length)];
        const parser = new DOMParser();
        const doc = parser.parseFromString(svgString, 'image/svg+xml');
        const svgElement = doc.documentElement;

        // Random positioning
        svgElement.style.left = `${Math.random() * 100}vw`;
        svgElement.style.top = `${Math.random() * 100}vh`;
        
        // Random size
        const size = 20 + Math.random() * 30;
        svgElement.style.width = `${size}px`;
        svgElement.style.height = `${size}px`;
        
        // Random animation delay
        svgElement.style.animationDelay = `${Math.random() * 5}s`;
        svgElement.style.animationDuration = `${4 + Math.random() * 4}s`;

        container.appendChild(svgElement);
    }
}

// --- Interactions ---

// Scene 1 to Scene 2
btnTease.addEventListener('click', () => {
    startMusic();
    
    sceneTease.classList.remove('active');
    setTimeout(() => {
        sceneChase.classList.add('active');
    }, 500); // Wait for fade out
});

// Scene 2 - Chase button logic
let escapes = 0;
const maxEscapes = 5; // Allow user to catch it after a few tries if on mobile, or just make it very hard.

function moveButton(e) {
    // If it's a touch event, it's harder to chase, so we count escapes differently or let them catch it easier.
    if (escapes >= maxEscapes) return; // After max escapes, it stops moving
    
    escapes++;
    
    const wrapper = document.querySelector('.mascot-wrapper');
    const wrapperRect = wrapper.getBoundingClientRect();
    
    // Calculate random position around the wrapper
    const maxRadius = 150;
    const angle = Math.random() * Math.PI * 2;
    const distance = 50 + Math.random() * maxRadius;
    
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;
    
    btnChase.style.transform = `translate(${x}px, ${y}px)`;
}

// Use mouseover for desktop and touchstart for mobile to trigger running away
btnChase.addEventListener('mouseover', moveButton);
btnChase.addEventListener('touchstart', (e) => {
    if (escapes < maxEscapes) {
        e.preventDefault(); // Prevent click if running away
        moveButton(e);
    }
});

// Scene 2 to Scene 3
btnChase.addEventListener('click', () => {
    sceneChase.classList.remove('active');
    
    // Launch Confetti
    fireConfetti();
    
    setTimeout(() => {
        sceneReveal.classList.add('active');
    }, 500);
});

function fireConfetti() {
    const duration = 3000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#9CB49F', '#7A907D', '#E8D385', '#F0B3B3']
        });
        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#9CB49F', '#7A907D', '#E8D385', '#F0B3B3']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}

// Initialize
window.addEventListener('DOMContentLoaded', () => {
    createDoodles();
});
