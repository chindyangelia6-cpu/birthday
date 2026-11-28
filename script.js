
/* =========================
   1. START BUTTON
========================= */

const startButton = document.getElementById("startButton");

startButton.addEventListener("click", () => {
  document.getElementById("letter-section").scrollIntoView({
    behavior: "smooth"
  });
});


/* =========================
   2. ENVELOPE
========================= */

const envelope = document.getElementById("envelope");
const openLetter = document.getElementById("openLetter");
const fullLetter = document.getElementById("fullLetter");
const typingText = document.getElementById("typingText");

let letterOpened = false;

const letterContent = `
happy birthday, love.

  aku nggaa tau harus mulai dari mana,
  tapi aku cuma ingin bilang kalau aku senang
  kamu ada di hidupku.

  di umur kamu yang sekarang,
  semuanya bisa jadi lebih baik dari sebelumnya.
  hal-hal yang kamu inginkan bisa pelan-pelan tercapai,
  dan semoga kamu selalu punya alasan buat bahagia.

  makasii yaaa, sudah jadi kamu.
  makasii untuk semua cerita, tawa,
  hal-hal random, dan waktu yang kita habiskan bareng.
  mungkin buat orang lain itu biasa saja,
  tapi buat aku semuanya punya arti.

  aku bikin ini sederhana saja, sederhana banget sampe bikin aku sedikit pusing nyusunnya wkwkwkwk.
  cuma sesuatu kecil yang ingin aku kasih buat kamu.
  semoga kamu sukaaa yaaaa. maaf klo ada kurangnya, soalnya lagi belajar juga hehehe ♡

`;

openLetter.addEventListener("click", () => {

  envelope.classList.toggle("open");

  if (!letterOpened) {

    fullLetter.classList.remove("hidden");

    openLetter.textContent = "Letter opened";

    letterOpened = true;

    typeWriter(letterContent, typingText);

    setTimeout(() => {
      fullLetter.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }, 500);

  }
});


/* =========================
   3. TYPING EFFECT
========================= */

function typeWriter(text, element) {

  let index = 0;

  element.innerHTML = "";

  function typing() {

    if (index < text.length) {

      const char = text.charAt(index);

      if (char === "\n") {
        element.innerHTML += "<br>";
      } else {
        element.innerHTML += char;
      }

      index++;

      setTimeout(typing, 25);
    }

  }

  typing();
}



/* =========================
   4. FIVE REASONS GAME
========================= */

const gameBoard = document.getElementById("gameBoard");
const gameProgress = document.getElementById("gameProgress");
const gameMessage = document.getElementById("gameMessage");

const gameNote = document.getElementById("gameNote");
const noteNumber = document.getElementById("noteNumber");
const noteText = document.getElementById("noteText");

const memoryButton = document.getElementById("memoryButton");

const totalHearts = 5;
let foundHearts = 0;

const reasons = [
  "franes/ frans, tpi aku lebih suka panggil frans.",

  "frans ini tipikal orang yang gabisa romance.",

  "frans ini orangnya ngeselin. tiap kali main sama aku, dia selalu ngantuk, ntah itu pagi siang sore malem :)",

  "frans ini kadang sok kuat, padal dia udaa ga kuat. tapi tetep maksa untuk kuat.",

  "last, frans suka matcha. tapi selama 2 tahun ini, main sama aku kesana kemari dia ga pernah beli matcha. whyyyy kmu tidaa pernah beli matchaa????"
];

const heartPositions = new Set();

while (heartPositions.size < totalHearts) {
  heartPositions.add(Math.floor(Math.random() * 25));
}

let heartIndex = 0;

for (let i = 0; i < 25; i++) {

  const cell = document.createElement("button");

  cell.classList.add("game-cell");
  cell.textContent = "·";

  if (heartPositions.has(i)) {

    const currentReason = reasons[heartIndex];
    const currentHeart = heartIndex + 1;

    heartIndex++;

    cell.addEventListener("click", () => {

      if (cell.classList.contains("found")) return;

      cell.textContent = "♥";
      cell.classList.add("found");

      foundHearts++;

      gameProgress.textContent =
        foundHearts + " / " + totalHearts + " reasons discovered";

      // Display personal message
      gameNote.classList.remove("hidden");

      noteNumber.textContent =
        "REASON " + String(currentHeart).padStart(2, "0");

      noteText.textContent = currentReason;

      // Scroll gently to note
      setTimeout(() => {
        gameNote.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      }, 200);

      // All hearts found
      if (foundHearts === totalHearts) {

        gameMessage.classList.remove("hidden");

        gameProgress.textContent =
          "5 / 5 reasons discovered";

        setTimeout(() => {
          gameMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
          });
        }, 1000);

      }

    });

  } else {

    cell.addEventListener("click", () => {

      if (cell.classList.contains("missed")) return;

      cell.textContent = "×";
      cell.classList.add("missed");
      cell.disabled = true;

    });

  }

  gameBoard.appendChild(cell);
}

// Go to memories
memoryButton.addEventListener("click", () => {

  document.getElementById("memories").scrollIntoView({
    behavior: "smooth"
  });

});



/* =========================
   5. FINAL SURPRISE
========================= */

const surpriseButton = document.getElementById("surpriseButton");
const finalMessage = document.getElementById("finalMessage");

surpriseButton.addEventListener("click", () => {

  finalMessage.classList.toggle("hidden");

  if (!finalMessage.classList.contains("hidden")) {

    surpriseButton.textContent = "Hide surprise";

    setTimeout(() => {
      finalMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }, 200);

  } else {

    surpriseButton.innerHTML = 'Reveal it <span>↗</span>';

  }

});


/* =========================
   6. MUSIC
========================= */

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

let musicPlaying = false;

// MUSIC
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

musicToggle.addEventListener("click", async () => {
  try {
    if (bgMusic.paused) {
      bgMusic.volume = 0.5;
      await bgMusic.play();
      musicToggle.textContent = "MUSIC ON";
    } else {
      bgMusic.pause();
      musicToggle.textContent = "MUSIC OFF";
    }
  } catch (error) {
    console.error(error);
  }
});