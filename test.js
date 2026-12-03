const questions = [

    {
        category: "Hardware",
        question: "Qual è la funzione principale della CPU?",
        options: [
            "Eseguire le istruzioni e coordinare le operazioni del computer",
            "Memorizzare permanentemente tutti i file",
            "Visualizzare le immagini sul monitor",
            "Fornire energia a tutti i componenti"
        ],
        correct: 0,
        explanation: "La CPU esegue le istruzioni dei programmi e coordina molte operazioni del sistema."
    },

    {
        category: "Hardware",
        question: "Che cosa significa la sigla CPU?",
        options: [
            "Computer Personal Unit",
            "Central Processing Unit",
            "Central Program Utility",
            "Control Power Unit"
        ],
        correct: 1,
        explanation: "CPU significa Central Processing Unit, cioè unità centrale di elaborazione."
    },

    {
        category: "Memoria",
        question: "Qual è il compito principale della RAM?",
        options: [
            "Conservare i dati anche quando il computer è spento",
            "Raffreddare il processore",
            "Mantenere temporaneamente dati e programmi in uso",
            "Collegare il computer a Internet"
        ],
        correct: 2,
        explanation: "La RAM conserva temporaneamente i dati necessari ai programmi in esecuzione."
    },

    {
        category: "Memoria",
        question: "Che cosa succede normalmente ai dati presenti nella RAM quando il computer si spegne?",
        options: [
            "Vengono trasferiti automaticamente alla CPU",
            "Vengono cancellati",
            "Restano salvati per sempre",
            "Diventano file del sistema operativo"
        ],
        correct: 1,
        explanation: "La RAM è una memoria volatile: perde il proprio contenuto quando manca l'alimentazione."
    },

    {
        category: "Memoria",
        question: "Quale componente viene usato per conservare file e programmi anche a computer spento?",
        options: [
            "RAM",
            "Cache della CPU",
            "SSD o HDD",
            "Registro del processore"
        ],
        correct: 2,
        explanation: "SSD e HDD sono unità di archiviazione non volatile."
    },

    {
        category: "Componenti",
        question: "Qual è il ruolo principale della GPU?",
        options: [
            "Elaborare grafica e calcoli paralleli",
            "Gestire esclusivamente i file",
            "Alimentare la scheda madre",
            "Memorizzare le istruzioni del BIOS"
        ],
        correct: 0,
        explanation: "La GPU è specializzata nell'elaborazione grafica e in molte operazioni parallele."
    },

    {
        category: "Componenti",
        question: "A che cosa serve la scheda madre?",
        options: [
            "A raffreddare tutti i componenti",
            "A collegare e permettere la comunicazione tra i componenti",
            "A sostituire la memoria RAM",
            "A trasformare i dati in immagini"
        ],
        correct: 1,
        explanation: "La scheda madre collega i componenti e permette loro di comunicare."
    },

    {
        category: "Componenti",
        question: "Qual è la funzione dell'alimentatore (PSU)?",
        options: [
            "Convertire e distribuire l'energia elettrica ai componenti",
            "Calcolare le operazioni matematiche",
            "Salvare i dati degli utenti",
            "Gestire la connessione Wi-Fi"
        ],
        correct: 0,
        explanation: "L'alimentatore fornisce ai componenti l'energia elettrica necessaria."
    },

    {
        category: "CPU",
        question: "Quali sono le tre fasi del ciclo di istruzione della CPU?",
        options: [
            "Start, Save, Close",
            "Input, Output, Storage",
            "Fetch, Decode, Execute",
            "Read, Write, Delete"
        ],
        correct: 2,
        explanation: "Il ciclo di istruzione viene comunemente descritto con Fetch, Decode ed Execute."
    },

    {
        category: "CPU",
        question: "Che cosa avviene durante la fase FETCH?",
        options: [
            "La CPU recupera l'istruzione da eseguire",
            "La CPU mostra il risultato sul monitor",
            "La CPU elimina l'istruzione",
            "La CPU spegne la memoria"
        ],
        correct: 0,
        explanation: "Durante Fetch, la CPU recupera dalla memoria l'istruzione successiva."
    },

    {
        category: "CPU",
        question: "Che cosa avviene durante la fase DECODE?",
        options: [
            "L'istruzione viene interpretata per capire quale operazione eseguire",
            "Il computer viene riavviato",
            "I dati vengono salvati sull'SSD",
            "La CPU esegue già il risultato finale"
        ],
        correct: 0,
        explanation: "Durante Decode, la CPU interpreta l'istruzione e identifica l'operazione richiesta."
    },

    {
        category: "CPU",
        question: "Che cosa avviene durante la fase EXECUTE?",
        options: [
            "Si recupera una nuova istruzione",
            "Viene eseguita l'operazione richiesta dall'istruzione",
            "Si installa il sistema operativo",
            "Si cancella il contenuto della RAM"
        ],
        correct: 1,
        explanation: "Durante Execute, la CPU esegue concretamente l'operazione decodificata."
    },

    {
        category: "Registri",
        question: "Che cosa sono i registri della CPU?",
        options: [
            "Piccole memorie molto veloci all'interno del processore",
            "Dischi esterni collegati via USB",
            "Programmi del sistema operativo",
            "Ventole montate sul processore"
        ],
        correct: 0,
        explanation: "I registri sono piccole memorie interne alla CPU, usate per conservare dati e informazioni durante l'elaborazione."
    },

    {
        category: "ISA",
        question: "Che cosa descrive l'ISA (Instruction Set Architecture)?",
        options: [
            "Il design esterno del computer",
            "L'insieme delle istruzioni che un processore può comprendere",
            "La velocità della connessione Internet",
            "La quantità di memoria presente nel PC"
        ],
        correct: 1,
        explanation: "L'ISA definisce il linguaggio di istruzioni che il processore è in grado di comprendere."
    },

    {
        category: "ISA",
        question: "Qual è una caratteristica tipica dell'architettura CISC?",
        options: [
            "Utilizza istruzioni più complesse e di lunghezza variabile",
            "Non utilizza istruzioni",
            "Utilizza soltanto istruzioni grafiche",
            "È una memoria di archiviazione"
        ],
        correct: 0,
        explanation: "CISC è caratterizzata da un insieme di istruzioni più complesso, spesso di lunghezza variabile."
    },

    {
        category: "ISA",
        question: "Qual è una caratteristica tipica dell'architettura RISC?",
        options: [
            "Istruzioni generalmente più semplici e regolari",
            "Assenza totale di registri",
            "Istruzioni sempre scritte in italiano",
            "Uso esclusivo di dischi HDD"
        ],
        correct: 0,
        explanation: "RISC utilizza un insieme ridotto di istruzioni generalmente semplici e regolari."
    },

    {
        category: "Istruzioni",
        question: "In un'istruzione macchina, che cosa indica l'OPCODE?",
        options: [
            "Dove si trova il computer",
            "Quale operazione deve essere eseguita",
            "La temperatura della CPU",
            "La capacità della RAM"
        ],
        correct: 1,
        explanation: "L'Opcode specifica l'operazione, per esempio ADD (somma) o SUB (sottrazione)."
    },

    {
        category: "Istruzioni",
        question: "Che cosa indicano gli OPERANDI in un'istruzione?",
        options: [
            "I dati o i riferimenti ai dati su cui operare",
            "Il nome del produttore della CPU",
            "La frequenza del monitor",
            "Il sistema di raffreddamento"
        ],
        correct: 0,
        explanation: "Gli operandi sono i valori o i riferimenti ai valori utilizzati dall'operazione."
    }

];

