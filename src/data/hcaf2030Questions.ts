
export interface HCAFQuestion {
    id: number;
    text: string;
    textHi?: string; // Optional Hindi support
    section: 'personality' | 'interest' | 'friction' | 'aptitude';
    subFactor?: string; // e.g., 'Neuroticism', 'R', 'ParentalPressure'
    reverseScore?: boolean;
    type: 'scale' | 'yesno'; // 1-5 Scale or Yes/No/Maybe (mapped to 0,1,2 or similar)
}

export const hcafQuestions: HCAFQuestion[] = [
    // --- PART 1: Personality (BFAS) ---
    // Factor I: Emotional Stability (Volatility vs. Withdrawal)
    { id: 1, text: "I get angry easily when technology fails or things lag.", section: 'personality', subFactor: 'Neuroticism', type: 'scale' },
    { id: 2, text: "I rarely get irritated by small annoyances.", section: 'personality', subFactor: 'Neuroticism', reverseScore: true, type: 'scale' },
    { id: 3, text: "I feel a sudden sense of panic when I look at exam schedules or deadlines.", section: 'personality', subFactor: 'Neuroticism', type: 'scale' },
    { id: 4, text: "I often feel \"blue\" or down, even when there is no specific reason.", section: 'personality', subFactor: 'Neuroticism', type: 'scale' },
    { id: 5, text: "I am filled with doubts about my ability to get a high-paying job.", section: 'personality', subFactor: 'Neuroticism', type: 'scale' },
    { id: 6, text: "I feel comfortable with myself and my capabilities.", section: 'personality', subFactor: 'Neuroticism', reverseScore: true, type: 'scale' },

    // Factor II: Agreeableness (Compassion vs. Politeness)
    { id: 7, text: "I feel others' emotions; if a friend is sad, I genuinely feel sad too.", section: 'personality', subFactor: 'Agreeableness', type: 'scale' },
    { id: 8, text: "I am not interested in other people's problems.", section: 'personality', subFactor: 'Agreeableness', reverseScore: true, type: 'scale' },
    { id: 9, text: "I enjoy volunteering time for social causes or NGOs.", section: 'personality', subFactor: 'Agreeableness', type: 'scale' },
    { id: 10, text: "I respect authority figures (teachers/parents) and rarely argue with them.", section: 'personality', subFactor: 'Agreeableness', type: 'scale' },
    { id: 11, text: "I hate to seem \"pushy\" or aggressive in a group discussion.", section: 'personality', subFactor: 'Agreeableness', type: 'scale' },
    { id: 12, text: "I believe it is important to follow societal rules and traditions.", section: 'personality', subFactor: 'Agreeableness', type: 'scale' },

    // Factor III: Conscientiousness (Industriousness vs. Orderliness)
    { id: 13, text: "I finish the tasks I start, even if they become boring or difficult.", section: 'personality', subFactor: 'Conscientiousness', type: 'scale' },
    { id: 14, text: "I waste a lot of time on social media when I should be studying/working.", section: 'personality', subFactor: 'Conscientiousness', reverseScore: true, type: 'scale' },
    { id: 15, text: "I set specific goals for myself and push hard to achieve them.", section: 'personality', subFactor: 'Conscientiousness', type: 'scale' },
    { id: 16, text: "I like my room and digital desktop to be clean and organized.", section: 'personality', subFactor: 'Conscientiousness', type: 'scale' },
    { id: 17, text: "I follow a strict schedule or routine in my daily life.", section: 'personality', subFactor: 'Conscientiousness', type: 'scale' },
    { id: 18, text: "I often leave my belongings scattered around.", section: 'personality', subFactor: 'Conscientiousness', reverseScore: true, type: 'scale' },

    // Factor IV: Extraversion (Enthusiasm vs. Assertiveness)
    { id: 19, text: "I make friends easily at college fests or social gatherings.", section: 'personality', subFactor: 'Extraversion', type: 'scale' },
    { id: 20, text: "I am a quiet person who prefers small groups or staying home.", section: 'personality', subFactor: 'Extraversion', reverseScore: true, type: 'scale' },
    { id: 21, text: "I show my feelings openly when I am happy.", section: 'personality', subFactor: 'Extraversion', type: 'scale' },
    { id: 22, text: "I am usually the one to take charge in a group project.", section: 'personality', subFactor: 'Extraversion', type: 'scale' },
    { id: 23, text: "I have a talent for influencing people to see my point of view.", section: 'personality', subFactor: 'Extraversion', type: 'scale' },
    { id: 24, text: "I hold back my opinions if I think they will cause conflict.", section: 'personality', subFactor: 'Extraversion', reverseScore: true, type: 'scale' },

    // Factor V: Openness (Intellect vs. Aesthetics)
    { id: 25, text: "I enjoy solving complex puzzles, coding problems, or logical riddles.", section: 'personality', subFactor: 'Openness', type: 'scale' },
    { id: 26, text: "I avoid reading material that is difficult or abstract.", section: 'personality', subFactor: 'Openness', reverseScore: true, type: 'scale' },
    { id: 27, text: "I like to discuss abstract theories (e.g., AI, space, philosophy).", section: 'personality', subFactor: 'Openness', type: 'scale' },
    { id: 28, text: "I get deeply moved by beauty in nature, art, music, or poetry.", section: 'personality', subFactor: 'Openness', type: 'scale' },
    { id: 29, text: "I often get lost in thought or daydream about the future.", section: 'personality', subFactor: 'Openness', type: 'scale' },
    { id: 30, text: "I do not have much interest in artistic or creative activities.", section: 'personality', subFactor: 'Openness', reverseScore: true, type: 'scale' },

    // --- PART 2: The Market Interface (RIASEC 2.0) ---
    // R - The Technologist
    { id: 31, text: "Operating a drone to survey land or capture aerial footage.", section: 'interest', subFactor: 'R', type: 'yesno' },
    { id: 32, text: "Assembling a high-performance PC or configuring hardware servers.", section: 'interest', subFactor: 'R', type: 'yesno' },
    { id: 33, text: "Testing water/soil samples in a lab environment.", section: 'interest', subFactor: 'R', type: 'yesno' },
    { id: 34, text: "Designing 3D models for buildings using architectural software.", section: 'interest', subFactor: 'R', type: 'yesno' },

    // I - The Analyst
    { id: 35, text: "Analyzing crypto or stock market trends to predict future value.", section: 'interest', subFactor: 'I', type: 'yesno' },
    { id: 36, text: "Writing code to automate a repetitive task.", section: 'interest', subFactor: 'I', type: 'yesno' },
    { id: 37, text: "Researching the environmental impact of a new product.", section: 'interest', subFactor: 'I', type: 'yesno' },
    { id: 38, text: "Studying the psychology behind why people buy things.", section: 'interest', subFactor: 'I', type: 'yesno' },

    // A - The Experience Designer
    { id: 39, text: "Designing the UI/UX for a mobile app to make it look beautiful.", section: 'interest', subFactor: 'A', type: 'yesno' },
    { id: 40, text: "Writing creative scripts for YouTube, podcasts, or short films.", section: 'interest', subFactor: 'A', type: 'yesno' },
    { id: 41, text: "Creating digital art, NFTs, or graphic illustrations.", section: 'interest', subFactor: 'A', type: 'yesno' },
    { id: 42, text: "Performing or speaking in front of an audience.", section: 'interest', subFactor: 'A', type: 'yesno' },

    // S - The Talent Developer
    { id: 43, text: "Counseling a student who is stressed about their career.", section: 'interest', subFactor: 'S', type: 'yesno' },
    { id: 44, text: "Training a team on how to use a new software tool.", section: 'interest', subFactor: 'S', type: 'yesno' },
    { id: 45, text: "Organizing a charity event or social awareness campaign.", section: 'interest', subFactor: 'S', type: 'yesno' },
    { id: 46, text: "Mediating a conflict between colleagues to find a solution.", section: 'interest', subFactor: 'S', type: 'yesno' },

    // E - The Product Owner
    { id: 47, text: "Pitching a startup idea to investors.", section: 'interest', subFactor: 'E', type: 'yesno' },
    { id: 48, text: "Negotiating a contract to get the best financial deal.", section: 'interest', subFactor: 'E', type: 'yesno' },
    { id: 49, text: "Leading a marketing campaign to increase brand followers.", section: 'interest', subFactor: 'E', type: 'yesno' },
    { id: 50, text: "Managing a team to hit a specific sales target.", section: 'interest', subFactor: 'E', type: 'yesno' },

    // C - The Systems Architect
    { id: 51, text: "Organizing large datasets into error-free spreadsheets.", section: 'interest', subFactor: 'C', type: 'yesno' },
    { id: 52, text: "Checking a report for formatting errors and compliance rules.", section: 'interest', subFactor: 'C', type: 'yesno' },
    { id: 53, text: "Managing a budget and tracking every rupee spent.", section: 'interest', subFactor: 'C', type: 'yesno' },
    { id: 54, text: "Ensuring a project complies with legal and safety regulations.", section: 'interest', subFactor: 'C', type: 'yesno' },

    // --- PART 3: The "Hidden Variables" (Barriers & Readiness) ---
    // Parental & Family Influence
    { id: 55, text: "My parents have a specific career path (e.g., Doctor/Engineer/CA) they expect me to follow.", section: 'friction', subFactor: 'ParentalPressure', type: 'scale' },
    { id: 56, text: "I feel I would be letting my family down if I didn't choose a \"prestigious\" career.", section: 'friction', subFactor: 'ParentalPressure', type: 'scale' },
    { id: 57, text: "I worry about the money my parents spent on my education and feel pressure to repay it quickly.", section: 'friction', subFactor: 'ParentalPressure', type: 'scale' },
    { id: 58, text: "My parents are deeply involved in my academic decisions.", section: 'friction', subFactor: 'ParentalPressure', type: 'scale' },
    { id: 59, text: "I feel free to choose a career based solely on my own interests.", section: 'friction', subFactor: 'ParentalPressure', reverseScore: true, type: 'scale' },

    // FOMO & Social Anxiety
    { id: 60, text: "I feel anxious when I see my peers posting about internships or achievements on LinkedIn/Instagram.", section: 'friction', subFactor: 'FOMO', type: 'scale' },
    { id: 61, text: "I worry that choosing one path means closing the door on \"better\" options forever.", section: 'friction', subFactor: 'FOMO', type: 'scale' },
    { id: 62, text: "I frequently change my career goals based on what is \"trending\" online.", section: 'friction', subFactor: 'FOMO', type: 'scale' },
    { id: 63, text: "I feel like everyone else has their life figured out except me.", section: 'friction', subFactor: 'FOMO', type: 'scale' },

    // Readiness & Grit
    { id: 64, text: "I set specific goals for myself before I begin studying.", section: 'friction', subFactor: 'Grit', type: 'scale' },
    { id: 65, text: "When I get confused while learning, I stop and figure out why I am confused.", section: 'friction', subFactor: 'Grit', type: 'scale' }, // Metacognition/Grit
    { id: 66, text: "I finish whatever I begin, even if I hit obstacles.", section: 'friction', subFactor: 'Grit', type: 'scale' },
    { id: 67, text: "I am a hard worker; setbacks don't discourage me for long.", section: 'friction', subFactor: 'Grit', type: 'scale' },
    { id: 68, text: "I often lose interest in a project after a few months.", section: 'friction', subFactor: 'Grit', reverseScore: true, type: 'scale' },

    // --- PART 4: Aptitude Self-Assessment ---
    { id: 69, text: "Understanding complex vocabulary (Verbal).", section: 'aptitude', subFactor: 'Verbal', type: 'scale' },
    { id: 70, text: "Performing mental math calculations (Numerical).", section: 'aptitude', subFactor: 'Numerical', type: 'scale' },
    { id: 71, text: "Visualizing how 3D objects fit together (Spatial).", section: 'aptitude', subFactor: 'Spatial', type: 'scale' },
    { id: 72, text: "Spotting logical fallacies in an argument (Logical).", section: 'aptitude', subFactor: 'Logical', type: 'scale' },
    { id: 73, text: "Picking up new software/tools quickly (Digital).", section: 'aptitude', subFactor: 'Digital', type: 'scale' },
    { id: 74, text: "Analyzing graphs and data charts (Analytical).", section: 'aptitude', subFactor: 'Analytical', type: 'scale' },
    { id: 75, text: "Writing clear, convincing reports (Written).", section: 'aptitude', subFactor: 'Written', type: 'scale' },
    { id: 76, text: "Solving riddles/strategy games (Problem Solving).", section: 'aptitude', subFactor: 'ProblemSolving', type: 'scale' },
    { id: 77, text: "Managing time during exams (Speed).", section: 'aptitude', subFactor: 'Speed', type: 'scale' },
    { id: 78, text: "Explaining difficult concepts to others (Communication).", section: 'aptitude', subFactor: 'Communication', type: 'scale' },
];

