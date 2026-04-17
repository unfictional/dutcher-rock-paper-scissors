// =============================================
// DUTCHER FAMILY ROCK PAPER SCISSORS - game.js
// =============================================

const opponents = [
  {
    name: "Alaina", emoji: "🎨",
    pre:  "I've been sketching my victory pose all week. Let's do this! 🎨",
    win:  "Ha! I already painted this outcome in art class. You never stood a chance! 🖌️",
    lose: "Ugh... back to the drawing board. Literally. 😤",
    tie:  "A tie?! That's like leaving a canvas half-finished. Unacceptable!"
  },
  {
    name: "Barbara", emoji: "🐶",
    pre:  "I've trained with dogs, debugged code, AND done triple axels. You don't stand a chance. 🐾",
    win:  "That was smoother than a clean edge on fresh ice. 🥌 Better luck next time! 💻",
    lose: "Okay, okay... even my dogs look disappointed. Back to the ice to clear my head. 🐶",
    tie:  "A tie?! Not even my dogs tie on fetch. Let's go again! ⛸️"
  },
  {
    name: "Beckie", emoji: "📚",
    pre:  "I've read every strategy guide ever written. I am READY. 📚",
    win:  "Just like the hero in chapter three — I triumphed! 📖",
    lose: "Well... that was an unexpected plot twist. I did NOT see that coming. 😔",
    tie:  "A tie? That's the most unsatisfying ending since the last book I read..."
  },
  {
    name: "Grandpa", emoji: "👴",
    pre:  "You know, I once played Rock Paper Scissors with Bigfoot himself. True story. 👣",
    win:  "Ha! Even the ghost of this game couldn't save you! 👻",
    lose: "I smell something strange... and it ain't Bigfoot. That's the smell of defeat. 😤",
    tie:  "A tie?! The spirits are restless tonight. We must play again..."
  },
  {
    name: "Desiree", emoji: "🛋️",
    pre:  "I've designed my strategy with impeccable taste. Prepare to be outclassed. ✨",
    win:  "Flawless execution — like a perfectly staged living room. Simply stunning! 🛋️",
    lose: "Hmm. Even the best designers have to go back to the mood board sometimes. 😒",
    tie:  "A tie? This whole thing needs a complete redesign. Back to the mood board!"
  },
  {
    name: "Lillian", emoji: "🎤",
    pre:  "I've been rehearsing for THIS moment my whole life. The stage is MINE! 🎤",
    win:  "THAT'S my standing ovation moment! Thank you, thank you, THANK YOU! 🌟",
    lose: "Every great performer has an off night... This was mine. 🎭",
    tie:  "A tie?! The audience deserves BETTER. ENCORE!"
  },
  {
    name: "Grandma", emoji: "👵",
    pre:  "Location, location, location — and my strategy is perfectly positioned! 🏡",
    win:  "This victory has great bones! Sold — to ME! 🏡",
    lose: "Every house has a fixer-upper moment. I'll be back with a better offer! 😤",
    tie:  "A tie? The market is competitive. Let's renegotiate!"
  },
  {
    name: "Roger", emoji: "🔨",
    pre:  "I built my strategy from the ground up. This win is load-bearing, baby! 🔨",
    win:  "NAILED IT! Straight as a laser level and twice as sharp! 🏗️",
    lose: "Even the best construction has setbacks. I'll rebuild and come back stronger. 😤",
    tie:  "A tie?! I don't do half-finished projects. We're going again!"
  },
  {
    name: "Steven", emoji: "⛵",
    pre:  "I'm as relaxed as a weekend at Harsens Island. Don't let that fool ya! ⛵",
    win:  "Smooth sailing, baby! Just like a perfect day out on the island! 🌊",
    lose: "Even the best days at Harsens Island have a little rain. Well played. 🌧️",
    tie:  "A tie? That's like arriving at the island and forgetting the cooler. Not ideal."
  },
  {
    name: "Patrick", emoji: "🌴",
    pre:  "All those good California vibes are flowing right into this win. Namaste. 🌴",
    win:  "Just like a perfect California sunset — absolutely beautiful. That's a win, dude! 😎",
    lose: "No worries, man. The wave will come back around. Good game! 🤙",
    tie:  "A tie? The universe is telling us something. I'll meditate on it."
  },
  {
    name: "Olivia", emoji: "⚾",
    pre:  "I'm stepping up to the plate and SWINGING for the fences! ⚾",
    win:  "HOME RUN! You just got struck out! That's how we do it! ⚾🏆",
    lose: "Strike three... but every great batter gets back in the box. I'll be back! 😤",
    tie:  "A tie?! That's a rain delay. We are playing until someone wins!"
  },
  {
    name: "Claire", emoji: "🌀",
    pre:  "Don't let the curls fool you — this hair is powered by pure competitive energy! 🌀",
    win:  "The curls have SPOKEN! Nobody beats the hair! 💁‍♀️",
    lose: "Okay... even my curls are a little deflated right now. Nice one. 😤",
    tie:  "A tie?! My curls do NOT accept a draw. AGAIN!"
  },
  {
    name: "Everett", emoji: "🐸",
    pre:  "As Kermit would say — it's not easy being green, but it IS easy beating you! 🐸",
    win:  "KERMIT WOULD BE SO PROUD OF ME RIGHT NOW! 🐸🎉",
    lose: "It's not easy being... a loser. Even Kermit has bad days. 🐸😢",
    tie:  "A tie?! Kermit never settles for a tie. NEITHER DO I!"
  },
  {
    name: "Ronan", emoji: "🎮",
    pre:  "I've been training for this since I could hold a controller. GAME ON! 🎮",
    win:  "GG EZ! You just got destroyed! New high score! 🏆🎮",
    lose: "I've been spawn camped! Respawning and coming back for REVENGE! 😡",
    tie:  "A tie?! This is a GLITCH. REMATCH. NOW!"
  }
];

