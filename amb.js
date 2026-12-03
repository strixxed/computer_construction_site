const impactForm = document.getElementById("impactForm");
const hoursInput = document.getElementById("hoursPerDay");
const hoursValue = document.getElementById("hoursValue");

hoursInput.addEventListener("input", () => {
    hoursValue.textContent = `${hoursInput.value} ore`;
});

impactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    calculateImpact();
});

function calculateImpact() {
    const deviceType = document.getElementById("deviceType").value;
    const hoursPerDay = Number(hoursInput.value);
    const usageType = document.getElementById("usageType").value;
    const upgradeInterval = Number(document.getElementById("upgradeInterval").value);
    const recycling = document.getElementById("recycling").value;
    const transport = document.getElementById("transport").value;

    const distance = Math.max(
        0,
        Number(document.getElementById("distance").value) || 0
    );

    const travelDays = Math.min(
        7,
        Math.max(0, Number(document.getElementById("travelDays").value) || 0)
    );

    const devicePower = deviceType === "desktop" ? 0.18 : 0.06;

    const usageMultiplier = {
        basic: 0.8,
        mixed: 1,
        heavy: 1.25
    }[usageType];

    const annualKwh = devicePower * usageMultiplier * hoursPerDay * 365;
    const energyImpact = annualKwh * 0.25;

    const componentValues = {
        gpu: 120,
        cpu: 55,
        memory: 25,
        full: 350
    };

    const selectedComponents = [
        ...document.querySelectorAll('input[name="components"]:checked')
    ].map(input => input.value);

    let hardwareImpact = selectedComponents.reduce((sum, component) =>
        sum + (componentValues[component] || 0), 0
    ) / upgradeInterval;

    if (recycling === "reuse") {
        hardwareImpact *= 0.85;
    } else if (recycling === "proper") {
        hardwareImpact *= 0.95;
    } else if (recycling === "unknown") {
        hardwareImpact *= 1.05;
    }

    const annualTravelKm = distance * travelDays * 52;

    const transportFactors = {
        car: 0.17,
        public: 0.05,
        motorbike: 0.11,
        bike: 0,
        mixed: 0.09
    };

    const transportImpact = annualTravelKm * transportFactors[transport];
    const total = energyImpact + hardwareImpact + transportImpact;

    renderResults({
        total,
        energyImpact,
        hardwareImpact,
        transportImpact,
        annualKwh,
        annualTravelKm,
        transport,
        hoursPerDay,
        upgradeInterval,
        selectedComponents,
        recycling
    });
}

function renderResults(data) {
    const {
        total,
        energyImpact,
        hardwareImpact,
        transportImpact,
        annualKwh,
        annualTravelKm,
        transport,
        hoursPerDay,
        upgradeInterval,
        selectedComponents,
        recycling
    } = data;

    document.getElementById("totalImpact").textContent =
        Math.round(total).toLocaleString("it-IT");

    document.getElementById("energyValue").textContent =
        `${energyImpact.toFixed(1)} kg`;

    document.getElementById("hardwareValue").textContent =
        `${hardwareImpact.toFixed(1)} kg`;

    document.getElementById("transportValue").textContent =
        `${transportImpact.toFixed(1)} kg`;

    const maxValue = Math.max(
        energyImpact,
        hardwareImpact,
        transportImpact,
        1
    );

    setBar("energyBar", energyImpact, maxValue);
    setBar("hardwareBar", hardwareImpact, maxValue);
    setBar("transportBar", transportImpact, maxValue);

    document.getElementById("resultMessage").textContent =
        `La stima considera circa ${Math.round(annualKwh).toLocaleString("it-IT")} kWh di elettricità e ${Math.round(annualTravelKm).toLocaleString("it-IT")} km di spostamenti all'anno.`;

    const tip = chooseTip({
        energyImpact,
        hardwareImpact,
        transportImpact,
        transport,
        hoursPerDay,
        upgradeInterval,
        selectedComponents,
        recycling
    });

    document.getElementById("tipTitle").textContent = tip.title;
    document.getElementById("tipText").textContent = tip.text;
}

function setBar(id, value, maxValue) {
    const percentage = value === 0
        ? 0
        : Math.max(2, value / maxValue * 100);

    document.getElementById(id).style.width = `${percentage}%`;
}

function chooseTip(data) {
    const {
        energyImpact,
        hardwareImpact,
        transportImpact,
        transport,
        hoursPerDay,
        upgradeInterval,
        selectedComponents,
        recycling
    } = data;

    const largest = Math.max(
        energyImpact,
        hardwareImpact,
        transportImpact
    );

    if (largest === transportImpact && transportImpact > 0 && transport !== "bike") {
        return {
            title: "Valuta gli spostamenti",
            text: "Quando è possibile, scegliere autobus, treno, bicicletta o condividere l'auto può ridurre l'impatto degli spostamenti."
        };
    }

    if (largest === hardwareImpact && hardwareImpact > 0) {
        return {
            title: "Allunga la vita dell'hardware",
            text: "Prima di sostituire un componente, valuta se è davvero necessario. Riparare, aggiornare solo ciò che serve e riutilizzare i vecchi componenti aiuta a ridurre la domanda di nuovi prodotti."
        };
    }

    if (hoursPerDay >= 8) {
        return {
            title: "Gestisci il consumo energetico",
            text: "Spegni il PC quando non lo utilizzi, attiva la modalità di risparmio energetico e riduci le attività ad alto consumo quando non sono necessarie."
        };
    }

    if (upgradeInterval <= 2 && selectedComponents.length > 0) {
        return {
            title: "Aggiorna meno frequentemente",
            text: "Sostituire componenti solo quando serve e scegliere prodotti durevoli può ridurre l'impatto legato alla produzione dell'hardware."
        };
    }

    if (recycling === "storage" || recycling === "unknown") {
        return {
            title: "Dai una seconda vita ai dispositivi",
            text: "Se funzionano ancora, prova a riutilizzarli o donarli. Quando sono inutilizzabili, portali in un centro di raccolta RAEE."
        };
    }

    return {
        title: "Continua così",
        text: "Piccole scelte contano: usa il computer in modo efficiente, mantieni i componenti più a lungo e conferisci correttamente i dispositivi elettronici."
    };
}

calculateImpact();
