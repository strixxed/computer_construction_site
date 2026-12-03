
const tasks = [

    { op: "ADD", a: 15, b: 27 },
    { op: "SUB", a: 48, b: 19 },
    { op: "MUL", a: 6, b: 7 },
    { op: "ADD", a: 125, b: 75 },
    { op: "SUB", a: 100, b: 37 },
    { op: "MUL", a: 12, b: 9 }

];



const opcodes = {

    ADD: "0001",
    SUB: "0010",
    MUL: "0011"

};


let level = 0;

let mode = "simple";

let decoded = false;

let selectedOperation = null;



const levelNumber = document.getElementById("levelNumber");

const instructionText = document.getElementById("instructionText");

const binaryText = document.getElementById("binaryText");

const registerA = document.getElementById("registerA");

const registerB = document.getElementById("registerB");

const feedback = document.getElementById("feedback");

const decodeArea = document.getElementById("decodeArea");

const executeArea = document.getElementById("executeArea");

const resultInput = document.getElementById("resultInput");

const nextButton = document.getElementById("nextButton");

const progressHint = document.getElementById("progressHint");

const phaseLabel = document.getElementById("phaseLabel");

const taskDescription = document.getElementById("taskDescription");



function calculate(op, a, b) {

    if (op === "ADD") {
        return a + b;
    }

    if (op === "SUB") {
        return a - b;
    }

    if (op === "MUL") {
        return a * b;
    }

    return 0;
}



function toBinary(number) {

    return (number >>> 0).toString(2).padStart(8, "0");

}



function setStage(activeStage) {

    ["fetch", "decode", "execute"].forEach((name, index) => {

        const element = document.getElementById(name + "Stage");

        element.classList.toggle("active", name === activeStage);

        element.classList.toggle(
            "done",

            (activeStage === "decode" && index === 0) ||

            (activeStage === "execute" && index < 2)

        );

    });

}



function currentTask() {

    return tasks[level];

}



function loadLevel() {

    const task = currentTask();

    decoded = false;

    selectedOperation = null;


    levelNumber.textContent =

        String(level + 1).padStart(2, "0") +

        " / " +

        String(tasks.length).padStart(2, "0");


    registerA.textContent =

        mode === "hard" ? toBinary(task.a) : task.a;


    registerB.textContent =

        mode === "hard" ? toBinary(task.b) : task.b;


    instructionText.textContent = task.op + " A, B";

    binaryText.textContent =

        "OPCODE: " + opcodes[task.op] +

        "   A: " + toBinary(task.a) +

        "   B: " + toBinary(task.b);


    instructionText.classList.toggle("hidden", mode === "hard");

    binaryText.classList.toggle("hidden", mode !== "hard");


    decodeArea.classList.remove("hidden");

    executeArea.classList.add("hidden");

    nextButton.classList.add("hidden");


    feedback.textContent = "";

    feedback.className = "feedback";

    resultInput.value = "";


    phaseLabel.textContent = "RECUPERA - l'istruzione ricevuta";


    taskDescription.textContent =

        mode === "hard"

            ? "Decifrare il codice operativo binario e i dati contenuti nei registri."

            : "Osserva l'istruzione e i valori nei registri. Ora decifra il comando.";


    progressHint.textContent =

        "Innanzitutto, decodifica l'istruzione nella fase DECODE.";


    document.getElementById("decodeQuestion").textContent =

        "DECODE: Quale operazione deve essere eseguita?";


    setStage("fetch");


    createChoices();

}



function createChoices() {

    const labels = [

        { op: "ADD", text: "Aggiungi A e B" },

        { op: "SUB", text: "Sottrai B da A" },

        { op: "MUL", text: "Moltiplica A per B" }

    ];


    const choices = document.getElementById("choices");


    choices.innerHTML = "";


    labels.forEach(item => {

        const button = document.createElement("button");

        button.type = "button";

        button.className = "choice";

        button.dataset.op = item.op;



        button.textContent =

            mode === "hard"

                ? opcodes[item.op] + " — " + item.text

                : item.op + " — " + item.text;


        button.addEventListener("click", () => {

            chooseOperation(item.op, button);

        });


        choices.appendChild(button);

    });

}

function chooseOperation(operation, button) {

    if (decoded) return;


    const task = currentTask();


    document.querySelectorAll(".choice").forEach(choice => {

        choice.classList.remove("selected", "correct", "wrong");

    });


    button.classList.add("selected");


    selectedOperation = operation;


    if (operation !== task.op) {

        feedback.textContent =

            "Non proprio. Guarda il codice operativo e riprova.";

        feedback.className = "feedback bad";

        button.classList.add("wrong");

        return;

    }


    decoded = true;


    button.classList.remove("selected");

    button.classList.add("correct");


    feedback.textContent =

        "Corretto! Le istruzioni sono state decodificate. Passiamo all'ESECUZIONE.";

    feedback.className = "feedback good";


    phaseLabel.textContent =

        "DECODE ccomplete - istruzione decifrata";


    decodeArea.classList.add("hidden");


    executeArea.classList.remove("hidden");


    progressHint.textContent =

        "Ora esegui l'operazione e inserisci il risultato.";


    setStage("execute");


    resultInput.focus();

}


function executeInstruction() {

    if (!decoded) return;


    const task = currentTask();


    const userResult = Number(resultInput.value);


    const correctResult = calculate(task.op, task.a, task.b);


    if (

        resultInput.value.trim() === "" ||

        !Number.isFinite(userResult)

    ) {

        feedback.textContent = "Innanzitutto inserisci il risultato numerico.";

        feedback.className = "feedback bad";

        return;

    }


    if (userResult !== correctResult) {

        feedback.textContent =

            "Il risultato non è corretto. Verifica i calcoli e riprova.";

        feedback.className = "feedback bad";

        return;

    }

    feedback.textContent =

        "Eccellente! Il risultato è corretto:" +

        correctResult +

        ". Livello completato!";

    feedback.className = "feedback good";


    phaseLabel.textContent =

        "EXECUTE completato - operazione completata";


    progressHint.textContent =

        "Hai completato con successo tutte e tre le fasi del ciclo di istruzione.";


    nextButton.classList.remove("hidden");


    if (level === tasks.length - 1) {

        nextButton.textContent = "Ricomincia ↻";

    } else {

        nextButton.textContent = "Livello successivo →";

    }

}



function setMode(newMode) {

    mode = newMode;


    document.getElementById("simpleMode")

        .classList.toggle("active", mode === "simple");


    document.getElementById("hardMode")

        .classList.toggle("active", mode === "hard");


    loadLevel();

}


function nextLevel() {

    if (level === tasks.length - 1) {

        level = 0;

    } else {

        level++;

    }

    loadLevel();

}

document.getElementById("simpleMode").addEventListener(

    "click",

    () => setMode("simple")

);

document.getElementById("hardMode").addEventListener(

    "click",

    () => setMode("hard")

);


document.getElementById("executeButton").addEventListener(

    "click",

    executeInstruction

);


nextButton.addEventListener(

    "click",

    nextLevel

);


resultInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {

        executeInstruction();

    }

});

loadLevel();