let currentQuestion = 0;

let score = 0;

let answered = false;


const questionNumber = document.getElementById("questionNumber");
const scoreNumber = document.getElementById("scoreNumber");
const progressFill = document.getElementById("progressFill");

const questionCategory = document.getElementById("questionCategory");
const questionText = document.getElementById("questionText");

const answersContainer = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const hint = document.getElementById("hint");

const nextButton = document.getElementById("nextButton");

const resultScreen = document.getElementById("resultScreen");
const finalScore = document.getElementById("finalScore");
const resultMessage = document.getElementById("resultMessage");

const restartButton = document.getElementById("restartButton");

function showQuestion() {

    answered = false;

    const question = questions[currentQuestion];

    questionNumber.textContent =
        `${String(currentQuestion + 1).padStart(2, "0")} / ${questions.length}`;

    scoreNumber.textContent = score;

    const progress = (currentQuestion / questions.length) * 100;

    progressFill.style.width = `${progress}%`;

    questionCategory.textContent = question.category;
    questionText.textContent = question.question;

    answersContainer.innerHTML = "";

    feedback.textContent = "";
    feedback.className = "feedback";

    nextButton.classList.add("hidden");

    hint.textContent = "Seleziona una risposta per continuare.";

    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "answer-button";

        button.type = "button";

        button.textContent = option;

        button.addEventListener("click", () => checkAnswer(index));

        answersContainer.appendChild(button);

    });

}

