
/* ==============================
   NOVA 2.0 - JAVASCRIPT ENGINE
================================ */

document.addEventListener("DOMContentLoaded", () => {

    // LOADER
    const loader = document.getElementById("loader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            loader?.classList.add("hidden");
        }, 2100);
    });

    // CUSTOM CURSOR
    const dot = document.querySelector(".cursor-dot");
    const outline = document.querySelector(".cursor-outline");

    let mouseX = 0;
    let mouseY = 0;
    let outlineX = 0;
    let outlineY = 0;

    if (window.matchMedia("(pointer: fine)").matches) {
        document.addEventListener("mousemove", (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            dot.style.left = mouseX + "px";
            dot.style.top = mouseY + "px";
        });

        function animateCursor() {
            outlineX += (mouseX - outlineX) * 0.15;
            outlineY += (mouseY - outlineY) * 0.15;

            outline.style.left = outlineX + "px";
            outline.style.top = outlineY + "px";

            requestAnimationFrame(animateCursor);
        }

        animateCursor();

        document.querySelectorAll("a, button").forEach(element => {
            element.addEventListener("mouseenter", () => {
                outline.classList.add("hover");
            });

            element.addEventListener("mouseleave", () => {
                outline.classList.remove("hover");
            });
        });
    }

    // MOBILE MENU
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    menuToggle?.addEventListener("click", () => {
        navLinks.classList.toggle("open");
    });

    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
        });
    });

    // ACTIVE NAVIGATION
    const sections = document.querySelectorAll("main section[id]");
    const links = document.querySelectorAll(".nav-link");

    const navObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                links.forEach(link => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === "#" + entry.target.id
                    );
                });
            }
        });
    }, {
        threshold: 0.35
    });

    sections.forEach(section => navObserver.observe(section));

    // TYPING EFFECT
    const typingElement = document.getElementById("typingText");

    const messages = [
        "INITIALIZING NOVA ENGINE...",
        "WELCOME TO THE FUTURE.",
        "SYSTEM READY.",
        "YOUR NEXT LEVEL STARTS HERE."
    ];

    let messageIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeEffect() {
        if (!typingElement) return;

        const currentMessage = messages[messageIndex];

        if (!deleting) {
            typingElement.textContent =
                currentMessage.substring(0, characterIndex + 1);

            characterIndex++;

            if (characterIndex === currentMessage.length) {
                deleting = true;
                setTimeout(typeEffect, 1800);
                return;
            }
        } else {
            typingElement.textContent =
                currentMessage.substring(0, characterIndex - 1);

            characterIndex--;

            if (characterIndex === 0) {
                deleting = false;
                messageIndex = (messageIndex + 1) % messages.length;
            }
        }

        setTimeout(typeEffect, deleting ? 35 : 75);
    }

    typeEffect();

    // SCROLL REVEAL
    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // PARTICLES CANVAS
    const canvas = document.getElementById("particles");
    const ctx = canvas?.getContext("2d");

    if (canvas && ctx) {
        let particles = [];
        let width;
        let height;

        const particleCount = window.innerWidth < 600 ? 35 : 75;

        function resizeCanvas() {
            const ratio = Math.min(window.devicePixelRatio || 1, 2);

            width = window.innerWidth;
            height = window.innerHeight;

            canvas.width = width * ratio;
            canvas.height = height * ratio;

            canvas.style.width = width + "px";
            canvas.style.height = height + "px";

            ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        }

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = (Math.random() - 0.5) * 0.5;
                this.speedY = (Math.random() - 0.5) * 0.5;
                this.opacity = Math.random() * 0.6 + 0.2;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x < 0 || this.x > width) {
                    this.speedX *= -1;
                }

                if (this.y < 0 || this.y > height) {
                    this.speedY *= -1;
                }
            }

            draw() {
                ctx.fillStyle = `rgba(0,255,136,${this.opacity})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function initParticles() {
            particles = [];

            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
        }

        function connectParticles() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 110) {
                        ctx.strokeStyle =
                            `rgba(0,255,136,${0.12 * (1 - distance / 110)})`;

                        ctx.lineWidth = 0.5;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, width, height);

            particles.forEach(particle => {
                particle.update();
                particle.draw();
            });

            connectParticles();
            requestAnimationFrame(animateParticles);
        }

        resizeCanvas();
        initParticles();
        animateParticles();

        window.addEventListener("resize", () => {
            resizeCanvas();
            initParticles();
        });
    }

    // SOUND TOGGLE
    const soundToggle = document.getElementById("soundToggle");
    let soundEnabled = false;
    let audioContext = null;

    soundToggle?.addEventListener("click", () => {
        soundEnabled = !soundEnabled;

        soundToggle.textContent = soundEnabled ? "♫" : "♪";
        soundToggle.style.background = soundEnabled
            ? "var(--green)"
            : "transparent";

        soundToggle.style.color = soundEnabled
            ? "var(--bg)"
            : "var(--green)";

        if (soundEnabled) {
            const AudioContextClass =
                window.AudioContext || window.webkitAudioContext;

            if (AudioContextClass) {
                audioContext ||= new AudioContextClass();
                audioContext.resume();
                playTone();
            }
        } else if (audioContext) {
            audioContext.suspend();
        }
    });

    function playTone() {
        if (!soundEnabled || !audioContext) return;

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.type = "sine";
        oscillator.frequency.value = 440;

        gain.gain.setValueAtTime(0.025, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(
            0.001,
            audioContext.currentTime + 0.25
        );

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.25);
    }

    // FULLSCREEN
    const fullscreenBtn = document.getElementById("fullscreenBtn");

    fullscreenBtn?.addEventListener("click", async () => {
        try {
            if (!document.fullscreenElement) {
                await document.documentElement.requestFullscreen();
                fullscreenBtn.textContent = "⛶";
            } else {
                await document.exitFullscreen();
                fullscreenBtn.textContent = "⛶";
            }
        } catch (error) {
            console.warn("Fullscreen indisponible :", error);
        }
    });

    // SMOOTH SCROLL
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function(e) {
            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (target) {
                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    console.log("%c NOVA SYSTEM ONLINE ", 
        "background:#00ff88;color:#050907;font-weight:bold;padding:10px;"
    );

    // ==============================
    // NOVA INTERACTIVE TERMINAL
    // ==============================

    const terminalForm = document.getElementById("terminalForm");
    const terminalInput = document.getElementById("terminalInput");
    const terminalOutput = document.getElementById("terminalOutput");

    const commands = {
        help: "Available commands: help, about, status, date, clear, games, version, whoami",
        about: "NOVA is a futuristic gaming experience powered by creativity and technology.",
        status: "SYSTEM: ONLINE | ENGINE: ACTIVE | SECURITY: ENABLED",
        games: "ARCADE ZONE: REACTION TEST AVAILABLE.",
        version: "NOVA ENGINE VERSION 2.0.26",
        whoami: "USER: NOVA GUEST | ACCESS LEVEL: PUBLIC"
    };

    if (terminalForm && terminalInput && terminalOutput) {
        terminalForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const command = terminalInput.value.trim().toLowerCase();

            if (!command) return;

            const line = document.createElement("p");
            line.textContent = "NOVA@SYSTEM:~$ " + command;
            terminalOutput.appendChild(line);

            if (command === "clear") {
                terminalOutput.innerHTML = "";
            } else {
                const response = document.createElement("p");

                if (command === "date") {
                    response.textContent = new Date().toLocaleString("fr-FR");
                } else {
                    response.textContent = commands[command] ||
                        "Command not found. Type 'help' for available commands.";
                }

                response.style.color = "#00ff88";
                terminalOutput.appendChild(response);
            }

            terminalInput.value = "";
            terminalOutput.scrollTop = terminalOutput.scrollHeight;
        });
    }

    // ==============================
    // NOVA REACTION GAME
    // ==============================

    const startGame = document.getElementById("startGame");
    const restartGame = document.getElementById("restartGame");
    const gameIntro = document.getElementById("gameIntro");
    const gameResult = document.getElementById("gameResult");
    const reactionTarget = document.getElementById("reactionTarget");
    const reactionTime = document.getElementById("reactionTime");
    const gameStatus = document.getElementById("gameStatus");

    const bestScore = document.getElementById("bestScore");
    const lastScore = document.getElementById("lastScore");
    const attempts = document.getElementById("attempts");

    let gameTimer;
    let startTime;
    let waiting = false;
    let gameRunning = false;
    let attemptCount = 0;
    let bestTime = null;

    function resetGame() {
        clearTimeout(gameTimer);

        waiting = false;
        gameRunning = true;

        gameIntro.style.display = "none";
        gameResult.style.display = "none";
        reactionTarget.style.display = "block";

        reactionTarget.classList.remove("active");
        reactionTarget.textContent = "WAIT FOR GREEN...";

        gameStatus.textContent = "GET READY";

        const delay = 1500 + Math.random() * 3500;

        gameTimer = setTimeout(() => {
            if (!gameRunning) return;

            waiting = true;
            startTime = performance.now();

            reactionTarget.classList.add("active");
            reactionTarget.textContent = "CLICK NOW!";
            gameStatus.textContent = "GO GO GO!";
        }, delay);
    }

    function finishGame() {
        if (!gameRunning || !waiting) return;

        const score = Math.round(performance.now() - startTime);
        window.NOVA_PLAYER?.completeGame(score);
        gameRunning = false;
        waiting = false;

        clearTimeout(gameTimer);

        attemptCount++;

        reactionTime.textContent = score + " ms";
        lastScore.textContent = score + " ms";
        attempts.textContent = attemptCount;

        if (bestTime === null || score < bestTime) {
            bestTime = score;
            bestScore.textContent = score + " ms";
        }

        reactionTarget.style.display = "none";
        gameResult.style.display = "block";
        gameStatus.textContent = "TEST COMPLETED";
    }

    function startReactionGame() {
        if (gameRunning) return;

        resetGame();
    }

    startGame?.addEventListener("click", startReactionGame);
    restartGame?.addEventListener("click", startReactionGame);

    reactionTarget?.addEventListener("click", () => {
        if (!gameRunning) return;

        if (!waiting) {
            clearTimeout(gameTimer);

            gameRunning = false;

            reactionTarget.style.display = "none";
            gameIntro.style.display = "block";

            gameStatus.textContent = "TOO EARLY! TRY AGAIN";
            return;
        }

        finishGame();
    });

});
