/* ========================================
   LOAD RANDOM QUOTE
   ======================================== */
async function loadRandomQuote() {
  try {
    const response = await fetch("src/quotes.json");
    const quotes = await response.json();
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const randomQuote = quotes[randomIndex];

    const loaderText = document.getElementById("loader-quote");
    loaderText.textContent = randomQuote.quote;

    anime({
      targets: loaderText,
      opacity: [0, 1],
      duration: 800,
      easing: "easeOutCubic",
    });
  } catch (error) {
    console.error("Error loading quotes:", error);
    document.getElementById("loader-quote").textContent = "Tempest Federation";
  }
}

loadRandomQuote();

/* ========================================
   LOADER ANIMATIONS
   ======================================== */
anime({
  targets: ".loader-ring",
  rotate: 360,
  duration: 2000,
  loop: true,
  easing: "linear",
});

anime({
  targets: ".loader-text",
  textShadow: [
    "0 0 10px rgba(167,139,250,0.3)",
    "0 0 40px rgba(167,139,250,0.6)",
    "0 0 10px rgba(167,139,250,0.3)",
  ],
  duration: 2000,
  loop: true,
  easing: "easeInOutSine",
});

anime({
  targets: ".loader-dots .dot",
  scale: [
    { value: 1, duration: 0 },
    { value: 1.5, duration: 400 },
    { value: 1, duration: 400 },
  ],
  delay: anime.stagger(200),
  loop: true,
  easing: "easeInOutQuad",
});

/* ========================================
   ENTRANCE ANIMATIONS
   ======================================== */
const loader = document.getElementById("loader");
const mainContent = document.getElementById("main-content");

setTimeout(() => {
  // Hide loader
  anime({
    targets: "#loader",
    opacity: 0,
    duration: 800,
    easing: "easeOutCubic",
    begin: () => {
      document.body.style.overflow = "auto";
    },
    complete: () => {
      loader.classList.add("hidden");
    },
  });

  mainContent.classList.add("visible");

  // Card
  anime({
    targets: ".card",
    translateY: [50, 0],
    opacity: [0, 1],
    scale: [0.9, 1],
    duration: 1200,
    easing: "easeOutElastic(1, .5)",
    delay: 300,
  });

  // Avatar
  anime({
    targets: ".avatar",
    scale: [0, 1],
    rotate: ["-180deg", "0deg"],
    duration: 1500,
    easing: "easeOutElastic(1, .6)",
    delay: 500,
  });

  // Avatar ring spin
  anime({
    targets: ".avatar-ring",
    rotate: 360,
    duration: 8000,
    loop: true,
    easing: "linear",
  });

  // Title
  anime({
    targets: ".name-title h1",
    translateX: [-30, 0],
    opacity: [0, 1],
    duration: 800,
    easing: "easeOutCubic",
    delay: 600,
  });

  // Tags
  anime({
    targets: ".name-title .sub span",
    translateY: [20, 0],
    opacity: [0, 1],
    duration: 600,
    easing: "easeOutCubic",
    delay: anime.stagger(150, { start: 700 }),
  });

  // Bio
  anime({
    targets: ".bio",
    translateX: [-40, 0],
    opacity: [0, 1],
    duration: 800,
    easing: "easeOutCubic",
    delay: 900,
  });

  // Stats
  anime({
    targets: ".stat-item",
    scale: [0, 1],
    opacity: [0, 1],
    duration: 600,
    easing: "easeOutBack",
    delay: anime.stagger(150, { start: 1000 }),
  });

  // Stat numbers count up
  const stats = [
    { el: ".stat-item:nth-child(1) .number", target: 176 },
    { el: ".stat-item:nth-child(2) .number", target: 5273 },
    { el: ".stat-item:nth-child(3) .number", target: 89 },
  ];

  stats.forEach((stat, index) => {
    const el = document.querySelector(stat.el);
    const icon = el.querySelector("i");
    const numberOnly = parseInt(el.textContent.replace(/[^0-9]/g, ""));

    anime({
      targets: el,
      innerHTML: [0, numberOnly],
      round: 1,
      duration: 2000,
      easing: "easeOutCubic",
      delay: 1200 + index * 200,
      update: function () {
        const currentValue = parseInt(el.innerHTML);
        el.innerHTML = icon.outerHTML + " " + currentValue;
      },
    });
  });

  // Links
  anime({
    targets: ".link-item",
    translateX: [-50, 0],
    opacity: [0, 1],
    duration: 600,
    easing: "easeOutCubic",
    delay: anime.stagger(150, { start: 1400 }),
  });

  // Characters button
  anime({
    targets: ".char-open-btn",
    opacity: [0, 1],
    translateY: [20, 0],
    duration: 600,
    easing: "easeOutCubic",
    delay: 1600,
  });

  // Title shimmer
  anime({
    targets: ".name-title h1",
    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
    duration: 6000,
    loop: true,
    easing: "easeInOutSine",
    delay: 3000,
  });
}, 3000);