function checkAnswer(selectedIndex) {

    if (answered) {
        return;
    }

    answered = true;

    const question = questions[currentQuestion];

    const answerButtons =
        answersContainer.querySelectorAll(".answer-button");

    answerButtons.forEach(button => {
        button.disabled = true;
    });

    answerButtons[question.correct].classList.add("correct");

    if (selectedIndex === question.correct) {

        score++;

        feedback.textContent =
            `Corretto! ${question.explanation}`;

        feedback.classList.add("good");

    } else {

        answerButtons[selectedIndex].classList.add("incorrect");

        feedback.textContent =
            `Non è corretto. ${question.explanation}`;

        feedback.classList.add("bad");

    }

    scoreNumber.textContent = score;

    hint.textContent =
        "Quando sei pronto, passa alla prossima domanda.";

    nextButton.classList.remove("hidden");

    if (currentQuestion === questions.length - 1) {

        nextButton.textContent = "Mostra il risultato →";

    } else {

        nextButton.textContent = "Domanda successiva →";

    }

}

function goToNextQuestion() {

    if (!answered) {
        return;
    }

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        showQuestion();

    } else {

        showResult();

    }

}

function showResult() {

    questionCategory.classList.add("hidden");
    questionText.classList.add("hidden");
    answersContainer.classList.add("hidden");

    feedback.classList.add("hidden");
    nextButton.classList.add("hidden");
    hint.classList.add("hidden");

    progressFill.style.width = "100%";

    finalScore.textContent = `${score} / ${questions.length}`;

    const percentage = (score / questions.length) * 100;

    if (percentage >= 90) {

        resultMessage.textContent =
            "Ottimo lavoro! Hai una conoscenza davvero solida del funzionamento del computer.";

    } else if (percentage >= 70) {

        resultMessage.textContent =
            "Ben fatto! Hai capito la maggior parte degli argomenti. Continua così!";

    } else if (percentage >= 50) {

        resultMessage.textContent =
            "Buon inizio! Ti consigliamo di ripassare alcuni argomenti e provare di nuovo.";

    } else {

        resultMessage.textContent =
            "È il momento di ripassare! Rileggi le sezioni del progetto e ritenta il test.";

    }

    resultScreen.classList.remove("hidden");

}

function restartQuiz() {

    currentQuestion = 0;
    score = 0;
    answered = false;

    questionCategory.classList.remove("hidden");
    questionText.classList.remove("hidden");
    answersContainer.classList.remove("hidden");

    feedback.classList.remove("hidden");
    hint.classList.remove("hidden");

    resultScreen.classList.add("hidden");

    scoreNumber.textContent = "0";

    showQuestion();

}

nextButton.addEventListener("click", goToNextQuestion);

restartButton.addEventListener("click", restartQuiz);

showQuestion();