// =============================================
// SOUND EFFECTS (Web Audio API — no files needed)
// =============================================

let audioCtx = null;
let isMuted = false;

function toggleMute() {
  isMuted = !isMuted;
  const btn = document.getElementById("mute-btn");
  if (btn) btn.textContent = isMuted ? "🔇" : "🔊";
}

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function playTone(freq, type, startTime, duration, gain, endFreq) {
  if (isMuted) return;
  try {
    const ctx = getAudioContext();
    const osc      = ctx.createOscillator();
    const gainNode = ctx.createGain();
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    if (endFreq !== undefined) {
      osc.frequency.linearRampToValueAtTime(endFreq, startTime + duration);
    }
    gainNode.gain.setValueAtTime(gain, startTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    osc.start(startTime);
    osc.stop(startTime + duration);
  } catch(e) {}
}

// Player clicks a choice
function soundSelect() {
  const t = getAudioContext().currentTime;
  playTone(440, "sine", t,        0.08, 0.25);
  playTone(660, "sine", t + 0.06, 0.10, 0.20);
}

// Countdown tick: Rock... Paper... Scissors...
function soundTick() {
  const t = getAudioContext().currentTime;
  playTone(330, "square", t, 0.1, 0.12);
}

// SHOOT!
function soundShoot() {
  const t = getAudioContext().currentTime;
  playTone(220, "sawtooth", t + 0.00, 0.05, 0.20);
  playTone(440, "sawtooth", t + 0.04, 0.05, 0.20);
  playTone(880, "sawtooth", t + 0.08, 0.12, 0.25);
}

// Opponent choice pops in
function soundReveal() {
  const t = getAudioContext().currentTime;
  playTone(523, "sine", t + 0.00, 0.08, 0.20);
  playTone(659, "sine", t + 0.07, 0.08, 0.20);
  playTone(784, "sine", t + 0.14, 0.12, 0.25);
}

// Player wins the round
function soundWin() {
  const t = getAudioContext().currentTime;
  [523, 659, 784, 1047].forEach((f, i) => {
    playTone(f, "sine", t + i * 0.10, 0.15, 0.30);
  });
}

// Player loses the round
function soundLose() {
  const t = getAudioContext().currentTime;
  [392, 330, 294, 220].forEach((f, i) => {
    playTone(f, "triangle", t + i * 0.14, 0.18, 0.25);
  });
}

// Tie
function soundTie() {
  const t = getAudioContext().currentTime;
  playTone(440, "sine", t + 0.00, 0.12, 0.20);
  playTone(440, "sine", t + 0.18, 0.12, 0.15);
}

// Final victory fanfare
function soundVictory() {
  const t = getAudioContext().currentTime;
  const notes = [523, 659, 784, 659, 784, 1047];
  const times = [0.0, 0.15, 0.30, 0.50, 0.65, 0.80];
  notes.forEach((f, i) => {
    playTone(f, "triangle", t + times[i], 0.20, 0.35);
  });
}

// --- Game State ---
let shuffledOpponents = [];
let currentOpponentIndex = 0;
let defeatedOpponents = [];
let gamePhase = "start";
let lastResult = null;

// =============================================
// UTILITY FUNCTIONS
// =============================================

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getRPSResult(playerChoice, opponentChoice) {
  if (playerChoice === opponentChoice) return "tie";
  if (
    (playerChoice === "rock"     && opponentChoice === "scissors") ||
    (playerChoice === "scissors" && opponentChoice === "paper")   ||
    (playerChoice === "paper"    && opponentChoice === "rock")
  ) return "player";
  return "opponent";
}

function getChoiceEmoji(choice) {
  return { rock: "🪨", paper: "📄", scissors: "✂️" }[choice] || "";
}

// =============================================
// GAME FLOW
// =============================================

function startGame() {
  shuffledOpponents = shuffle(opponents);
  currentOpponentIndex = 0;
  defeatedOpponents = [];
  lastResult = null;
  gamePhase = "choose";
  renderGame();
}

function playRound(playerChoice) {
  if (gamePhase !== "choose") return;
  soundSelect(); // NEW
  const choices = ["rock", "paper", "scissors"];
  const opponentChoice = choices[Math.floor(Math.random() * 3)];
  const result = getRPSResult(playerChoice, opponentChoice);
  gamePhase = "battle";
  renderBattle(playerChoice, opponentChoice, result);
}

function renderBattle(playerChoice, opponentChoice, result) {
  const app = document.getElementById("app");
  const opponent = shuffledOpponents[currentOpponentIndex];
  const choiceEmojis = ["🪨", "📄", "✂️"];
  const words = ["Rock...", "Paper...", "Scissors...", "SHOOT! 🎯"];

  app.innerHTML = `
    <div class="screen battle-screen">
      <div class="battle-title">⚔️ BATTLE! ⚔️</div>

      <div class="battle-arena">
        <div class="battle-side">
          <div class="battle-label">You</div>
          <div class="battle-emoji player-battle-emoji">${getChoiceEmoji(playerChoice)}</div>
          <div class="battle-choice-name">${playerChoice.charAt(0).toUpperCase() + playerChoice.slice(1)}</div>
        </div>

        <div class="battle-vs">VS</div>

        <div class="battle-side">
          <div class="battle-label">${opponent.name}</div>
          <div class="battle-emoji opponent-battle-emoji" id="spinning-emoji">🪨</div>
          <div class="battle-choice-name" id="opponent-choice-name">???</div>
        </div>
      </div>

      <div class="countdown" id="countdown">Rock...</div>
    </div>
  `;

  const countdownEl = document.getElementById("countdown");
  const spinningEl  = document.getElementById("spinning-emoji");
  const nameEl      = document.getElementById("opponent-choice-name");

  let wordIndex = 0;
  let spinIndex = 0;

  // Rapidly cycle through emojis to simulate "thinking"
  const spinInterval = setInterval(() => {
    spinIndex = (spinIndex + 1) % 3;
    if (spinningEl) spinningEl.textContent = choiceEmojis[spinIndex];
  }, 110);

  // Cycle through the countdown words
 const wordInterval = setInterval(() => {
    wordIndex++;
    if (wordIndex < words.length && countdownEl) {
      countdownEl.textContent = words[wordIndex];
      countdownEl.classList.remove("pop");
      void countdownEl.offsetWidth;
      countdownEl.classList.add("pop");
      if (wordIndex < words.length - 1) soundTick();  // NEW: Rock/Paper/Scissors ticks
      else                               soundShoot(); // NEW: SHOOT!
    }

    if (wordIndex >= words.length - 1) {
      clearInterval(wordInterval);

      setTimeout(() => {
        clearInterval(spinInterval);
        if (spinningEl) {
          spinningEl.textContent = getChoiceEmoji(opponentChoice);
          spinningEl.classList.add("reveal");
          soundReveal(); // NEW
        }
        if (nameEl) {
          nameEl.textContent = opponentChoice.charAt(0).toUpperCase() + opponentChoice.slice(1);
        }

        setTimeout(() => {
          lastResult = result;
          gamePhase = "result";
          renderResult(playerChoice, opponentChoice, result);
        }, 900);

      }, 300);
    }
  }, 680);
}

function advance() {
  if (lastResult === "player") {
    defeatedOpponents.push(shuffledOpponents[currentOpponentIndex].name);
    currentOpponentIndex++;
    if (currentOpponentIndex >= shuffledOpponents.length) {
      gamePhase = "winner";
    } else {
      gamePhase = "choose";
    }
  } else {
    gamePhase = "choose";
  }
  lastResult = null;
  renderGame();
}

function resetGame() {
  gamePhase = "start";
  shuffledOpponents = [];
  currentOpponentIndex = 0;
  defeatedOpponents = [];
  lastResult = null;
  renderGame();
}

// =============================================
// RENDER FUNCTIONS
// =============================================

function renderGame() {
  const app = document.getElementById("app");
  if (gamePhase === "start")   renderStart(app);
  if (gamePhase === "choose")  renderChoose(app);
  if (gamePhase === "winner")  renderWinner(app);
}

function renderStart(app) {
  app.innerHTML = `
    <div class="screen start-screen">
      <div class="title-emoji">🪨📄✂️</div>
      <h1 class="title">Dutcher Family<br>Rock Paper Scissors</h1>
      <p class="subtitle">Can you defeat all ${opponents.length} members of the Dutcher Family?</p>
      <button class="btn btn-start" onclick="startGame()">Let's Play!</button>
    </div>
  `;
}

function renderChoose(app) {
  const opponent = shuffledOpponents[currentOpponentIndex];
  const progressPercent = (defeatedOpponents.length / shuffledOpponents.length) * 100;

  app.innerHTML = `
    <div class="screen choose-screen">
      <div class="progress-wrap">
        <div class="progress-label">Defeated: ${defeatedOpponents.length} / ${shuffledOpponents.length}</div>
        <div class="progress-bar">
          <div class="progress-fill" style="width:${progressPercent}%"></div>
        </div>
      </div>

      <div class="opponent-card">
        <div class="opponent-emoji">${opponent.emoji}</div>
        <div class="opponent-name">${opponent.name}</div>
        <div class="speech-bubble">"${opponent.pre}"</div>
      </div>

      <p class="choose-prompt">Choose your weapon!</p>

      <div class="choices">
        <button class="btn btn-choice" onclick="playRound('rock')">🪨<span>Rock</span></button>
        <button class="btn btn-choice" onclick="playRound('paper')">📄<span>Paper</span></button>
        <button class="btn btn-choice" onclick="playRound('scissors')">✂️<span>Scissors</span></button>
      </div>

      ${defeatedOpponents.length > 0 ? `
        <div class="defeated-list">
          <strong>Defeated:</strong> ${defeatedOpponents.join(", ")}
        </div>` : ""}
    </div>
  `;
}

function renderResult(playerChoice, opponentChoice, result) {
  // NEW: play result sound
  if      (result === "player")   soundWin();
  else if (result === "opponent") soundLose();
  else                            soundTie();

  const app = document.getElementById("app");
  const opponent = shuffledOpponents[currentOpponentIndex];

  const resultText = result === "player"
    ? "🎉 You Win This Round!"
    : result === "opponent"
    ? "😬 You Lost This Round!"
    : "🤝 It's a Tie!";

  const resultClass = result === "player" ? "result-win"
    : result === "opponent" ? "result-lose"
    : "result-tie";

  const opponentQuote = result === "player"
    ? opponent.lose
    : result === "opponent"
    ? opponent.win
    : opponent.tie;

  const nextBtnText = result === "player"
    ? (currentOpponentIndex + 1 >= shuffledOpponents.length ? "Claim Victory! 🏆" : "Next Opponent ➡️")
    : "Try Again 🔄";

  app.innerHTML = `
    <div class="screen result-screen">
      <div class="result-banner ${resultClass}">${resultText}</div>

      <div class="choices-display">
        <div class="choice-box">
          <div class="choice-label">You</div>
          <div class="choice-emoji">${getChoiceEmoji(playerChoice)}</div>
          <div class="choice-name">${playerChoice.charAt(0).toUpperCase() + playerChoice.slice(1)}</div>
        </div>
        <div class="vs-label">VS</div>
        <div class="choice-box">
          <div class="choice-label">${opponent.name}</div>
          <div class="choice-emoji">${getChoiceEmoji(opponentChoice)}</div>
          <div class="choice-name">${opponentChoice.charAt(0).toUpperCase() + opponentChoice.slice(1)}</div>
        </div>
      </div>

      <div class="opponent-card small">
        <div class="opponent-emoji">${opponent.emoji}</div>
        <div class="speech-bubble">"${opponentQuote}"</div>
      </div>

      <button class="btn btn-start" onclick="advance()">${nextBtnText}</button>
    </div>
  `;
}

function renderWinner(app) {
  soundVictory(); // NEW
  app.innerHTML = `
    <div class="screen winner-screen">
      <div class="title-emoji">🏆🎉🏆</div>
      <h1 class="title">YOU DID IT!</h1>
      <p class="subtitle">You defeated every single member of the Dutcher Family!<br>
      You are the ultimate Rock Paper Scissors champion!</p>
      <div class="defeated-all">
        ${shuffledOpponents.map(o => `<span class="defeated-badge">${o.emoji} ${o.name}</span>`).join("")}
      </div>
      <button class="btn btn-start" onclick="resetGame()">Play Again 🔄</button>
    </div>
  `;
}

// =============================================
// INIT
// =============================================
document.addEventListener("DOMContentLoaded", () => {
  renderGame();
});