/* ========================================
   LINK HOVER EFFECTS
   ======================================== */
document.querySelectorAll(".link-item").forEach((link) => {
  link.addEventListener("mouseenter", function () {
    anime({ targets: this, scale: 1.03, duration: 300, easing: "easeOutBack" });
  });
  link.addEventListener("mouseleave", function () {
    anime({ targets: this, scale: 1, duration: 300, easing: "easeOutCubic" });
  });
});

/* ========================================
   CHARACTERS MODAL
   ======================================== */
const openBtn = document.getElementById("open-characters");
const closeBtn = document.getElementById("close-characters");
const modal = document.getElementById("characters-modal");
const modalCharacters = document.querySelectorAll(".modal-character");

function openModal() {
  modal.classList.add("open");
  document.body.style.overflow = "hidden";

  modalCharacters.forEach((char, index) => {
    setTimeout(
      () => {
        char.classList.add("visible");
        anime({
          targets: char,
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 400,
          easing: "easeOutCubic",
        });
      },
      200 + index * 80,
    );
  });
}

function closeModal() {
  modalCharacters.forEach((char) => {
    char.classList.remove("visible");
    anime({
      targets: char,
      opacity: 0,
      translateY: 20,
      duration: 300,
      easing: "easeOutCubic",
    });
  });

  setTimeout(() => {
    modal.classList.remove("open");
    document.body.style.overflow = "auto";
  }, 300);
}

openBtn.addEventListener("click", openModal);
closeBtn.addEventListener("click", closeModal);
document.querySelector(".modal-backdrop").addEventListener("click", closeModal);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) {
    closeModal();
  }
});

// Modal character hover
modalCharacters.forEach((char) => {
  char.addEventListener("mouseenter", function () {
    anime({
      targets: this,
      scale: 1.0005,
      translateX: 4,
      duration: 300,
      easing: "easeOutBack",
    });
  });
  char.addEventListener("mouseleave", function () {
    anime({
      targets: this,
      scale: 1,
      translateX: 0,
      duration: 300,
      easing: "easeOutCubic",
    });
  });
});

/* ========================================
   PARTICLE SYSTEM
   ======================================== */
const canvas = document.getElementById("particles-canvas");
const ctx = canvas.getContext("2d");
let width, height;
let particles = [];
let mouse = { x: null, y: null };
const PARTICLE_COUNT = 80;

function resize() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}

resize();
window.addEventListener("resize", resize);

window.addEventListener("mousemove", (e) => {
  mouse.x = e.x;
  mouse.y = e.y;
});
window.addEventListener("mouseleave", () => {
  mouse.x = null;
  mouse.y = null;
});

class Particle {
  constructor() {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.size = Math.random() * 3 + 1;
    this.speedX = (Math.random() - 0.5) * 1;
    this.speedY = (Math.random() - 0.5) * 1;
    this.hue = Math.random() * 60 + 240;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    // Mouse interaction
    if (mouse.x !== null) {
      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < 150) {
        const angle = Math.atan2(dy, dx);
        const force = (150 - distance) / 150;
        this.x += Math.cos(angle) * force * 2;
        this.y += Math.sin(angle) * force * 2;
      }
    }

    // Bounce off edges
    if (this.x < 0 || this.x > width) this.speedX *= -1;
    if (this.y < 0 || this.y > height) this.speedY *= -1;
    this.x = Math.max(0, Math.min(width, this.x));
    this.y = Math.max(0, Math.min(height, this.y));
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${this.hue}, 70%, 70%, 0.5)`;
    ctx.fill();
  }
}

function initParticles() {
  particles = [];
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(new Particle());
  }
}

initParticles();

function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < 150) {
        const opacity = 1 - distance / 150;
        ctx.beginPath();
        ctx.strokeStyle = `rgba(167, 139, 250, ${opacity * 0.2})`;
        ctx.lineWidth = 1;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, width, height);
  particles.forEach((p) => {
    p.update();
    p.draw();
  });
  drawConnections();
  requestAnimationFrame(animateParticles);
}

animateParticles();

// Re-initialize on resize
window.addEventListener("resize", () => {
  resize();
  initParticles();
});
