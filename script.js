// High-concept scientific data array
const oceans = [
    { 
        name: "Pacific Ocean", 
        info: "Oldest Ocean (~750M years ago). Remnant of Panthalassa super-ocean. Houses the Mariana Trench and the volcanic Ring of Fire, supporting deep-sea hydrothermal extremophiles." 
    },
    { 
        name: "Indian Ocean", 
        info: "Formed ~140M years ago during the Gondwana split. The warmest global ocean ecosystem, driving critical monsoon systems and highly sensitive tropical coral reef networks." 
    },
    { 
        name: "Arctic Ocean", 
        info: "Youngest Ocean (~65M years ago). The smallest and shallowest basin, dominated by freezing cryospheric sea-ice packs and specialized cold-loving polar ecosystems." 
    }
];

let currentIdx = 0;

// Re-synchronized flashcard looping engine
function nextOcean() {
    currentIdx = (currentIdx + 1) % oceans.length;
    document.getElementById("ocean-name").innerText = oceans[currentIdx].name;
    document.getElementById("ocean-info").innerText = oceans[currentIdx].info;
}

// Re-synchronized multi-question scoring engine
function checkAnswer(isCorrect, feedbackId) {
    const feedback = document.getElementById(feedbackId);
    if (feedback) {
        if(isCorrect) {
            feedback.innerText = "Correct! 🐳 🎉";
            feedback.style.color = "#4edf87";
        } else {
            feedback.innerText = "Try Again! 🌊";
            feedback.style.color = "#ff4d4d";
        }
    }
}