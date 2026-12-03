// ======================================================
// CPU LAB — ЛОГИКА ИГРЫ
// ======================================================


// ---------- ДАННЫЕ УРОВНЕЙ ----------

// Каждый объект — отдельное задание.
// op — тип операции.
// a и b — значения двух регистров.

const tasks = [

    { op: "ADD", a: 15, b: 27 },
    { op: "SUB", a: 48, b: 19 },
    { op: "MUL", a: 6, b: 7 },
    { op: "ADD", a: 125, b: 75 },
    { op: "SUB", a: 100, b: 37 },
    { op: "MUL", a: 12, b: 9 }

];


// ---------- ДВОИЧНЫЕ КОДЫ ОПЕРАЦИЙ ----------

// Это условные учебные коды для нашей игры.
// Они не являются реальными машинными кодами процессоров.

const opcodes = {

    ADD: "0001",
    SUB: "0010",
    MUL: "0011"

};


// ---------- СОСТОЯНИЕ ИГРЫ ----------

// Текущий уровень. Нумерация начинается с нуля.
let level = 0;

// Текущий режим: simple или hard.
let mode = "simple";

// Показывает, правильно ли пройден этап DECODE.
let decoded = false;

// Сохраняет выбранную пользователем операцию.
let selectedOperation = null;


// ---------- ЭЛЕМЕНТЫ СТРАНИЦЫ ----------

// Получаем HTML-элементы, которыми будем управлять.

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


// ---------- ВЫЧИСЛЕНИЕ РЕЗУЛЬТАТА ----------

// Функция получает операцию и два числа.
// В зависимости от операции выполняет нужное вычисление.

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


// ---------- ПЕРЕВОД В ДВОИЧНУЮ СИСТЕМУ ----------

// toString(2) переводит число в двоичную систему.
// padStart(8, "0") добавляет нули слева, чтобы получилось 8 бит.

function toBinary(number) {

    return (number >>> 0).toString(2).padStart(8, "0");

}


// ---------- ИЗМЕНЕНИЕ ЭТАПОВ ЦИКЛА ----------

// Подсвечиваем текущий этап.
// Остальные этапы становятся менее заметными.

function setStage(activeStage) {

    ["fetch", "decode", "execute"].forEach((name, index) => {

        const element = document.getElementById(name + "Stage");

        // Подсвечиваем активный этап.
        element.classList.toggle("active", name === activeStage);

        // Отмечаем уже пройденные этапы.
        element.classList.toggle(
            "done",

            (activeStage === "decode" && index === 0) ||

            (activeStage === "execute" && index < 2)

        );

    });

}


// ---------- ПОЛУЧЕНИЕ ТЕКУЩЕГО ЗАДАНИЯ ----------

// Возвращает объект с данными текущего уровня.

function currentTask() {

    return tasks[level];

}


// ======================================================
// FETCH — ПОЛУЧЕНИЕ ИНСТРУКЦИИ
// ======================================================

function loadLevel() {

    // Получаем задание текущего уровня.
    const task = currentTask();

    // Сбрасываем состояние игры.
    decoded = false;

    selectedOperation = null;


    // Обновляем номер уровня.
    levelNumber.textContent =

        String(level + 1).padStart(2, "0") +

        " / " +

        String(tasks.length).padStart(2, "0");


    // Показываем значения регистров.
    // В сложном режиме значения отображаются в двоичном формате.

    registerA.textContent =

        mode === "hard" ? toBinary(task.a) : task.a;


    registerB.textContent =

        mode === "hard" ? toBinary(task.b) : task.b;


    // Формируем обычную инструкцию.
    instructionText.textContent = task.op + " A, B";


    // Формируем двоичное представление инструкции.
    binaryText.textContent =

        "OPCODE: " + opcodes[task.op] +

        "   A: " + toBinary(task.a) +

        "   B: " + toBinary(task.b);


    // Показываем только нужный формат инструкции.
    instructionText.classList.toggle("hidden", mode === "hard");

    binaryText.classList.toggle("hidden", mode !== "hard");


    // Возвращаем интерфейс к началу уровня.
    decodeArea.classList.remove("hidden");

    executeArea.classList.add("hidden");

    nextButton.classList.add("hidden");


    // Очищаем старые сообщения и поле ввода.
    feedback.textContent = "";

    feedback.className = "feedback";

    resultInput.value = "";


    // Обновляем текст этапа.
    phaseLabel.textContent = "RECUPERA - l'istruzione ricevuta";


    // Показываем подходящую подсказку.
    taskDescription.textContent =

        mode === "hard"

            ? "Decifrare il codice operativo binario e i dati contenuti nei registri."

            : "Osserva l'istruzione e i valori nei registri. Ora decifra il comando.";


    progressHint.textContent =

        "Innanzitutto, decodifica l'istruzione nella fase DECODE.";


    document.getElementById("decodeQuestion").textContent =

        "DECODE: Quale operazione deve essere eseguita?";


    // Активируем FETCH.
    setStage("fetch");


    // Создаём варианты ответов.
    createChoices();

}


// ======================================================
// СОЗДАНИЕ ВАРИАНТОВ ОТВЕТА
// ======================================================

