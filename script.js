const fallbackIcon = "../Codex Project/assets/makrura.png";

const raceData = {
  "night-elf": {
    title: "Night Elf Unit Value Game",
    units: [
      {
        name: "Wisp",
        gold: 60,
        wood: 0,
        supply: 1,
        time: 14,
        icon: "./assets/wisp.png",
        link: "https://liquipedia.net/warcraft/Wisp",
      },
      {
        name: "Archer",
        gold: 130,
        wood: 10,
        supply: 2,
        time: 20,
        icon: "./assets/Wc3BTNArcher.png",
        link: "https://liquipedia.net/warcraft/Archer",
      },
      {
        name: "Huntress",
        gold: 195,
        wood: 20,
        supply: 3,
        time: 30,
        icon: "./assets/Hunt.png",
        link: "https://liquipedia.net/warcraft/Huntress",
      },
      {
        name: "Glaive Thrower",
        gold: 210,
        wood: 65,
        supply: 3,
        time: 48,
        icon: "./assets/Wc3BTNGlaiveThrower.png",
        link: "https://liquipedia.net/warcraft/Glaive_Thrower",
      },
      {
        name: "Dryad",
        gold: 145,
        wood: 60,
        supply: 3,
        time: 30,
        icon: "./assets/Wc3BTNDryad.png",
        link: "https://liquipedia.net/warcraft/Dryad",
      },
      {
        name: "Druid of the Claw",
        gold: 255,
        wood: 80,
        supply: 4,
        time: 35,
        icon: "./assets/Wc3BTNDruidOfTheClaw.png",
        link: "https://liquipedia.net/warcraft/Druid_of_the_Claw",
      },
      {
        name: "Mountain Giant",
        gold: 350,
        wood: 100,
        supply: 7,
        time: 50,
        icon: "./assets/Wc3BTNMountainGiant.png",
        link: "https://liquipedia.net/warcraft/Mountain_Giant",
      },
      {
        name: "Hippogryph",
        gold: 160,
        wood: 20,
        supply: 2,
        time: 30,
        icon: "./assets/Wc3BTNHippogriff.png",
        link: "https://liquipedia.net/warcraft/Hippogryph",
      },
      {
        name: "Druid of the Talon",
        gold: 135,
        wood: 20,
        supply: 2,
        time: 22,
        icon: "./assets/Wc3BTNDruidOfTheTalon.png",
        link: "https://liquipedia.net/warcraft/Druid_of_the_Talon",
      },
      {
        name: "Faerie Dragon",
        gold: 155,
        wood: 25,
        supply: 2,
        time: 25,
        icon: "./assets/Wc3BTNFaerieDragon.png",
        link: "https://liquipedia.net/warcraft/Faerie_Dragon",
      },
      {
        name: "Chimaera",
        gold: 330,
        wood: 70,
        supply: 5,
        time: 60,
        icon: "./assets/Wc3BTNChimaera.png",
        link: "https://liquipedia.net/warcraft/Chimaera",
      },
    ],
  },
  human: {
    title: "Human Unit Value Game",
    units: [
      { name: "Peasant", gold: 75, wood: 0, supply: 1, time: 15, icon: "./assets/Wc3BTNPeasant.png", link: "https://liquipedia.net/warcraft/Peasant" },
      { name: "Footman", gold: 135, wood: 0, supply: 2, time: 20, icon: "./assets/Wc3BTNFootman.png", link: "https://liquipedia.net/warcraft/Footman" },
      { name: "Rifleman", gold: 205, wood: 30, supply: 3, time: 26, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Rifleman" },
      { name: "Priest", gold: 135, wood: 10, supply: 2, time: 28, icon: "./assets/Wc3BTNPriest.png", link: "https://liquipedia.net/warcraft/Priest" },
      { name: "Sorceress", gold: 155, wood: 20, supply: 2, time: 30, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Sorceress" },
      { name: "Spell Breaker", gold: 215, wood: 30, supply: 3, time: 28, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Spell_Breaker" },
      { name: "Flying Machine", gold: 100, wood: 30, supply: 1, time: 13, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Flying_Machine" },
      { name: "Mortar Team", gold: 180, wood: 70, supply: 3, time: 32, icon: "./assets/Wc3BTNMortarTeam.png", link: "https://liquipedia.net/warcraft/Mortar_Team" },
      { name: "Dragonhawk Rider", gold: 200, wood: 30, supply: 3, time: 28, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Dragonhawk_Rider" },
      { name: "Knight", gold: 245, wood: 60, supply: 4, time: 40, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Knight" },
      { name: "Gryphon Rider", gold: 280, wood: 70, supply: 4, time: 45, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Gryphon_Rider" },
    ],
  },
  orc: {
    title: "Orc Unit Value Game",
    units: [
      { name: "Peon", gold: 75, wood: 0, supply: 1, time: 15, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Peon" },
      { name: "Grunt", gold: 200, wood: 0, supply: 3, time: 30, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Grunt" },
      { name: "Troll Headhunter", gold: 140, wood: 20, supply: 2, time: 22, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Troll_Headhunter" },
      { name: "Shaman", gold: 130, wood: 20, supply: 2, time: 30, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Shaman" },
      { name: "Witch Doctor", gold: 145, wood: 25, supply: 2, time: 28, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Witch_Doctor" },
      { name: "Raider", gold: 180, wood: 40, supply: 3, time: 28, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Raider" },
      { name: "Kodo Beast", gold: 255, wood: 60, supply: 4, time: 30, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Kodo_Beast" },
      { name: "Demolisher", gold: 220, wood: 50, supply: 4, time: 40, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Demolisher" },
      { name: "Wind Rider", gold: 265, wood: 40, supply: 4, time: 35, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Wind_Rider" },
      { name: "Spirit Walker", gold: 195, wood: 35, supply: 3, time: 38, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Spirit_Walker" },
      { name: "Tauren", gold: 300, wood: 100, supply: 5, time: 39, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Tauren" },
    ],
  },
  undead: {
    title: "Undead Unit Value Game",
    units: [
      { name: "Acolyte", gold: 75, wood: 0, supply: 1, time: 15, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Acolyte" },
      { name: "Ghoul", gold: 120, wood: 0, supply: 2, time: 18, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Ghoul" },
      { name: "Crypt Fiend", gold: 215, wood: 40, supply: 3, time: 30, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Crypt_Fiend" },
      { name: "Gargoyle", gold: 175, wood: 30, supply: 2, time: 35, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Gargoyle" },
      { name: "Necromancer", gold: 145, wood: 20, supply: 2, time: 24, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Necromancer" },
      { name: "Banshee", gold: 155, wood: 30, supply: 2, time: 28, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Banshee" },
      { name: "Meat Wagon", gold: 230, wood: 50, supply: 4, time: 36, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Meat_Wagon" },
      { name: "Obsidian Statue", gold: 200, wood: 35, supply: 3, time: 35, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Obsidian_Statue" },
      { name: "Abomination", gold: 240, wood: 70, supply: 4, time: 40, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Abomination" },
      { name: "Frost Wyrm", gold: 385, wood: 120, supply: 7, time: 60, icon: fallbackIcon, link: "https://liquipedia.net/warcraft/Frost_Wyrm" },
    ],
  },
};

const fields = ["gold", "wood", "supply", "time"];
const fieldLabels = {
  gold: "Gold",
  wood: "Wood",
  supply: "Supply",
  time: "Time",
};
const fieldIcons = {
  gold: { src: "./assets/23px-Gold_WC3_Icon.gif", alt: "Gold icon" },
  wood: { src: "./assets/Lumber_WC3_Icon.gif", alt: "Wood icon" },
  supply: { src: "./assets/23px-Food_WC3_Icon.gif", alt: "Supply icon" },
  time: { src: "./assets/time.png", alt: "Time icon" },
};

const gameHead = document.querySelector("#game-head");
const gameBody = document.querySelector("#game-body");
const shuffleButton = document.querySelector("#shuffle-button");
const resetButton = document.querySelector("#reset-button");
const revealButton = document.querySelector("#reveal-button");
const musicToggle = document.querySelector("#music-toggle");
const supplyOnlyToggle = document.querySelector("#supply-only-toggle");
const hardcoreToggle = document.querySelector("#hardcore-toggle");
const correctCount = document.querySelector("#correct-count");
const totalCount = document.querySelector("#total-count");
const timerDisplay = document.querySelector("#timer-display");
const statusText = document.querySelector("#status-text");
const confettiCanvas = document.querySelector("#confetti-canvas");
const raceButtons = document.querySelectorAll(".race-button");
const pageTitle = document.querySelector("#page-title");

const YOUTUBE_MUSIC_URL = "https://www.youtube.com/watch?v=IBvf7KUEZ78";

let currentRace = "night-elf";
let displayedUnits = [...raceData[currentRace].units];
let displayedFields = [...fields];
let isHardcoreMode = false;
let isSupplyOnlyMode = false;
let timerStart = null;
let timerIntervalId = null;
let audioContext = null;
let isRevealMode = false;
let hasCelebratedCompletion = false;
let confettiFrameId = null;
let confettiPieces = [];
let confettiEndTime = 0;

buildTable();
updateScore();
renderStatus();
renderTimer(0);

shuffleButton.addEventListener("click", shuffleBoard);
resetButton.addEventListener("click", resetBoard);
revealButton.addEventListener("click", revealAnswers);
musicToggle.addEventListener("change", handleMusicToggle);
supplyOnlyToggle.addEventListener("change", handleSupplyOnlyToggle);
hardcoreToggle.addEventListener("change", handleHardcoreToggle);
raceButtons.forEach((button) => {
  button.addEventListener("click", () => handleRaceSelect(button));
});
window.addEventListener("pointerdown", unlockAudio, { once: true });
window.addEventListener("keydown", unlockAudio, { once: true });
window.addEventListener("resize", resizeConfettiCanvas);

resizeConfettiCanvas();

function buildTable() {
  buildHeader();

  const rows = displayedUnits.map((unit) => {
    const row = document.createElement("tr");

    const iconCell = document.createElement("th");
    iconCell.scope = "row";
    iconCell.className = "icon-cell";
    const iconWrapper = unit.link ? document.createElement("a") : document.createElement("span");
    iconWrapper.className = "unit-icon-link";

    if (unit.link) {
      iconWrapper.href = unit.link;
      iconWrapper.target = "_blank";
      iconWrapper.rel = "noreferrer";
      iconWrapper.title = `Open ${unit.name} on Liquipedia`;
    }

    const unitIcon = document.createElement("img");
    unitIcon.className = "unit-icon";
    unitIcon.src = unit.icon;
    unitIcon.alt = `${unit.name} icon`;
    iconWrapper.append(unitIcon);
    iconCell.append(iconWrapper);
    row.append(iconCell);

    const labelCell = document.createElement("th");
    labelCell.className = "unit-cell";
    const unitName = document.createElement("span");
    unitName.className = "unit-name";
    unitName.textContent = unit.name;
    labelCell.append(unitName);
    row.append(labelCell);

    for (const field of displayedFields) {
      const cell = document.createElement("td");
      const input = document.createElement("input");
      input.className = "cell-input";
      input.type = "number";
      input.inputMode = "numeric";
      input.placeholder = "?";
      input.dataset.unitName = unit.name;
      input.dataset.field = field;
      input.dataset.state = "empty";
      input.autocomplete = "off";
      input.addEventListener("input", handleInput);
      input.addEventListener("blur", handleBlur);
      cell.append(input);
      row.append(cell);
    }

    return row;
  });

  gameBody.replaceChildren(...rows);
  totalCount.textContent = String(displayedUnits.length * displayedFields.length);
}

function buildHeader() {
  const row = document.createElement("tr");

  const iconHeader = document.createElement("th");
  iconHeader.scope = "col";
  iconHeader.className = "icon-col";
  iconHeader.textContent = "Icon";
  row.append(iconHeader);

  const unitHeader = document.createElement("th");
  unitHeader.scope = "col";
  unitHeader.className = "unit-col";
  unitHeader.textContent = "Unit Name";
  row.append(unitHeader);

  displayedFields.forEach((field) => {
    const header = document.createElement("th");
    header.scope = "col";
    header.className = `value-header value-header-${field}`;

    const iconBadge = document.createElement("span");
    iconBadge.className = `header-value-icon header-value-icon-${field}`;

    const iconImage = document.createElement("img");
    iconImage.className = `header-value-icon-image header-value-icon-image-${field}`;
    iconImage.src = fieldIcons[field].src;
    iconImage.alt = fieldIcons[field].alt;
    iconBadge.append(iconImage);

    const label = document.createElement("span");
    label.className = "value-header-label";
    label.textContent = fieldLabels[field];

    header.append(iconBadge, label);
    row.append(header);
  });

  gameHead.replaceChildren(row);
}

function handleInput(event) {
  const input = event.target;

  if (input.value.trim() === "") {
    input.dataset.state = "empty";
    hasCelebratedCompletion = false;
  } else if (!isHardcoreMode) {
    applyValidationState(input);
  }

  updateScore();
}

function handleBlur(event) {
  const input = event.target;
  if (input.value.trim() === "") {
    input.dataset.state = "empty";
    hasCelebratedCompletion = false;
    updateScore();
    return;
  }

  const isCorrect = applyValidationState(input);
  updateScore();

  if (isHardcoreMode && !isCorrect) {
    statusText.textContent = "Wrong answer. Hardcore Mode reset and reshuffled the board.";
    playHardcoreFailSound();
    resetBoard({ shuffle: true, keepTimer: false });
    timerStart = Date.now();
    startTimer();
  }

  maybeCompleteBoard();
}

function applyValidationState(input) {
  const unit = getCurrentUnits().find((entry) => entry.name === input.dataset.unitName);
  const field = input.dataset.field;
  const rawValue = input.value.trim();
  const expected = unit[field];
  const isCorrect = Number(rawValue) === expected;

  input.dataset.state = isCorrect ? "correct" : "wrong";
  return isCorrect;
}

function updateScore() {
  const inputs = document.querySelectorAll(".cell-input");
  const correct = Array.from(inputs).filter((input) => input.dataset.state === "correct").length;
  correctCount.textContent = String(correct);
}

function revealAnswers() {
  isRevealMode = true;
  hasCelebratedCompletion = true;
  const inputs = document.querySelectorAll(".cell-input");
  inputs.forEach((input) => {
    const unit = getCurrentUnits().find((entry) => entry.name === input.dataset.unitName);
    const field = input.dataset.field;
    input.value = String(unit[field]);
    input.dataset.state = "correct";
  });

  updateScore();
  maybeCompleteBoard();
}

function shuffleBoard() {
  displayedUnits = shuffleArray([...displayedUnits]);
  displayedFields = isSupplyOnlyMode ? ["supply"] : shuffleArray([...displayedFields]);
  buildTable();
  updateScore();
}

function resetBoard(options = {}) {
  const { shuffle = false, keepTimer = false } = options;
  isRevealMode = false;
  hasCelebratedCompletion = false;
  stopConfetti();

  if (shuffle) {
    displayedUnits = shuffleArray([...getCurrentUnits()]);
    displayedFields = isSupplyOnlyMode ? ["supply"] : shuffleArray([...fields]);
    buildTable();
  } else {
    const inputs = document.querySelectorAll(".cell-input");
    inputs.forEach((input) => {
      input.value = "";
      input.dataset.state = "empty";
    });
  }

  updateScore();

  if (!keepTimer) {
    stopTimer();
    renderTimer(0);
  }

  renderStatus();
}

function handleSupplyOnlyToggle() {
  isSupplyOnlyMode = supplyOnlyToggle.checked;
  displayedFields = isSupplyOnlyMode ? ["supply"] : [...fields];
  resetBoard({ shuffle: true, keepTimer: isHardcoreMode });
  renderStatus();
}

function handleHardcoreToggle() {
  unlockAudio();
  isHardcoreMode = hardcoreToggle.checked;

  if (isHardcoreMode) {
    timerStart = Date.now();
    startTimer();
    resetBoard({ shuffle: true, keepTimer: true });
    playHardcoreStartSound();
    statusText.textContent = "Hardcore Mode is live. A wrong answer will reset and reshuffle everything.";
    return;
  }

  stopTimer();
  renderTimer(0);
  resetBoard({ shuffle: true, keepTimer: true });
  statusText.textContent = "Hardcore Mode turned off. Board reset and shuffled.";
}

function maybeCompleteBoard() {
  const inputs = Array.from(document.querySelectorAll(".cell-input"));
  if (inputs.length === 0) {
    return;
  }

  const allCorrect = inputs.every((input) => input.dataset.state === "correct");

  if (!allCorrect) {
    return;
  }

  if (isHardcoreMode) {
    stopTimer();
    playHardcoreWinSound();
    statusText.textContent = `Completed in ${timerDisplay.textContent}.`;
  } else {
    statusText.textContent = isSupplyOnlyMode
      ? "Perfect. You completed Supply Only mode."
      : "Perfect. You completed the full board.";
  }

  if (!isRevealMode && !hasCelebratedCompletion) {
    hasCelebratedCompletion = true;
    launchConfetti();
  }
}

function startTimer() {
  stopTimer();
  timerIntervalId = window.setInterval(() => {
    renderTimer(Date.now() - timerStart);
  }, 10);
}

function stopTimer() {
  window.clearInterval(timerIntervalId);
  timerIntervalId = null;
}

function renderTimer(elapsedMs) {
  const totalCentiseconds = Math.floor(elapsedMs / 10);
  const minutes = Math.floor(totalCentiseconds / 6000);
  const seconds = Math.floor((totalCentiseconds % 6000) / 100);
  const centiseconds = totalCentiseconds % 100;
  timerDisplay.textContent = `${pad(minutes)}:${pad(seconds)}.${pad(centiseconds)}`;
}

function renderStatus() {
  if (isHardcoreMode) {
    statusText.textContent = isSupplyOnlyMode
      ? "Hardcore Mode is live in Supply Only mode. Finish the board without making a mistake."
      : "Hardcore Mode is live. Finish the board without making a mistake.";
    return;
  }

  statusText.textContent = isSupplyOnlyMode
    ? "Supply Only mode is active. Practice just the supply column."
    : "Fill the values from memory. In Hardcore Mode, a wrong answer resets and shuffles the board.";
}

function handleMusicToggle() {
  if (musicToggle.checked) {
    openMusic();
    musicToggle.checked = false;
    return;
  }
}

function handleRaceSelect(selectedButton) {
  currentRace = selectedButton.dataset.race;

  raceButtons.forEach((button) => {
    const isActive = button === selectedButton;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  pageTitle.textContent = raceData[currentRace].title;
  displayedUnits = [...getCurrentUnits()];
  displayedFields = getDefaultFields();

  if (isHardcoreMode) {
    resetBoard({ shuffle: true, keepTimer: false });
    timerStart = Date.now();
    startTimer();
    statusText.textContent = `${selectedButton.title} Hardcore run started. One mistake will reset and reshuffle the board.`;
    return;
  }

  buildTable();
  updateScore();
  renderStatus();
}

function openMusic() {
  window.open(YOUTUBE_MUSIC_URL, "_blank", "noopener,noreferrer");
}

function unlockAudio() {
  if (audioContext || !window.AudioContext) {
    return;
  }

  audioContext = new window.AudioContext();
}

function playHardcoreStartSound() {
  if (!audioContext) {
    return;
  }

  if (audioContext.state === "suspended") {
    audioContext.resume().catch(() => {});
    return;
  }

  const now = audioContext.currentTime;
  const master = audioContext.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(0.12, now + 0.03);
  master.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
  master.connect(audioContext.destination);

  const low = audioContext.createOscillator();
  low.type = "sawtooth";
  low.frequency.setValueAtTime(120, now);
  low.frequency.exponentialRampToValueAtTime(82, now + 0.5);
  low.connect(master);
  low.start(now);
  low.stop(now + 0.54);

  const mid = audioContext.createOscillator();
  mid.type = "triangle";
  mid.frequency.setValueAtTime(196, now + 0.07);
  mid.frequency.exponentialRampToValueAtTime(294, now + 0.62);
  mid.connect(master);
  mid.start(now + 0.07);
  mid.stop(now + 0.68);

  const high = audioContext.createOscillator();
  high.type = "sine";
  high.frequency.setValueAtTime(392, now + 0.2);
  high.frequency.exponentialRampToValueAtTime(587, now + 0.92);
  high.connect(master);
  high.start(now + 0.2);
  high.stop(now + 1);
}

function playHardcoreFailSound() {
  if (!audioContext) {
    return;
  }

  if (audioContext.state === "suspended") {
    audioContext.resume().catch(() => {});
    return;
  }

  const now = audioContext.currentTime;
  const master = audioContext.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(0.1, now + 0.01);
  master.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
  master.connect(audioContext.destination);

  const buzz = audioContext.createOscillator();
  buzz.type = "sawtooth";
  buzz.frequency.setValueAtTime(280, now);
  buzz.frequency.exponentialRampToValueAtTime(120, now + 0.32);
  buzz.connect(master);
  buzz.start(now);
  buzz.stop(now + 0.35);

  const drop = audioContext.createOscillator();
  drop.type = "triangle";
  drop.frequency.setValueAtTime(180, now + 0.08);
  drop.frequency.exponentialRampToValueAtTime(70, now + 0.5);
  drop.connect(master);
  drop.start(now + 0.08);
  drop.stop(now + 0.52);
}

function playHardcoreWinSound() {
  if (!audioContext) {
    return;
  }

  if (audioContext.state === "suspended") {
    audioContext.resume().catch(() => {});
    return;
  }

  const now = audioContext.currentTime;
  const master = audioContext.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(0.09, now + 0.02);
  master.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
  master.connect(audioContext.destination);

  const notes = [
    { time: 0, freq: 392, type: "triangle", duration: 0.2 },
    { time: 0.16, freq: 493.88, type: "triangle", duration: 0.2 },
    { time: 0.32, freq: 587.33, type: "sine", duration: 0.24 },
    { time: 0.5, freq: 783.99, type: "sine", duration: 0.28 },
  ];

  notes.forEach((note) => {
    const osc = audioContext.createOscillator();
    osc.type = note.type;
    osc.frequency.setValueAtTime(note.freq, now + note.time);
    osc.connect(master);
    osc.start(now + note.time);
    osc.stop(now + note.time + note.duration);
  });
}

function resizeConfettiCanvas() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}

function launchConfetti() {
  resizeConfettiCanvas();
  const colors = ["#ff5f56", "#ffbd2e", "#27c93f", "#4da3ff", "#c77dff", "#ffffff"];
  confettiPieces = Array.from({ length: 180 }, () => ({
    x: Math.random() * confettiCanvas.width,
    y: -20 - Math.random() * confettiCanvas.height * 0.4,
    size: 6 + Math.random() * 8,
    speedY: 2.4 + Math.random() * 3.8,
    speedX: -2 + Math.random() * 4,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: -0.2 + Math.random() * 0.4,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));
  confettiEndTime = performance.now() + 2600;

  if (!confettiFrameId) {
    confettiCanvas.classList.add("is-active");
    animateConfetti();
  }
}

function animateConfetti() {
  const context = confettiCanvas.getContext("2d");
  context.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

  confettiPieces.forEach((piece) => {
    piece.x += piece.speedX;
    piece.y += piece.speedY;
    piece.rotation += piece.rotationSpeed;

    context.save();
    context.translate(piece.x, piece.y);
    context.rotate(piece.rotation);
    context.fillStyle = piece.color;
    context.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.6);
    context.restore();
  });

  const stillVisible = confettiPieces.some((piece) => piece.y < confettiCanvas.height + 30);
  if (performance.now() < confettiEndTime && stillVisible) {
    confettiFrameId = window.requestAnimationFrame(animateConfetti);
    return;
  }

  stopConfetti();
}

function stopConfetti() {
  window.cancelAnimationFrame(confettiFrameId);
  confettiFrameId = null;
  confettiPieces = [];
  const context = confettiCanvas.getContext("2d");
  context.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiCanvas.classList.remove("is-active");
}

function pad(value) {
  return String(value).padStart(2, "0");
}

function getCurrentUnits() {
  return raceData[currentRace].units;
}

function getDefaultFields() {
  return isSupplyOnlyMode ? ["supply"] : [...fields];
}

function shuffleArray(items) {
  for (let index = items.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [items[index], items[swapIndex]] = [items[swapIndex], items[index]];
  }

  return items;
}