export interface HCAFScoreResults {
    personality: Record<string, number>; // SubFactor -> Score
    interest: Record<string, number>; // R, I, A, S, E, C -> Score
    friction: Record<string, number>; // ParentalPressure, FOMO, Grit -> Score
    aptitude: Record<string, number>; // SubFactor -> Score
    topInterests: string[];
    conflictDetected: boolean;
    employabilityType: "Autonomous Learner" | "Structured Learner" | "Developing Learner";
    careerClusters: string[];
}

export function calculateHCAFScores(responses: Record<number, any>): HCAFScoreResults {
    const scores = {
        personality: { Neuroticism: 0, Agreeableness: 0, Conscientiousness: 0, Extraversion: 0, Openness: 0 },
        interest: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 },
        friction: { ParentalPressure: 0, FOMO: 0, Grit: 0 },
        aptitude: {
            Verbal: 0, Numerical: 0, Spatial: 0, Logical: 0, Digital: 0,
            Analytical: 0, Written: 0, ProblemSolving: 0, Speed: 0, Communication: 0
        }
    };

    const counts = {
        personality: { Neuroticism: 0, Agreeableness: 0, Conscientiousness: 0, Extraversion: 0, Openness: 0 },
        interest: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 },
        friction: { ParentalPressure: 0, FOMO: 0, Grit: 0 },
        aptitude: {
            Verbal: 0, Numerical: 0, Spatial: 0, Logical: 0, Digital: 0,
            Analytical: 0, Written: 0, ProblemSolving: 0, Speed: 0, Communication: 0
        }
    };

    hcafQuestions.forEach(q => {
        let val = responses[q.id];
        if (val === undefined) return;

        // Normalize Yes/No/Maybe to 2/0/1 or simpler logic?
        // User said: Yes/No/Maybe. Let's assume standard values from UI: Yes=2, Maybe=1, No=0.
        // For Scale: 1-5.

        let score = 0;
        if (q.type === 'scale') {
            score = typeof val === 'number' ? val : parseInt(val);
            if (q.reverseScore) {
                score = 6 - score; // Reverse 1-5
            }
        } else if (q.type === 'yesno') {
            if (val === 'yes') score = 2; // High interest
            else if (val === 'maybe') score = 1; // Moderate
            else score = 0; // Low
        }

        if (q.section === 'personality' && q.subFactor) {
            scores.personality[q.subFactor] += score;
            counts.personality[q.subFactor]++;
        } else if (q.section === 'interest' && q.subFactor) {
            scores.interest[q.subFactor] += score;
            counts.interest[q.subFactor]++;
        } else if (q.section === 'friction' && q.subFactor) {
            scores.friction[q.subFactor] += score;
            counts.friction[q.subFactor]++;
        } else if (q.section === 'aptitude' && q.subFactor) {
            scores.aptitude[q.subFactor] += score;
            counts.aptitude[q.subFactor]++;
        }
    });

    // Average scores where needed? Or sums?
    // Personality: Scale 1-5, usually sum or average. Let's do raw sums first or normalized to %? 
    // Report assumes percentages mostly. Let's keep sums for now but normalized to 0-100% for report easier.

    // Normalize to 0-100 logic for easier consumption
    // Personality traits (6 items per factor, max raw score 30, min 6). % = (score-min)/(max-min) * 100
    // Interest (4 items per factor, max raw 8, min 0). % = score/max * 100.
    // Friction (Parental: 5 items, max 25).

    // Helper to normalize
    const normalize = (val: number, count: number, minPerItem: number, maxPerItem: number) => {
        if (count === 0) return 0;
        const minPoss = count * minPerItem;
        const maxPoss = count * maxPerItem;
        const pct = ((val - minPoss) / (maxPoss - minPoss)) * 100;
        return Math.min(100, Math.max(0, pct));
    };

    // Calculate Averages for Logic Checks (e.g., Score > 3.5)
    // Parental Pressure Avg
    const ppCount = counts.friction.ParentalPressure;
    const ppAvg = ppCount > 0 ? scores.friction.ParentalPressure / ppCount : 0;

    // Grit Avg
    const gritCount = counts.friction.Grit;
    const gritAvg = gritCount > 0 ? scores.friction.Grit / gritCount : 0; // 1-5 scale

    // Determine Top Interests
    const interestScores = Object.entries(scores.interest).map(([code, score]) => ({ code, score }));
    interestScores.sort((a, b) => b.score - a.score);
    const topInterests = interestScores.slice(0, 3).map(i => i.code);

    // Conflict Logic
    // High Pressure > 3.5 Avg
    // Conflict if High Pressure AND Top Interest is Artistic or Social (Stereotype: Low Prestige)
    // Or just top interest is NOT Conventional/Investigative/Realistic for some parents? 
    // User specified: "If Parental Pressure is HIGH and Student Interest is 'Artistic' or 'Social'"
    const isHighPressure = ppAvg > 3.5;
    const isArtOrSoc = topInterests.includes('A') || topInterests.includes('S');
    const conflictDetected = isHighPressure && isArtOrSoc;

    // Employability Type
    let employabilityType: "Autonomous Learner" | "Structured Learner" | "Developing Learner" = "Developing Learner";
    if (gritAvg > 4.0) employabilityType = "Autonomous Learner";
    else if (gritAvg < 3.0) employabilityType = "Structured Learner";

    // Normalize all for return
    const normalizedScores: HCAFScoreResults = {
        personality: {},
        interest: {},
        friction: {},
        aptitude: {}, // Aptitude is self-rated 1-5
        topInterests,
        conflictDetected,
        employabilityType,
        careerClusters: []
    };

    // Fill Normalized
    Object.keys(scores.personality).forEach(k => {
        normalizedScores.personality[k] = normalize(scores.personality[k], counts.personality[k], 1, 5);
    });
    Object.keys(scores.interest).forEach(k => {
        normalizedScores.interest[k] = normalize(scores.interest[k], counts.interest[k], 0, 2); // Yes=2, No=0
    });
    Object.keys(scores.friction).forEach(k => {
        normalizedScores.friction[k] = normalize(scores.friction[k], counts.friction[k], 1, 5);
    });
    // Aptitude (single item usually, or few). Wait, user listed 10 items, generalized.
    Object.keys(scores.aptitude).forEach(k => {
        normalizedScores.aptitude[k] = normalize(scores.aptitude[k], counts.aptitude[k], 1, 5);
    });

    // Career Clusters - Mapping
    // R+I, I+C, A+I, S+E, E+C, S+A
    // Check top 2?
    const top2 = topInterests.slice(0, 2); // e.g. ['A', 'I']
    // Order doesn't strictly matter for user's table map, e.g R+I or I+R = Deep Tech

    const clusters: string[] = [];
    const has = (c: string) => top2.includes(c);

    // Simple exhaustive check of the 6 provided pairs against top 3 (maybe top 2 is too strict? let's stick to top 2 combinations mostly, or scan top 3 pairs)
    // The user's user-facing report logic says "Based on your A-I-R Code".
    // Let's check common pairs in top 3.

    const pairs = [
        { codes: ['R', 'I'], name: 'Deep Tech (Drone Pilot, Hardware, Vertical Farming)' },
        { codes: ['I', 'C'], name: 'Fintech (Blockchain, Algo Trading, Risk Analysis)' },
        { codes: ['A', 'I'], name: 'Gen-AI Creative (Prompt Eng, Game Design, UI/UX)' },
        { codes: ['S', 'E'], name: 'Impact (Ed-Tech, Sustainability, Brand Manager)' },
        { codes: ['E', 'C'], name: 'Operations (Supply Chain, E-com Logistics)' },
        { codes: ['S', 'A'], name: 'Creator Economy (Content, Podcasts, Community)' }
    ];

    pairs.forEach(p => {
        if (p.codes.every(c => topInterests.includes(c))) {
            clusters.push(p.name);
        }
    });

    if (clusters.length === 0) clusters.push("General Management or Hybrid Roles"); // Fallback

    normalizedScores.careerClusters = clusters;

    return normalizedScores;
}
