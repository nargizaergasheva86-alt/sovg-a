const form = document.getElementById("registerForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  document.getElementById("register").close();
  document.getElementById("register").style.display = "none";
  document.getElementById("asosiySayt").style.display = "flex";
});

const giftModal = document.getElementById("giftModal");
const closeGift = document.getElementById("closeGift");

const gifts = [
  {
    title: "⭐ Omadli sovg'a!",
    text: "Tabriklaymiz! Siz omadli mehmonsiz! 🎉",
    extra: "Bugun sizga omad yor bo'lsin! 🍀",
  },
  {
    title: "🏆 Chempion sovg'asi!",
    text: "Siz Sovg'aKing chempionisiz! 👑",
    extra: "Sizga maxsus virtual kubok! 🏆",
  },
  {
    title: "💎 Olmos sovg'a!",
    text: "Tabriklaymiz! Siz virtual olmos yutdingiz! 💎",
    extra: "Olmosingiz omad ramzi bo'lsin! ✨",
  },
  {
    title: "🚗 Super sovg'a!",
    text: "Siz virtual sport avtomobilini qo'lga kiritdingiz! 🏎️",
    extra: "Orzularingiz sari olg'a! 🚀",
  },
  {
    title: "👑 Qirollik sovg'asi!",
    text: "Siz Sovg'aKing qirolisiz! 👑",
    extra: "Sizga maxsus virtual toj topshirildi! 🎉",
  },
];

document.querySelectorAll(".see-more").forEach((button, index) => {
  button.addEventListener("click", () => {
    const gift = gifts[index];

    if (!gift) return;

    const title = giftModal.querySelector("h2");
    const paragraphs = giftModal.querySelectorAll("p");

    title.textContent = gift.title;
    paragraphs[0].textContent = gift.text;
    paragraphs[1].textContent = gift.extra;

    giftModal.showModal();

    playGiftSound();
    showConfetti();
  });
});

closeGift.addEventListener("click", () => {
  giftModal.close();
});
const contactForm = document.getElementById("contactForm");
const thankModal = document.getElementById("thankModal");
const closeThank = document.getElementById("closeThank");

contactForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const button = contactForm.querySelector('button[type="submit"]');
  button.disabled = true;
  button.textContent = "⏳ Yuborilmoqda...";

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: new FormData(contactForm),
    });

    const result = await response.json();

    if (response.ok && result.success) {
      contactForm.reset();
      thankModal.showModal();
    } else {
      alert("❌ Xabar yuborilmadi. Qayta urinib ko‘ring.");
    }
  } catch (error) {
    alert("❌ Internet yoki serverda muammo bor.");
  } finally {
    button.disabled = false;
    button.textContent = "📨 Xabar yuborish";
  }
});

closeThank.addEventListener("click", function () {
  thankModal.close();
});
const profileBtn = document.getElementById("profileBtn");
const profileModal = document.getElementById("profileModal");
const closeProfile = document.getElementById("closeProfile");

profileBtn.addEventListener("click", function (event) {
  event.preventDefault();

  document.getElementById("profileName").textContent =
    document.getElementById("ism").value;

  document.getElementById("profileEmail").textContent =
    document.getElementById("email").value;

  profileModal.showModal();
});

closeProfile.addEventListener("click", function () {
  profileModal.close();
});
// Sovg'a ochilganda ovoz chiqarish
function playGiftSound() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) return;

  const audio = new AudioContextClass();

  const notes = [523, 659, 784, 1047];

  notes.forEach((frequency, index) => {
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    const start = audio.currentTime + index * 0.13;

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.12, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.25);

    oscillator.connect(gain);
    gain.connect(audio.destination);

    oscillator.start(start);
    oscillator.stop(start + 0.26);
  });

  setTimeout(() => audio.close(), 1200);
}