function createChoices() {

    // Варианты операций, которые пользователь может выбрать.
    const labels = [

        { op: "ADD", text: "Aggiungi A e B" },

        { op: "SUB", text: "Sottrai B da A" },

        { op: "MUL", text: "Moltiplica A per B" }

    ];


    // Находим контейнер с вариантами.
    const choices = document.getElementById("choices");


    // Удаляем варианты предыдущего уровня.
    choices.innerHTML = "";


    // Создаём кнопку для каждой операции.
    labels.forEach(item => {

        const button = document.createElement("button");

        button.type = "button";

        button.className = "choice";

        button.dataset.op = item.op;


        // В простом режиме показываем ADD, SUB или MUL.
        // В сложном режиме показываем двоичный код.

        button.textContent =

            mode === "hard"

                ? opcodes[item.op] + " — " + item.text

                : item.op + " — " + item.text;


        // При нажатии запускаем проверку выбранной операции.
        button.addEventListener("click", () => {

            chooseOperation(item.op, button);

        });


        // Добавляем кнопку на страницу.
        choices.appendChild(button);

    });

}


// ======================================================
// DECODE — РАСШИФРОВКА ИНСТРУКЦИИ
// ======================================================

function chooseOperation(operation, button) {

    // Если инструкция уже расшифрована, ничего не делаем.
    if (decoded) return;


    const task = currentTask();


    // Убираем старую подсветку со всех вариантов.
    document.querySelectorAll(".choice").forEach(choice => {

        choice.classList.remove("selected", "correct", "wrong");

    });


    // Подсвечиваем выбранную кнопку.
    button.classList.add("selected");


    // Запоминаем выбор пользователя.
    selectedOperation = operation;


    // Проверяем правильность выбора.
    if (operation !== task.op) {

        feedback.textContent =

            "Non proprio. Guarda il codice operativo e riprova.";

        feedback.className = "feedback bad";

        button.classList.add("wrong");

        return;

    }


    // Если ответ правильный, завершаем DECODE.
    decoded = true;


    button.classList.remove("selected");

    button.classList.add("correct");


    feedback.textContent =

        "Corretto! Le istruzioni sono state decodificate. Passiamo all'ESECUZIONE.";

    feedback.className = "feedback good";


    phaseLabel.textContent =

        "DECODE ccomplete - istruzione decifrata";


    // Скрываем варианты ответа.
    decodeArea.classList.add("hidden");


    // Показываем поле для ввода результата.
    executeArea.classList.remove("hidden");


    progressHint.textContent =

        "Ora esegui l'operazione e inserisci il risultato.";


    // Переходим к этапу EXECUTE.
    setStage("execute");


    // Ставим курсор в поле ввода.
    resultInput.focus();

}


// ======================================================
// EXECUTE — ВЫПОЛНЕНИЕ ОПЕРАЦИИ
// ======================================================

function executeInstruction() {

    // Нельзя выполнять операцию до прохождения DECODE.
    if (!decoded) return;


    const task = currentTask();


    // Получаем число, введённое пользователем.
    const userResult = Number(resultInput.value);


    // Вычисляем правильный ответ.
    const correctResult = calculate(task.op, task.a, task.b);


    // Проверяем, что поле не пустое и содержит число.
    if (

        resultInput.value.trim() === "" ||

        !Number.isFinite(userResult)

    ) {

        feedback.textContent = "Innanzitutto inserisci il risultato numerico.";

        feedback.className = "feedback bad";

        return;

    }


    // Сравниваем ответ пользователя с правильным результатом.
    if (userResult !== correctResult) {

        feedback.textContent =

            "Il risultato non è corretto. Verifica i calcoli e riprova.";

        feedback.className = "feedback bad";

        return;

    }


    // Если результат правильный, уровень пройден.
    feedback.textContent =

        "Eccellente! Il risultato è corretto:" +

        correctResult +

        ". Livello completato!";

    feedback.className = "feedback good";


    phaseLabel.textContent =

        "EXECUTE completato - operazione completata";


    progressHint.textContent =

        "Hai completato con successo tutte e tre le fasi del ciclo di istruzione.";


    // Показываем кнопку перехода дальше.
    nextButton.classList.remove("hidden");


    // На последнем уровне предлагаем начать игру заново.
    if (level === tasks.length - 1) {

        nextButton.textContent = "Ricomincia ↻";

    } else {

        nextButton.textContent = "Livello successivo →";

    }

}


// ======================================================
// ПЕРЕКЛЮЧЕНИЕ РЕЖИМОВ
// ======================================================

function setMode(newMode) {

    // Сохраняем выбранный режим.
    mode = newMode;


    // Подсвечиваем активную кнопку.
    document.getElementById("simpleMode")

        .classList.toggle("active", mode === "simple");


    document.getElementById("hardMode")

        .classList.toggle("active", mode === "hard");


    // Перезагружаем текущий уровень в новом режиме.
    loadLevel();

}


// ======================================================
// ПЕРЕХОД К СЛЕДУЮЩЕМУ УРОВНЮ
// ======================================================

function nextLevel() {

    // Если это последний уровень, начинаем игру сначала.
    if (level === tasks.length - 1) {

        level = 0;

    } else {

        // Иначе увеличиваем номер уровня.
        level++;

    }


    // Загружаем новое задание.
    loadLevel();

}


// ======================================================
// СОБЫТИЯ КНОПОК
// ======================================================

// Переключение на простой режим.
document.getElementById("simpleMode").addEventListener(

    "click",

    () => setMode("simple")

);


// Переключение на двоичный режим.
document.getElementById("hardMode").addEventListener(

    "click",

    () => setMode("hard")

);


// Проверка результата по нажатию кнопки.
document.getElementById("executeButton").addEventListener(

    "click",

    executeInstruction

);


// Переход на следующий уровень.
nextButton.addEventListener(

    "click",

    nextLevel

);


// Можно нажать Enter вместо кнопки «Выполнить».
resultInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {

        executeInstruction();

    }

});


// ======================================================
// ЗАПУСК ИГРЫ
// ======================================================

// При открытии страницы загружаем первый уровень.
loadLevel();