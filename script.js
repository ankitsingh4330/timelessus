const messages = [
    "Distance means so little when someone means so much.",
    "Every day I wake up, you are my first thought.",
    "I might not be there to hold your hand, but I hold you in my heart every single day.",
    "Counting down the days until I can finally see you.",
    "I love you more than words can express, Manya. ❤️"
];

const whisperWords = ["Beautiful", "My Everything", "Gorgeous", "Miss You", "Perfect", "Soulmate", "Love You", "Cute"];

document.addEventListener('DOMContentLoaded', () => {
    // 1. Interactive Fireflies / Lanterns Trail
    let lastMouseTime = 0;
    function spawnFirefly(x, y) {
        const now = Date.now();
        if (now - lastMouseTime > 40) {
            lastMouseTime = now;
            const isLantern = Math.random() > 0.85;
            const firefly = document.createElement('div');
            firefly.classList.add('firefly');
            
            const tx = (Math.random() - 0.5) * 150;
            const ty = - (Math.random() * 200 + 100); 
            firefly.style.setProperty('--tx', `${tx}px`);
            firefly.style.setProperty('--ty', `${ty}px`);
            
            if (isLantern) {
                firefly.style.width = '12px';
                firefly.style.height = '16px';
                firefly.style.borderRadius = '3px';
                firefly.style.background = 'radial-gradient(circle, #ffeedb, #ff7b00)';
                firefly.style.filter = 'drop-shadow(0 0 12px #ff7b00)';
            } else {
                firefly.style.width = '7px';
                firefly.style.height = '7px';
                firefly.style.borderRadius = '50%';
                firefly.style.background = 'radial-gradient(circle, #ffea00, #ffb700)';
                firefly.style.filter = 'drop-shadow(0 0 8px #ffea00)';
            }
            
            firefly.style.left = `${x - 4}px`;
            firefly.style.top = `${y - 4}px`;
            document.body.appendChild(firefly);
            setTimeout(() => firefly.remove(), 2500);
        }
    }

    document.addEventListener('mousemove', (e) => spawnFirefly(e.clientX, e.clientY));
    document.addEventListener('touchmove', (e) => {
        if(e.touches.length > 0) {
            spawnFirefly(e.touches[0].clientX, e.touches[0].clientY);
        }
    }, {passive: true});

    // 2. Floating Whispers Background Effect
    const whispersContainer = document.getElementById('whispers-container');
    function createWhisper() {
        const whisper = document.createElement('div');
        whisper.classList.add('whisper');
        whisper.innerText = whisperWords[Math.floor(Math.random() * whisperWords.length)];
        whisper.style.left = `${Math.random() * 80 + 10}vw`;
        whisper.style.top = `${Math.random() * 80 + 10}vh`;
        whisper.style.fontSize = `${Math.random() * 1.5 + 1.5}rem`;
        whispersContainer.appendChild(whisper);
        setTimeout(() => whisper.remove(), 10000); 
    }
    setInterval(createWhisper, 4000);
    createWhisper(); setTimeout(createWhisper, 2000);

    // 3. Background heart particles
    const heartContainer = document.getElementById('background-layer');
    const colors = ['#ff4d6d', '#ff758f', '#ffb3c6', '#c9184a'];
    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        const size = Math.random() * 15 + 8;
        heart.style.width = `${size}px`; heart.style.height = `${size}px`;
        heart.style.left = `${Math.random() * 100}vw`;
        
        const duration = Math.random() * 4 + 5;
        heart.style.animationDuration = `${duration}s`;
        heart.style.animationDelay = `${Math.random() * 5}s`;
        
        const color = colors[Math.floor(Math.random() * colors.length)];
        heart.style.background = color;
        heart.style.filter = `drop-shadow(0 0 10px ${color})`;
        
        heart.style.setProperty('--swing-end', `${(Math.random() - 0.5) * 200}px`);
        heartContainer.appendChild(heart);
        setTimeout(() => heart.remove(), (duration + 5) * 1000);
    }
    for(let i = 0; i < 25; i++) setTimeout(createHeart, Math.random() * 3000);
    setInterval(createHeart, 600);

    // 4. Click Explosion Logic
    function createExplosion(x, y) {
        const explosionContainer = document.createElement('div');
        explosionContainer.style.position = 'absolute';
        explosionContainer.style.top = '0'; explosionContainer.style.left = '0';
        explosionContainer.style.width = '100%'; explosionContainer.style.height = '100%';
        explosionContainer.style.pointerEvents = 'none'; explosionContainer.style.zIndex = '9999';
        document.body.appendChild(explosionContainer);

        for(let i = 0; i < 40; i++) {
            const heart = document.createElement('div');
            heart.classList.add('heart', 'explosion-heart');
            const color = colors[Math.floor(Math.random() * colors.length)];
            heart.style.background = color; heart.style.filter = `drop-shadow(0 0 10px ${color})`;
            heart.style.left = `${x}px`; heart.style.top = `${y}px`;
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 150 + 50; 
            heart.style.setProperty('--tx', `${Math.cos(angle) * velocity}px`);
            heart.style.setProperty('--ty', `${Math.sin(angle) * velocity}px`);
            explosionContainer.appendChild(heart);
        }
        setTimeout(() => explosionContainer.remove(), 2000);
    }

    // 5. Envelope Click Handler
    const envelopeElement = document.getElementById('envelope-element');
    if (envelopeElement) {
        envelopeElement.addEventListener('click', function() {
            this.classList.toggle('open');
            const instruction = document.querySelector('.click-instruction');
            if (instruction && this.classList.contains('open')) {
                instruction.style.display = 'none'; // hide instruction on open
            }
        });
    }

    // 6. App State & Audio Management
    const startBtn = document.getElementById('start-btn');
    const startScreen = document.getElementById('start-screen');
    const messageScreen = document.getElementById('message-screen');
    const typewriterElement = document.getElementById('typewriter-text');
    const finalContent = document.getElementById('final-content');
    const bgMusic = document.getElementById('bg-music');
    const envelopeWrapper = document.getElementById('envelope-wrapper');
    
    startBtn.addEventListener('click', (e) => {
        createExplosion(e.clientX, e.clientY);
        bgMusic.volume = 0.5;
        bgMusic.play().catch(err => console.log('Audio autoplay blocked', err));

        startScreen.classList.remove('active');
        setTimeout(() => {
            startScreen.style.display = 'none';
            messageScreen.style.display = 'flex';
            void messageScreen.offsetWidth; 
            messageScreen.classList.add('active');
            setTimeout(startTypewriter, 1500);
        }, 1200);
    });
    
    // 7. Typewriter Flow and Final Reveal
    function startTypewriter() {
        let currentMessageIndex = 0;
        
        function typeMessage(message, callback) {
            typewriterElement.innerHTML = '';
            
            const chars = [...message]; 
            chars.forEach((char, index) => {
                const span = document.createElement('span');
                span.innerHTML = char === ' ' ? '&nbsp;' : char;
                span.className = 'char-pop';
                span.style.animationDelay = `${index * 0.04}s`; 
                typewriterElement.appendChild(span);
            });
            
            const totalWaitTime = (chars.length * 0.04 + 1.0) * 1000 + 2500;
            setTimeout(callback, totalWaitTime);
        }
        
        function typeNext() {
            if (currentMessageIndex < messages.length) {
                if (currentMessageIndex === messages.length - 1) {
                    typeMessage(messages[currentMessageIndex], () => {
                        typewriterElement.style.animation = 'floating 5s ease-in-out infinite';
                        
                        // Reveal polaroids and big heart
                        finalContent.style.display = 'block';
                        
                        const bigHeart = document.createElement('div');
                        bigHeart.innerHTML = '❤️';
                        bigHeart.className = 'final-heart';
                        document.getElementById('final-heart-container').appendChild(bigHeart);

                        // Reveal envelope smoothly after polaroids
                        setTimeout(() => {
                            if (envelopeWrapper) envelopeWrapper.classList.add('show');
                        }, 2000);
                    });
                } else {
                    typeMessage(messages[currentMessageIndex], () => {
                        typewriterElement.style.opacity = '0';
                        setTimeout(() => {
                            currentMessageIndex++;
                            typewriterElement.innerHTML = '';
                            typewriterElement.style.opacity = '1';
                            typeNext();
                        }, 1200); 
                    });
                }
            }
        }
        
        typeNext();
    }

});