// Konfetti animatsiyasi
function showConfetti() {
  const colors = ["#ff4757", "#ffd32a", "#00d2d3", "#a55eea", "#2ed573"];

  for (let i = 0; i < 60; i++) {
    const piece = document.createElement("span");

    piece.className = "confetti";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];

    piece.style.animationDelay = Math.random() * 0.6 + "s";
    piece.style.animationDuration = 2 + Math.random() * 2 + "s";

    document.body.appendChild(piece);

    setTimeout(() => piece.remove(), 4500);
  }
}
// 🎡 OMAD G'ILDIRAGI

const wheel = document.getElementById("wheel");

const wheelPrizes = ["💎", "🏆", "👑", "🚗", "⭐"];

let wheelRotation = 0;

spinBtn.addEventListener("click", () => {
  spinBtn.disabled = true;
  spinBtn.textContent = "🎡 Aylanmoqda...";

  const winningIndex = Math.floor(Math.random() * 5);

  const segmentAngle = 360 / wheelPrizes.length;

  const targetAngle = 360 - winningIndex * segmentAngle;

  const currentAngle = wheelRotation % 360;

  const extraRotation = (targetAngle - currentAngle + 360) % 360;

  wheelRotation += 1800 + extraRotation;

  wheel.style.transition = "transform 4s ease-out";
  wheel.style.transform = `rotate(${wheelRotation}deg)`;

  setTimeout(() => {
    spinResult.textContent = "🎉 Siz yutdingiz: " + wheelPrizes[winningIndex];

    if (typeof playGiftSound === "function") {
      playGiftSound();
    }

    if (typeof showConfetti === "function") {
      showConfetti();
    }

    spinBtn.disabled = false;
    spinBtn.textContent = "🎡 Yana aylantirish";
  }, 4000);
});

// 🎁 SOVG'ANI TOPISH O'YINI

const giftButtons = document.querySelectorAll(".gift-choice");
const gameResult = document.getElementById("gameResult");

let winningGift = Math.floor(Math.random() * 3);
let gameFinished = false;

giftButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    if (gameFinished) return;

    gameFinished = true;

    giftButtons.forEach((btn, i) => {
      btn.disabled = true;

      if (i === winningGift) {
        btn.textContent = "🏆";
      } else {
        btn.textContent = "📦";
      }
    });

    if (index === winningGift) {
      gameResult.textContent = "🎉 Tabriklaymiz! Siz yutdingiz!";
      gameResult.style.color = "#00ff88";

      if (typeof showConfetti === "function") {
        showConfetti();
      }

      if (typeof playGiftSound === "function") {
        playGiftSound();
      }
    } else {
      gameResult.textContent = "😢 Afsus! Bu safar yutmadingiz.";
      gameResult.style.color = "#ff4444";
    }

    setTimeout(() => {
      giftButtons.forEach((btn) => {
        btn.textContent = "🎁";
        btn.disabled = false;
      });

      gameResult.textContent = "";
      winningGift = Math.floor(Math.random() * 3);
      gameFinished = false;
    }, 3000);
  });
});
// ❄️ YANGI YIL QORI

const snowContainer = document.getElementById("snow-container");

function createSnowflake() {
  if (!snowContainer) return;

  const snowflake = document.createElement("div");

  snowflake.className = "snowflake";
  snowflake.textContent = "❄";

  snowflake.style.left = Math.random() * 100 + "%";
  snowflake.style.fontSize = 10 + Math.random() * 20 + "px";
  snowflake.style.animationDuration = 5 + Math.random() * 5 + "s";

  snowContainer.appendChild(snowflake);

  setTimeout(() => {
    snowflake.remove();
  }, 10000);
}

setInterval(createSnowflake, 300);
// 💌 YANGI YIL TABRIKNOMASI

const greetingButton = document.getElementById("createGreeting");
const greetingName = document.getElementById("greetingName");
const greetingCard = document.getElementById("greetingCard");
const greetingPerson = document.getElementById("greetingPerson");

