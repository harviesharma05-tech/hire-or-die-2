function startNewGame() {
    const nameInput = document.getElementById("playerNameInput");
    player.name = nameInput?.value || "Player";
    document.getElementById("nameStep").classList.add("hidden");
    document.getElementById("characterStep").classList.remove("hidden");
    renderCharacterGrid();
}

function renderCharacterGrid() {
    const grid = document.getElementById("characterGrid");
    grid.innerHTML = CHARACTERS.map(c => 
        `<div class="charCard" onclick="selectCharacter('${c.id}')">${c.name}</div>`
    ).join("");
}

function selectCharacter(id) {
    player.character = id;
    document.querySelectorAll(".charCard").forEach((e, i) => {
        e.classList.toggle("selected", CHARACTERS[i].id === id);
    });
}

function proceedToCharacter() {
    startNewGame();
}

function proceedToDifficulty() {
    document.getElementById("characterStep").classList.add("hidden");
    document.getElementById("difficultyStep").classList.remove("hidden");
    renderDifficultyGrid();
}

function renderDifficultyGrid() {
    const grid = document.getElementById("difficultyGrid");
    grid.innerHTML = DIFFICULTIES.map(d => 
        `<div class="diffCard" onclick="selectDifficulty('${d.id}')">${d.name}</div>`
    ).join("");
}

function selectDifficulty(diff) {
    difficulty = diff;
    document.querySelectorAll(".overlay").forEach(e => e.classList.add("hidden"));
    gameState = GAME_STATE.PLAYING;
    advanceToLevel(0);
}

function showOverlay(id) {
    document.querySelectorAll(".overlay").forEach(e => e.classList.add("hidden"));
    document.getElementById(id)?.classList.remove("hidden");
}

function hideOverlays() {
    document.querySelectorAll(".overlay").forEach(e => e.classList.add("hidden"));
}
