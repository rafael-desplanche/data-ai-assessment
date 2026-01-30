
const MOCK_SCENARIOS = {
    "STARTER": {
        label: "Descriptive (Débutant)",
        scores: {
            "PURPOSE, VISION & STRATEGY": 1.5,
            "DATA ARCHITECTURE & CLOUD": 1.2,
            "DATA ENGINEERING & INDUSTRIALIZATION": 1.0,
            "GOVERNANCE, QUALITY & SECURITY": 1.2,
            "ADVANCED ANALYTICS & BI": 1.8,
            "MACHINE LEARNING & MLOPS": 1.0,
            "GENERATIVE AI (GenAI)": 1.0,
            "CULTURE, SKILLS & ORGANIZATION": 1.5
        }
    },
    "SCALEUP": {
        label: "Tech Scale-Up (Innovant)",
        scores: {
            "PURPOSE, VISION & STRATEGY": 3.5,
            "DATA ARCHITECTURE & CLOUD": 4.5,
            "DATA ENGINEERING & INDUSTRIALIZATION": 4.2,
            "GOVERNANCE, QUALITY & SECURITY": 2.0,
            "ADVANCED ANALYTICS & BI": 4.0,
            "MACHINE LEARNING & MLOPS": 3.8,
            "GENERATIVE AI (GenAI)": 4.2,
            "CULTURE, SKILLS & ORGANIZATION": 3.5
        }
    },
    "LEADER": {
        label: "Enterprise Leader (Mature)",
        scores: {
            "PURPOSE, VISION & STRATEGY": 4.5,
            "DATA ARCHITECTURE & CLOUD": 4.2,
            "DATA ENGINEERING & INDUSTRIALIZATION": 4.0,
            "GOVERNANCE, QUALITY & SECURITY": 4.5,
            "ADVANCED ANALYTICS & BI": 4.2,
            "MACHINE LEARNING & MLOPS": 3.5,
            "GENERATIVE AI (GenAI)": 3.2,
            "CULTURE, SKILLS & ORGANIZATION": 4.0
        }
    }
};

/**
 * Applies a scenario to the form inputs.
 * @param {string} scenarioKey - 'STARTER', 'SCALEUP', or 'LEADER'
 */
function loadMockData(scenarioKey) {
    const scenario = MOCK_SCENARIOS[scenarioKey];
    if (!scenario) return;

    // Reset all first
    document.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.score-input').forEach(i => i.value = "");

    // Populate
    QUESTIONS.forEach(q => {
        // Get target score for this dimension
        let targetScore = scenario.scores[q.dimension];

        // Add some noise (+/- 0.5) to make it look natural, bounded 1-5
        // Or keep it simple/fixed for demo clarity. Let's do rounded to int for simplest UI visualization (buttons are integers)
        // Actually, let's pick round integers close to the target score to simulate a real user click.

        let val = Math.round(targetScore);
        // Randomize slightly: 20% chance to be +1 or -1
        const rand = Math.random();
        if (rand > 0.8 && val < 5) val++;
        if (rand < 0.2 && val > 1) val--;

        // Find input and button
        const input = document.querySelector(`.score-input[data-qid="${q.id}"]`);
        if (input) {
            input.value = val;

            // Activate button
            const container = input.parentElement.parentElement.querySelector('.toggles-container');
            if (container) {
                const btn = container.querySelector(`.toggle-btn[data-val="${val}"]`);
                if (btn) btn.classList.add('active');
            }
        }
    });

    console.log(`Loaded scenario: ${scenario.label}`);

    // Switch to dashboard
    alert(`Scénario "${scenario.label}" chargé ! Vérifiez le Dashboard.`);
    recalcAll();
    // Optional: Switch tab automatically
    document.querySelector('[data-tab="tab-dashboard"]').click();
}