greetingButton.addEventListener("click", () => {
  const name = greetingName.value.trim();

  if (!name) {
    alert("Iltimos, ismingizni kiriting!");
    return;
  }

  greetingPerson.textContent = "🎁 Aziz " + name + "!";

  greetingCard.hidden = false;

  if (typeof showConfetti === "function") {
    showConfetti();
  }

  greetingCard.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });
});
// 🌟 YANGI YIL TILAKLARI DEVORI

const wishName = document.getElementById("wishName");
const wishText = document.getElementById("wishText");
const addWish = document.getElementById("addWish");
const wishesList = document.getElementById("wishesList");

let wishes = [];

try {
  wishes = JSON.parse(localStorage.getItem("newYearWishes")) || [];
  if (!Array.isArray(wishes)) wishes = [];
} catch {
  wishes = [];
}

function displayWishes() {
  wishesList.replaceChildren();

  wishes.forEach((wish) => {
    const card = document.createElement("div");
    card.className = "wish-card";

    const title = document.createElement("h3");
    title.textContent = "🌟 " + wish.name;

    const text = document.createElement("p");
    text.textContent = wish.text;

    card.append(title, text);
    wishesList.appendChild(card);
  });
}

addWish.addEventListener("click", () => {
  const name = wishName.value.trim();
  const text = wishText.value.trim();

  if (!name || !text) {
    alert("Ismingiz va tilagingizni yozing!");
    return;
  }

  wishes.unshift({ name, text });

  try {
    localStorage.setItem("newYearWishes", JSON.stringify(wishes));
  } catch {
    alert("Tilak qo'shildi, lekin brauzerda saqlanmadi.");
  }

  displayWishes();

  wishName.value = "";
  wishText.value = "";

  if (typeof showConfetti === "function") {
    showConfetti();
  }
});

displayWishes();
// ⏳ 2027-YIL SANAGICHI

const newYearDate = new Date("2027-01-01T00:00:00+05:00").getTime();

let newYearCelebrated = false;
function updateCountdown() {
  const now = Date.now();
  const distance = newYearDate - now;
  if (distance <= 0) {
    if (!newYearCelebrated) {
      newYearCelebrated = true;
      startFireworks();
    }
    document.getElementById("days").textContent = "00";
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";

    document.getElementById("newYearMessage").textContent =
      "🎉 YANGI 2027-YILINGIZ MUBORAK! 🎆";

    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(
    2,
    "0",
  );
  document.getElementById("seconds").textContent = String(seconds).padStart(
    2,
    "0",
  );
}

// 🎆 YANGI YIL FEYERVERKI

const fireworksContainer = document.getElementById("fireworks-container");

const fireworkColors = [
  "#ff0000",
  "#ffff00",
  "#00ff88",
  "#00bfff",
  "#ff00ff",
  "#ffffff",
];

function launchFirework() {
  if (!fireworksContainer) return;

  const centerX = 15 + Math.random() * 70;
  const centerY = 15 + Math.random() * 50;

  const color =
    fireworkColors[Math.floor(Math.random() * fireworkColors.length)];

  for (let i = 0; i < 35; i++) {
    const particle = document.createElement("span");
    particle.className = "firework-particle";

    const angle = (Math.PI * 2 * i) / 35;
    const distance = 60 + Math.random() * 100;

    particle.style.left = centerX + "%";
    particle.style.top = centerY + "%";

    particle.style.setProperty("--color", color);
    particle.style.setProperty("--x", Math.cos(angle) * distance + "px");
    particle.style.setProperty("--y", Math.sin(angle) * distance + "px");

    fireworksContainer.appendChild(particle);

    setTimeout(() => particle.remove(), 1500);
  }
}

// 🎆 Sanagich va feyerverkni ishga tushirish
updateCountdown();
setInterval(updateCountdown, 1000);
function startFireworks() {
  let count = 0;

  const interval = setInterval(() => {
    launchFirework();
    count++;

    if (count >= 15) {
      clearInterval(interval);
    }
  }, 300);

  if (typeof showConfetti === "function") {
    showConfetti();
  }
}

// 🎆 Sinov tugmasi
document
  .getElementById("testFireworks")
  ?.addEventListener("click", startFireworks);
