import { ClientProfile, TraitScore, CareerMatch } from "@/types/intelligenceEngine";

/**
 * INTELLIGENCE ENGINE: Scoring & Analysis Logic
 * This mimics the "Backend Logic" described in V4 Architecture.
 */

// --- 1. Scoring Logic ---

export const calculateRiskScore = (traits: TraitScore[]): number => {
    // Example: Risk is driven by high 'Anxiety' or low 'Emotional Stability'
    const anxiety = traits.find(t => t.traitName === 'Anxiety')?.score || 0;
    const stability = traits.find(t => t.traitName === 'Emotional Stability')?.score || 100;

    // Simple heuristic: Risk = (Anxiety * 0.7) + ((100 - Stability) * 0.3)
    let risk = (anxiety * 0.7) + ((100 - stability) * 0.3);
    return Math.min(100, Math.round(risk));
};

// --- 2. Predictive Career Engine ---

// Mock Knowledge Base for Career Mapping
const CAREER_WEIGHTS: Record<string, Record<string, number>> = {
    'Engineering': { 'Analytical': 0.4, 'ProblemSolving': 0.3, 'Resilience': 0.2, 'Creativity': 0.1 },
    'Design': { 'Creativity': 0.5, 'VisualSpatial': 0.3, 'Empathy': 0.1, 'Openness': 0.1 },
    'Psychology': { 'Empathy': 0.4, 'Listening': 0.3, 'Analytical': 0.2, 'Patience': 0.1 },
    'Business': { 'Leadership': 0.3, 'Extroversion': 0.3, 'Strategic': 0.2, 'Resilience': 0.2 }
};

export const predictCareers = (traits: TraitScore[]): CareerMatch[] => {
    const matches: CareerMatch[] = [];

    for (const [career, weights] of Object.entries(CAREER_WEIGHTS)) {
        let totalScore = 0;
        let weightedSum = 0;
        let maxPossible = 0;

        for (const [traitName, weight] of Object.entries(weights)) {
            const trait = traits.find(t => t.traitName === traitName);
            const score = trait ? trait.score : 50; // default to avg if missing

            weightedSum += score * weight;
            maxPossible += 100 * weight;
        }

        const fitPercent = Math.round((weightedSum / maxPossible) * 100);

        if (fitPercent > 60) {
            matches.push({
                careerName: career,
                fitScore: fitPercent,
                requiredTraits: Object.keys(weights),
                growthProjection: fitPercent > 80 ? 'rapid' : 'stable'
            });
        }
    }

    return matches.sort((a, b) => b.fitScore - a.fitScore);
};

// --- 3. Counselor Decision Engine ---

export const generateCounselorStrategy = (client: ClientProfile) => {
    const strategies = {
        focusAreas: [] as string[],
        risks: [] as string[],
        sessionTone: 'Supportive' // Supportive | Directive | Analytical
    };

    if (client.riskScore > 70) {
        strategies.risks.push("High Emotional Vulnerability - Prioritize stabilization over career planning.");
        strategies.sessionTone = 'Supportive';
    } else if (client.careerAlignmentScore < 40) {
        strategies.focusAreas.push("Exploration of new domains - Current path mismatches aptitude.");
        strategies.sessionTone = 'Directive';
    } else {
        strategies.sessionTone = 'Analytical';
    }

    // Check specific trait flags
    const anxietyScore = client.assessmentHistory
        .flatMap(h => h.traitScores)
        .find(t => t.traitName === 'Anxiety')?.score || 0;

    if (anxietyScore > 75) {
        strategies.focusAreas.push("Stress Management Techniques");
    }

    return strategies;
};
