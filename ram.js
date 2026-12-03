
const memoryGrid = document.getElementById("memoryGrid");
const storageList = document.getElementById("storageList");

const requestAddress = document.getElementById("requestAddress");
const requestDescription = document.getElementById("requestDescription");

const gameMessage = document.getElementById("gameMessage");
const storageMessage = document.getElementById("storageMessage");
const ssdInstruction = document.getElementById("ssdInstruction");

const deliverButton = document.getElementById("deliverButton");
const loadButton = document.getElementById("loadButton");
const resetSelectionButton = document.getElementById("resetSelectionButton");

const roundNumber = document.getElementById("roundNumber");
const scoreNumber = document.getElementById("scoreNumber");
const levelNumber = document.getElementById("levelNumber");
const progressFill = document.getElementById("progressFill");

const gameScreen = document.getElementById("gameScreen");
const resultScreen = document.getElementById("resultScreen");

const TOTAL_ROUNDS = 8;
const RAM_CAPACITY = 3;

// Archivio SSD: tutti i dati disponibili.
const ssdData = [
    { address: "0x00A1", data: "User information" },
    { address: "0x00B2", data: "Graphics settings" },
    { address: "0x00C3", data: "Game statistics" },
    { address: "0x00D4", data: "Audio configuration" },
    { address: "0x00E5", data: "System process" },
    { address: "0x00F6", data: "Application data" },
    { address: "0x00G7", data: "Temporary files" },
    { address: "0x00H8", data: "CPU instructions" }
];

// Sequenza delle richieste della CPU.
const requests = [
    "0x00A1",
    "0x00B2",
    "0x00A1",
    "0x00D4",
    "0x00E5",
    "0x00C3",
    "0x00F6",
    "0x00B2"
];

let currentRound = 0;
let score = 0;
let ram = [];
let selectedRamSlot = null;
let selectedSsdAddress = null;
let waitingForReplacement = false;
let currentRequest = null;
let roundCompleted = false;
let cacheHits = 0;
let cacheMisses = 0;


// Inizializzazione della simulazione.
function startGame() {
    currentRound = 0;
    score = 0;
    cacheHits = 0;
    cacheMisses = 0;

    // RAM inizialmente contiene già due dati.
    ram = [
        { address: "0x00A1", data: "User information" },
        { address: "0x00C3", data: "Game statistics" },
        null
    ];

    selectedRamSlot = null;
    selectedSsdAddress = null;
    waitingForReplacement = false;
    roundCompleted = false;

    gameScreen.classList.remove("hidden");
    resultScreen.classList.add("hidden");

    updateScore();
    nextRound();
}


// Avvia la richiesta successiva.
function nextRound() {
    if (currentRound >= TOTAL_ROUNDS) {
        finishGame();
        return;
    }

    currentRequest = requests[currentRound];

    selectedRamSlot = null;
    selectedSsdAddress = null;
    waitingForReplacement = false;
    roundCompleted = false;

    requestAddress.textContent = currentRequest;
    requestDescription.textContent =
        "La CPU richiede questo indirizzo. Controlla se il dato è già presente nella RAM.";

    roundNumber.textContent =
        `${String(currentRound + 1).padStart(2, "0")} / ${TOTAL_ROUNDS}`;

    levelNumber.textContent =
        String(Math.floor(currentRound / 3) + 1).padStart(2, "0");

    progressFill.style.width =
        `${(currentRound / TOTAL_ROUNDS) * 100}%`;

    gameMessage.textContent =
        "Controlla la RAM e cerca l'indirizzo richiesto.";

    gameMessage.className = "game-message";

    storageMessage.textContent =
        "Se il dato non è presente, selezionalo nell'archivio SSD.";

    storageMessage.className = "game-message";

    ssdInstruction.textContent =
        "Se il dato manca nella RAM, cercalo qui e caricalo in memoria.";

    deliverButton.disabled = true;
    loadButton.disabled = true;

    renderRAM();
    renderSSD();
}


