
/* =====================================
   LENORE'S BIRTHDAY EXPERIENCE
   Luxury Birthday Website
===================================== */

// LOADER
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    if (loader) loader.classList.add("hidden");
  }, 2000);
});

// 1. ELEMENTS
const wishButton = document.getElementById("wishButton");
const enterButton = document.getElementById("enterButton");
const candle = document.getElementById("flame");
const celebration = document.getElementById("celebration");
const letterButton = document.getElementById("letterButton");
const envelope = document.getElementById("envelope");

// 2. BIRTHDAY CANDLE
if (wishButton) {
  wishButton.addEventListener("click", () => {
    if (candle) candle.style.display = "none";
    wishButton.textContent = "WISH MADE ✨";
    wishButton.disabled = true;

    if (enterButton) enterButton.classList.remove("hidden");
  });
}

if (enterButton) {
  enterButton.addEventListener("click", () => {
    if (celebration) {
      celebration.classList.remove("hidden");
      celebration.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
}

// 3. EXACT BIRTHDAY MESSAGE
const birthdayParagraphs = [
`ᨳଓ 𝑯𝒂𝒑𝒑𝒚 𝒃𝒊𝒓𝒕𝒉𝒅𝒂𝒚, 𝑳𝒆𝒏𝒐𝒓𝒆!♡ 🥹🎂 May your special day be filled with endless happiness, beautiful surprises, lots of laughter and countless reasons to smile. May Kanha ji always bless you, protect you and keep you surrounded by positivity and love. I hope this new chapter of your life brings you everything your heart wishes for! ❤️✨`,

`ᨳଓ 𝑭𝒊𝒓𝒔𝒕 𝒐𝒇 𝒂𝒍𝒍, 𝒊𝒕'𝒔 𝒚𝒐𝒖𝒓 𝒅𝒂𝒚, 𝒔𝒐 𝒚𝒐𝒖 𝒅𝒆𝒔𝒆𝒓𝒗𝒆 𝒂𝒍𝒍 𝒕𝒉𝒆 𝒉𝒂𝒑𝒑𝒊𝒏𝒆𝒔𝒔 𝒊𝒏 𝒕𝒉𝒊𝒔 𝒘𝒐𝒓𝒍𝒅!♡ I hope every little wish of yours comes true, every dream takes you closer to success and every new day gives you another reason to be grateful. Keep shining and spreading your beautiful energy wherever you go! 🦋💗`,

`ᨳଓ 𝑳𝒆𝒏𝒐𝒓𝒆, 𝒚𝒐𝒖 𝒂𝒓𝒆 𝒐𝒏𝒆 𝒐𝒇 𝒕𝒉𝒐𝒔𝒆 𝒑𝒆𝒐𝒑𝒍𝒆 𝒘𝒉𝒐 𝒅𝒆𝒔𝒆𝒓𝒗𝒆 𝒕𝒉𝒆 𝒃𝒊𝒈𝒈𝒆𝒔𝒕 𝒔𝒎𝒊𝒍𝒆 𝒐𝒏 𝒕𝒉𝒆𝒊𝒓 𝒃𝒊𝒓𝒕𝒉𝒅𝒂𝒚!♡ May you always have people around you who understand you, appreciate you and make you feel special. Never let the little difficulties of life take away your sparkle. You deserve beautiful things and beautiful moments! 🥹🌷`,

`ᨳଓ 𝑰 𝒘𝒊𝒔𝒉 𝒚𝒐𝒖 𝒂 𝒍𝒊𝒇𝒆 𝒇𝒖𝒍𝒍 𝒐𝒇 𝒔𝒖𝒄𝒄𝒆𝒔𝒔, 𝒑𝒆𝒂𝒄𝒆, 𝒈𝒐𝒐𝒅 𝒉𝒆𝒂𝒍𝒕𝒉 𝒂𝒏𝒅 𝒖𝒏𝒆𝒏𝒅𝒊𝒏𝒈 𝒋𝒐𝒚!♡ May you achieve everything you have been working for and may all your efforts turn into something wonderful. May Kanha ji guide you through every difficult path and bless you with the strength to overcome every challenge. 🙏🏻❤️`,

`ᨳଓ 𝑨𝒏𝒅 𝒚𝒐𝒖 𝒌𝒏𝒐𝒘 𝒘𝒉𝒂𝒕, 𝒃𝒊𝒓𝒕𝒉𝒅𝒂𝒚𝒔 𝒂𝒓𝒆𝒏'𝒕 𝒋𝒖𝒔𝒕 𝒂𝒃𝒐𝒖𝒕 𝒄𝒂𝒌𝒆, 𝒈𝒊𝒇𝒕𝒔 𝒂𝒏𝒅 𝒄𝒂𝒏𝒅𝒍𝒆𝒔, 𝒕𝒉𝒆𝒚'𝒓𝒆 𝒂𝒃𝒐𝒖𝒕 𝒄𝒆𝒍𝒆𝒃𝒓𝒂𝒕𝒊𝒏𝒈 𝒂𝒏 𝒂𝒎𝒂𝒛𝒊𝒏𝒈 𝒔𝒐𝒖𝒍!♡ So today, I hope you feel extra loved, appreciated and celebrated. May your smile never fade and may your heart always find reasons to be happy! 🎀🤍`,

`ᨳଓ 𝑵𝒆𝒗𝒆𝒓 𝒔𝒕𝒐𝒑 𝒃𝒆𝒊𝒏𝒈 𝒚𝒐𝒖𝒓 𝒂𝒎𝒂𝒛𝒊𝒏𝒈 𝒔𝒆𝒍𝒇, 𝑳𝒆𝒏𝒐𝒓𝒆!♡ Keep chasing your dreams, enjoying the little things, laughing until your cheeks hurt and making memories that you will cherish forever. Don't let anyone make you doubt your worth. You have your own special light, so let it shine brighter every single day! 🫶🏻✨`,

`ᨳଓ 𝑴𝒂𝒚 𝒕𝒉𝒊𝒔 𝒏𝒆𝒘 𝒂𝒈𝒆 𝒐𝒇 𝒚𝒐𝒖𝒓𝒔 𝒃𝒆 𝒇𝒊𝒍𝒍𝒆𝒅 𝒘𝒊𝒕𝒉 𝒏𝒆𝒘 𝒐𝒑𝒑𝒐𝒓𝒕𝒖𝒏𝒊𝒕𝒊𝒆𝒔, 𝒉𝒂𝒑𝒑𝒚 𝒔𝒖𝒓𝒑𝒓𝒊𝒔𝒆𝒔 𝒂𝒏𝒅 𝒖𝒏𝒇𝒐𝒓𝒈𝒆𝒕𝒕𝒂𝒃𝒍𝒆 𝒎𝒆𝒎𝒐𝒓𝒊𝒆𝒔!♡ I hope you get to visit beautiful places, meet wonderful people and experience moments that make you say, "Life is truly beautiful." May every tomorrow be even better than yesterday! 🌸🥰`,

`ᨳଓ 𝑰 𝒉𝒐𝒑𝒆 𝒚𝒐𝒖 𝒂𝒍𝒘𝒂𝒚𝒔 𝒇𝒊𝒏𝒅 𝒂 𝒓𝒆𝒂𝒔𝒐𝒏 𝒕𝒐 𝒔𝒎𝒊𝒍𝒆, 𝒆𝒗𝒆𝒏 𝒐𝒏 𝒚𝒐𝒖𝒓 𝒎𝒐𝒔𝒕 𝒐𝒓𝒅𝒊𝒏𝒂𝒓𝒚 𝒅𝒂𝒚𝒔.♡ May your life always be surrounded by genuine people, pure intentions and endless blessings. May you never run out of love, laughter, confidence and courage. Sending you lots of good wishes and warm birthday hugs! 🤧💞`,

`ᨳଓ 𝑨𝒏𝒅 𝒍𝒂𝒔𝒕𝒍𝒚, 𝒏𝒆𝒗𝒆𝒓 𝒇𝒐𝒓𝒈𝒆𝒕 𝒉𝒐𝒘 𝒔𝒑𝒆𝒄𝒊𝒂𝒍 𝒚𝒐𝒖 𝒂𝒓𝒆!♡ I pray that Kanha ji always keeps his loving hand over you and fills your life with blessings beyond your expectations. May your future be brighter, your days happier and your journey more beautiful than you could ever imagine. Keep smiling, keep growing and keep being the wonderful Lenore that you are! 🥹❤️`,

`ᨳଓ 𝑯𝒂𝒑𝒑𝒚 𝒃𝒊𝒓𝒕𝒉𝒅𝒂𝒚 𝒐𝒏𝒄𝒆 𝒂𝒈𝒂𝒊𝒏, 𝑳𝒆𝒏𝒐𝒓𝒆!♡ May this birthday become one of your sweetest memories, and may the coming years bring you endless reasons to celebrate. Eat lots of cake, enjoy every moment, collect beautiful memories and have the most magical day ever! Stay blessed, stay happy and always keep that precious smile. 🥳🎂❤️✨`
];

const birthdayLetter = document.getElementById("birthdayLetter");

if (birthdayLetter) {
  birthdayParagraphs.forEach((message) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = message;
    birthdayLetter.appendChild(paragraph);
  });
}

// 4. SECRET LETTER
if (letterButton && envelope) {
  letterButton.addEventListener("click", () => {
    envelope.classList.toggle("open");
  });
}

 
// 5. BIRTHDAY QUIZ
const quizOptions = document.querySelectorAll(".quiz-option");
const submitQuiz = document.getElementById("submitQuiz");
const quizResult = document.getElementById("quizResult");

let selectedAnswer = null;

quizOptions.forEach((option) => {
  option.addEventListener("click", () => {
    quizOptions.forEach((item) =>
      item.classList.remove("selected")
    );

    option.classList.add("selected");
    selectedAnswer = option.dataset.answer;
    quizResult.textContent = "";
  });
});

if (submitQuiz) {
  submitQuiz.addEventListener("click", () => {
    if (!selectedAnswer) {
      quizResult.textContent = "Please select an answer first!";
      return;
    }

    if (selectedAnswer === "1") {
      quizResult.textContent = "Correct! 🎉 Stella loves Dhokla! 💗";
    } else {
      quizResult.textContent = "Not quite! Try again! ✨";
    }
  });
}


// 6. GOLDEN MYSTERY GIFT
const giftButton = document.getElementById("giftButton");
const giftMessage = document.getElementById("giftMessage");

if (giftButton) {
  giftButton.addEventListener("click", () => {
    giftButton.textContent = "🎁 YOUR GIFT IS UNLOCKED!";
    if (giftMessage) {
      giftMessage.classList.remove("hidden");
      giftMessage.textContent =
        "A little surprise, wrapped with lots of love. Happy Birthday, Lenore! ❤️";
    }
    giftButton.disabled = true;
  });
}

// 7. JAPANESE HANABI FIREWORKS
const finale = document.querySelector(".finale");
const fireworks = document.getElementById("fireworks");

let hanabiStarted = false;
let hanabiCanvas;
let ctx;
let particles = [];
let rockets = [];
let animationFrame;

function setupHanabi() {
  if (!fireworks || hanabiCanvas) return;

  hanabiCanvas = document.createElement("canvas");
  hanabiCanvas.className = "hanabi-canvas";
  fireworks.appendChild(hanabiCanvas);

  ctx = hanabiCanvas.getContext("2d");

  resizeHanabi();
  window.addEventListener("resize", resizeHanabi);
}

function resizeHanabi() {
  if (!hanabiCanvas || !fireworks) return;

  const rect = fireworks.getBoundingClientRect();
  const ratio = Math.min(window.devicePixelRatio || 1, 2);

  hanabiCanvas.width = rect.width * ratio;
  hanabiCanvas.height = 380 * ratio;
  hanabiCanvas.style.width = rect.width + "px";
  hanabiCanvas.style.height = "380px";

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

const hanabiColors = [
  "#ffd700",
  "#ff3b5c",
  "#ff9f43",
  "#63c7ff",
  "#d58bff",
  "#ffffff",
  "#ffef9f"
];

function launchRocket() {
  const width = fireworks.clientWidth;

  rockets.push({
    x: width * (0.15 + Math.random() * 0.7),
    y: 380,
    targetY: 55 + Math.random() * 145,
    speed: 4 + Math.random() * 2,
    color: hanabiColors[
      Math.floor(Math.random() * hanabiColors.length)
    ]
  });
}

function explodeRocket(rocket) {
  const count = 100 + Math.floor(Math.random() * 65);
  const type = Math.floor(Math.random() * 3);

  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    const speed = type === 1
      ? 1.5 + Math.random() * 3
      : 2 + Math.random() * 5;

    particles.push({
      x: rocket.x,
      y: rocket.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 90 + Math.random() * 55,
      maxLife: 145,
      color: rocket.color,
      size: 1.5 + Math.random() * 2.5,
      gravity: 0.035,
      twinkle: Math.random() > 0.5
    });
  }

  // Extra golden sparkling centre
  for (let i = 0; i < 35; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 2.5;

    particles.push({
      x: rocket.x,
      y: rocket.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 60 + Math.random() * 50,
      maxLife: 110,
      color: "#fff1a8",
      size: 1 + Math.random() * 2,
      gravity: 0.025,
      twinkle: true
    });
  }
}

function animateHanabi() {
  if (!ctx || !hanabiCanvas) return;

  const width = fireworks.clientWidth;
  const height = 380;

  ctx.globalCompositeOperation = "destination-out";
  ctx.fillStyle = "rgba(0, 0, 0, 0.17)";
  ctx.fillRect(0, 0, width, height);

  ctx.globalCompositeOperation = "lighter";

  // Rockets
  rockets.forEach((rocket, index) => {
    rocket.y -= rocket.speed;

    ctx.beginPath();
    ctx.arc(rocket.x, rocket.y, 2, 0, Math.PI * 2);
    ctx.fillStyle = rocket.color;
    ctx.fill();

    if (rocket.y <= rocket.targetY) {
      explodeRocket(rocket);
      rockets.splice(index, 1);
    }
  });

  // Firework particles
  particles.forEach((particle, index) => {
    particle.vy += particle.gravity;
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vx *= 0.987;
    particle.vy *= 0.987;
    particle.life--;

    const opacity = Math.max(
      0,
      particle.life / particle.maxLife
    );

    ctx.globalAlpha = opacity;

    ctx.beginPath();
    ctx.arc(
      particle.x,
      particle.y,
      particle.size,
      0,
      Math.PI * 2
    );

    ctx.fillStyle = particle.color;
    ctx.shadowBlur = particle.twinkle ? 15 : 8;
    ctx.shadowColor = particle.color;
    ctx.fill();

    if (particle.life <= 0) {
      particles.splice(index, 1);
    }
  });

  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;

  animationFrame = requestAnimationFrame(animateHanabi);
}

// Start when the finale becomes visible
function launchHanabiShow() {
  if (hanabiStarted || !fireworks) return;

  hanabiStarted = true;
  setupHanabi();

  requestAnimationFrame(() => {
    hanabiCanvas.classList.add("active");
    animateHanabi();

    // Continuous Japanese fireworks show
    launchRocket();

    const launchInterval = setInterval(() => {
      if (!document.body.contains(fireworks)) {
        clearInterval(launchInterval);
        return;
      }

      launchRocket();

      if (!hanabiStarted) {
        clearInterval(launchInterval);
      }
    }, 650);

    // Keep the show running while the finale is open
  });
}

// Detect when the finale enters the screen
if (finale && fireworks) {
  const finaleObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          launchHanabiShow();
          finaleObserver.disconnect();
        }
      });
    },
    { threshold: 0.15 }
  );

  finaleObserver.observe(finale);
}

// 8. SMOOTH SECTION REVEALS
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
}