// Disegna le celle della RAM.
function renderRAM() {
    memoryGrid.innerHTML = "";

    ram.forEach((item, index) => {
        const slot = document.createElement("button");

        slot.type = "button";
        slot.className = "memory-slot";

        if (!item) {
            slot.classList.add("empty");
            slot.innerHTML = `
                <span class="slot-number">MEMORY SLOT ${index + 1}</span>
                <span class="slot-address">EMPTY</span>
                <span class="slot-data">Spazio disponibile</span>
            `;
        } else {
            slot.innerHTML = `
                <span class="slot-number">MEMORY SLOT ${index + 1}</span>
                <span class="slot-address">${item.address}</span>
                <span class="slot-data">${item.data}</span>
            `;
        }

        if (selectedRamSlot === index) {
            slot.classList.add("selected");
        }

        slot.addEventListener("click", () => {
            selectRAMSlot(index);
        });

        memoryGrid.appendChild(slot);
    });

    document.getElementById("ramCapacity").textContent =
        `${ram.filter(Boolean).length} / ${RAM_CAPACITY} SLOT`;
}


// Disegna i dati presenti nell'SSD.
function renderSSD() {
    storageList.innerHTML = "";

    ssdData.forEach(item => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "storage-item";

        button.innerHTML = `
            <span class="storage-address">${item.address}</span>
            <span class="storage-data">${item.data}</span>
        `;

        if (selectedSsdAddress === item.address) {
            button.classList.add("selected");
        }

        // I dati già presenti nella RAM non possono essere caricati di nuovo.
        const alreadyInRAM = ram.some(
            ramItem => ramItem && ramItem.address === item.address
        );

        if (alreadyInRAM) {
            button.disabled = true;
        }

        button.addEventListener("click", () => {
            selectSSDData(item);
        });

        storageList.appendChild(button);
    });
}


// Selezione di una cella RAM.
function selectRAMSlot(index) {
    if (roundCompleted) return;

    const item = ram[index];

    // Se la CPU richiede un dato già presente nella RAM.
    if (item && item.address === currentRequest) {
        selectedRamSlot = index;
        selectedSsdAddress = null;
        waitingForReplacement = false;

        gameMessage.textContent =
            "Cache HIT! Il dato è già nella RAM. Puoi inviarlo alla CPU.";

        gameMessage.className = "game-message good";

        storageMessage.textContent =
            "Non serve accedere all'SSD: il dato è già disponibile.";

        deliverButton.disabled = false;
        loadButton.disabled = true;

        renderRAM();
        renderSSD();
        return;
    }

    // Se è necessario sostituire una cella.
    if (waitingForReplacement && selectedSsdAddress) {
        selectedRamSlot = index;

        gameMessage.textContent =
            `Hai scelto lo slot ${index + 1}. Ora puoi caricare il dato dall'SSD.`;

        gameMessage.className = "game-message";

        loadButton.disabled = false;

        renderRAM();
        return;
    }

    // Se si seleziona un dato non richiesto.
    if (item) {
        gameMessage.textContent =
            "Questo non è l'indirizzo richiesto dalla CPU. Cerca quello corretto.";

        gameMessage.className = "game-message bad";
    } else {
        gameMessage.textContent =
            "Questo slot è libero. Seleziona prima il dato corretto dall'SSD.";

        gameMessage.className = "game-message";
    }
}


// Selezione di un dato dall'SSD.
function selectSSDData(item) {
    if (roundCompleted) return;

    if (item.address !== currentRequest) {
        storageMessage.textContent =
            "Indirizzo sbagliato! La CPU ha richiesto un altro dato.";

        storageMessage.className = "game-message bad";
        return;
    }

    selectedSsdAddress = item.address;
    selectedRamSlot = null;

    const emptySlot = ram.findIndex(slot => slot === null);

    if (emptySlot !== -1) {
        waitingForReplacement = false;
        selectedRamSlot = emptySlot;

        storageMessage.textContent =
            "Dato corretto! Hai trovato le informazioni nell'SSD. Puoi caricarle nello slot libero.";

        gameMessage.textContent =
            `Lo slot ${emptySlot + 1} è disponibile per il nuovo dato.`;

        loadButton.disabled = false;
    } else {
        waitingForReplacement = true;

        storageMessage.textContent =
            "Dato corretto! La RAM è piena. Seleziona una cella da sostituire.";

        gameMessage.textContent =
            "Scegli quale dato presente nella RAM vuoi sostituire.";

        loadButton.disabled = true;
    }

    storageMessage.className = "game-message good";
    gameMessage.className = "game-message";

    renderRAM();
    renderSSD();
}


// Caricamento di un dato dall'SSD alla RAM.
function loadData() {
    if (!selectedSsdAddress || selectedRamSlot === null) {
        return;
    }

    const data = ssdData.find(
        item => item.address === selectedSsdAddress
    );

    if (!data) return;

    // Inserisce il dato nello slot selezionato.
    ram[selectedRamSlot] = {
        address: data.address,
        data: data.data
    };

    cacheMisses++;

    gameMessage.textContent =
        "Dato caricato correttamente nella RAM. Ora puoi inviarlo alla CPU.";

    gameMessage.className = "game-message good";

    storageMessage.textContent =
        "Trasferimento SSD → RAM completato.";

    storageMessage.className = "game-message good";

    selectedSsdAddress = null;
    waitingForReplacement = false;

    deliverButton.disabled = false;
    loadButton.disabled = true;

    renderRAM();
    renderSSD();
}


// Invio del dato alla CPU.
function deliverData() {
    if (selectedRamSlot === null || roundCompleted) {
        return;
    }

    const item = ram[selectedRamSlot];

    if (!item || item.address !== currentRequest) {
        gameMessage.textContent =
            "Errore: il dato non corrisponde alla richiesta della CPU.";

        gameMessage.className = "game-message bad";
        return;
    }

    roundCompleted = true;

    const wasCacheHit = selectedSsdAddress === null &&
        !waitingForReplacement &&
        ram[selectedRamSlot] &&
        ram[selectedRamSlot].address === currentRequest;

    // Il dato viene consegnato correttamente.
    score += 10;

    gameMessage.textContent =
        "Trasferimento completato! La CPU ha ricevuto il dato corretto.";

    gameMessage.className = "game-message good";

    requestDescription.textContent =
        "Dato ricevuto correttamente dalla CPU.";

    deliverButton.disabled = true;
    loadButton.disabled = true;

    updateScore();
    currentRound++;

    setTimeout(() => {
        nextRound();
    }, 1200);
}


// Aggiorna il punteggio.
function updateScore() {
    scoreNumber.textContent = score;
}


// Annulla le selezioni correnti.
function resetSelection() {
    if (roundCompleted) return;

    selectedRamSlot = null;
    selectedSsdAddress = null;
    waitingForReplacement = false;

    deliverButton.disabled = true;
    loadButton.disabled = true;

    gameMessage.textContent =
        "Selezioni annullate. Controlla nuovamente la RAM.";

    gameMessage.className = "game-message";

    storageMessage.textContent =
        "Seleziona il dato corretto dall'SSD solo se non è presente nella RAM.";

    storageMessage.className = "game-message";

    renderRAM();
    renderSSD();
}


// Fine della partita.
function finishGame() {
    gameScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    progressFill.style.width = "100%";

    document.getElementById("finalScore").textContent =
        `${score} / ${TOTAL_ROUNDS * 10}`;

    let message = "";

    if (score >= 70) {
        message =
            "Eccellente! Hai gestito la RAM in modo efficiente, recuperando i dati dall'SSD e consegnandoli correttamente al processore.";
    } else if (score >= 40) {
        message =
            "Buon lavoro! Hai capito come funziona il trasferimento dei dati tra SSD, RAM e CPU. Continua ad allenarti!";
    } else {
        message =
            "Hai completato la simulazione! Ricorda: la RAM contiene i dati temporaneamente necessari alla CPU, mentre l'SSD conserva i dati a lungo termine.";
    }

    document.getElementById("finalMessage").textContent =
        `${message} Hai completato ${TOTAL_ROUNDS} richieste.`;
}


// Event listeners.
deliverButton.addEventListener("click", deliverData);
loadButton.addEventListener("click", loadData);
resetSelectionButton.addEventListener("click", resetSelection);

document.getElementById("restartButton").addEventListener("click", () => {
    startGame();
});


// Avvio automatico.
startGame();
