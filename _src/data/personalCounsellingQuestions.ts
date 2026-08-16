// Personal Counselling Assessment Questions
// For Age Groups: 7-9 and 10-12
// Response type: Always/Sometimes/Never (3-point scale: 2=Always, 1=Sometimes, 0=Never)

export interface PersonalQuestion {
    id: number;
    text: string;
    domain: 'academic' | 'family' | 'emotional' | 'social';
    ageGroup: '7-9' | '10-12';
    respondent: 'student' | 'parent';
}

export interface PersonalQuestions {
    en: PersonalQuestion[];
    hi: PersonalQuestion[];
}

// Questions for Age 7-9 (Student)
const questions79StudentEn: PersonalQuestion[] = [
    // Academic Stress Domain (7 questions)
    { id: 1, text: "I feel scared before tests or exams.", domain: 'academic', ageGroup: '7-9', respondent: 'student' },
    { id: 2, text: "My tummy hurts when I think about homework.", domain: 'academic', ageGroup: '7-9', respondent: 'student' },
    { id: 3, text: "I forget what the teacher says in class.", domain: 'academic', ageGroup: '7-9', respondent: 'student' },
    { id: 4, text: "Homework takes me a very long time.", domain: 'academic', ageGroup: '7-9', respondent: 'student' },
    { id: 5, text: "I cry or get angry when studying is hard.", domain: 'academic', ageGroup: '7-9', respondent: 'student' },
    { id: 6, text: "I don't like going to school because of studies.", domain: 'academic', ageGroup: '7-9', respondent: 'student' },
    { id: 7, text: "My friends finish work faster than me.", domain: 'academic', ageGroup: '7-9', respondent: 'student' },

    // Family Dynamics Domain (6 questions)
    { id: 8, text: "Parents get upset if my marks are low.", domain: 'family', ageGroup: '7-9', respondent: 'student' },
    { id: 9, text: "I fight with brother/sister over books.", domain: 'family', ageGroup: '7-9', respondent: 'student' },
    { id: 10, text: "I hide my bad test paper.", domain: 'family', ageGroup: '7-9', respondent: 'student' },
    { id: 11, text: "I don't want to talk about school at home.", domain: 'family', ageGroup: '7-9', respondent: 'student' },
    { id: 12, text: "I need help every time with school bag work.", domain: 'family', ageGroup: '7-9', respondent: 'student' },
    { id: 13, text: "I wish school had no homework days.", domain: 'family', ageGroup: '7-9', respondent: 'student' },

    // Emotional Health Domain (7 questions)
    { id: 14, text: "I feel tired after just a little study.", domain: 'emotional', ageGroup: '7-9', respondent: 'student' },
    { id: 15, text: "I can't sit still during class or homework.", domain: 'emotional', ageGroup: '7-9', respondent: 'student' },
    { id: 16, text: "My head hurts from too much thinking.", domain: 'emotional', ageGroup: '7-9', respondent: 'student' },
    { id: 17, text: "I think 'I am not good at studies.'", domain: 'emotional', ageGroup: '7-9', respondent: 'student' },
    { id: 18, text: "School tests make me lose sleep.", domain: 'emotional', ageGroup: '7-9', respondent: 'student' },
    { id: 19, text: "Math makes me feel worried or confused.", domain: 'emotional', ageGroup: '7-9', respondent: 'student' },
    { id: 20, text: "Study time feels never-ending.", domain: 'emotional', ageGroup: '7-9', respondent: 'student' },

    // Social Challenges Domain (5 questions)
    { id: 21, text: "I mix up letters or numbers when writing.", domain: 'social', ageGroup: '7-9', respondent: 'student' },
    { id: 22, text: "I copy from friends to finish fast.", domain: 'social', ageGroup: '7-9', respondent: 'student' },
    { id: 23, text: "English words are too hard for me.", domain: 'social', ageGroup: '7-9', respondent: 'student' },
    { id: 24, text: "I feel bad if teacher says my name.", domain: 'social', ageGroup: '7-9', respondent: 'student' },
    { id: 25, text: "I don't understand stories or books we read.", domain: 'social', ageGroup: '7-9', respondent: 'student' },
];

const questions79StudentHi: PersonalQuestion[] = [
    { id: 1, text: "मुझे टेस्ट या परीक्षा से पहले डर लगता है।", domain: 'academic', ageGroup: '7-9', respondent: 'student' },
    { id: 2, text: "होमवर्क के बारे में सोचकर मेरे पेट में दर्द होता है।", domain: 'academic', ageGroup: '7-9', respondent: 'student' },
    { id: 3, text: "मैं क्लास में टीचर की कही बातें भूल जाता/जाती हूँ।", domain: 'academic', ageGroup: '7-9', respondent: 'student' },
    { id: 4, text: "मुझे होमवर्क करने में बहुत समय लगता है।", domain: 'academic', ageGroup: '7-9', respondent: 'student' },
    { id: 5, text: "जब पढ़ाई मुश्किल लगती है तो मैं रोने लगता/लगती हूँ या गुस्सा हो जाता/जाती हूँ।", domain: 'academic', ageGroup: '7-9', respondent: 'student' },
    { id: 6, text: "मुझे पढ़ाई की वजह से स्कूल जाना पसंद नहीं है।", domain: 'academic', ageGroup: '7-9', respondent: 'student' },
    { id: 7, text: "मेरे दोस्त मुझसे जल्दी काम खत्म कर लेते हैं।", domain: 'academic', ageGroup: '7-9', respondent: 'student' },

    { id: 8, text: "अगर मेरे नंबर कम आते हैं तो मम्मी-पापा नाराज हो जाते हैं।", domain: 'family', ageGroup: '7-9', respondent: 'student' },
    { id: 9, text: "किताबों को लेकर मेरा भाई-बहनों से झगड़ा होता है।", domain: 'family', ageGroup: '7-9', respondent: 'student' },
    { id: 10, text: "मैं अपने खराब टेस्ट पेपर को छुपा लेता/लेती हूँ।", domain: 'family', ageGroup: '7-9', respondent: 'student' },
    { id: 11, text: "मैं घर पर स्कूल की बातें नहीं करना चाहता/चाहती।", domain: 'family', ageGroup: '7-9', respondent: 'student' },
    { id: 12, text: "मुझे स्कूल बैग तैयार करने में हर बार मदद चाहिए होती है।", domain: 'family', ageGroup: '7-9', respondent: 'student' },
    { id: 13, text: "काश स्कूल में कोई होमवर्क न मिलता।", domain: 'family', ageGroup: '7-9', respondent: 'student' },

    { id: 14, text: "थोड़ी देर पढ़ाई करने के बाद ही मुझे थकान महसूस होती है।", domain: 'emotional', ageGroup: '7-9', respondent: 'student' },
    { id: 15, text: "मैं क्लास या होमवर्क के दौरान एक जगह टिक कर नहीं बैठ पाता/पाती।", domain: 'emotional', ageGroup: '7-9', respondent: 'student' },
    { id: 16, text: "ज़्यादा सोचने से मेरे सिर में दर्द होता है।", domain: 'emotional', ageGroup: '7-9', respondent: 'student' },
    { id: 17, text: "मुझे लगता है कि 'मैं पढ़ाई में अच्छा/अच्छी नहीं हूँ।'", domain: 'emotional', ageGroup: '7-9', respondent: 'student' },
    { id: 18, text: "स्कूल के टेस्ट की वजह से मुझे नींद नहीं आती।", domain: 'emotional', ageGroup: '7-9', respondent: 'student' },
    { id: 19, text: "गणित (Maths) से मुझे घबराहट या उलझन होती है।", domain: 'emotional', ageGroup: '7-9', respondent: 'student' },
    { id: 20, text: "पढ़ाई का समय कभी खत्म नहीं होता लगता है।", domain: 'emotional', ageGroup: '7-9', respondent: 'student' },

    { id: 21, text: "लिखते समय मैं अक्षरों या नंबरों को मिला देता/देती हूँ।", domain: 'social', ageGroup: '7-9', respondent: 'student' },
    { id: 22, text: "मैं जल्दी काम खत्म करने के लिए दोस्तों से कॉपी करता/करती हूँ।", domain: 'social', ageGroup: '7-9', respondent: 'student' },
    { id: 23, text: "अंग्रेजी के शब्द मेरे लिए बहुत कठिन हैं।", domain: 'social', ageGroup: '7-9', respondent: 'student' },
    { id: 24, text: "अगर टीचर मेरा नाम लेते हैं तो मुझे बुरा लगता है।", domain: 'social', ageGroup: '7-9', respondent: 'student' },
    { id: 25, text: "मुझे किताबों की कहानियां समझ में नहीं आतीं।", domain: 'social', ageGroup: '7-9', respondent: 'student' },
];

// Questions for Age 10-12 (Student) - 28 questions
const questions1012StudentEn: PersonalQuestion[] = [
    // Academic Stress Domain (8 questions)
    { id: 101, text: "I worry a lot about exam results.", domain: 'academic', ageGroup: '10-12', respondent: 'student' },
    { id: 102, text: "My heart beats fast before tests.", domain: 'academic', ageGroup: '10-12', respondent: 'student' },
    { id: 103, text: "Homework pile-up stresses me out.", domain: 'academic', ageGroup: '10-12', respondent: 'student' },
    { id: 104, text: "I can't concentrate in noisy classes.", domain: 'academic', ageGroup: '10-12', respondent: 'student' },
    { id: 105, text: "Low marks make me feel like a failure.", domain: 'academic', ageGroup: '10-12', respondent: 'student' },
    { id: 106, text: "Pressure from tuition/classes is too much.", domain: 'academic', ageGroup: '10-12', respondent: 'student' },
    { id: 107, text: "I compare my scores with friends daily.", domain: 'academic', ageGroup: '10-12', respondent: 'student' },
    { id: 108, text: "I procrastinate starting tough subjects.", domain: 'academic', ageGroup: '10-12', respondent: 'student' },

    // Family Dynamics Domain (6 questions)
    { id: 109, text: "Feel guilty if I play instead of study.", domain: 'family', ageGroup: '10-12', respondent: 'student' },
    { id: 110, text: "Parents argue about my study time.", domain: 'family', ageGroup: '10-12', respondent: 'student' },
    { id: 111, text: "Siblings distract my focus.", domain: 'family', ageGroup: '10-12', respondent: 'student' },
    { id: 112, text: "I hide report cards from family.", domain: 'family', ageGroup: '10-12', respondent: 'student' },
    { id: 113, text: "Avoid talking about weak subjects.", domain: 'family', ageGroup: '10-12', respondent: 'student' },
    { id: 114, text: "Study schedules don't work for me.", domain: 'family', ageGroup: '10-12', respondent: 'student' },

    // Emotional Health Domain (8 questions)
    { id: 115, text: "I blank out during important questions.", domain: 'emotional', ageGroup: '10-12', respondent: 'student' },
    { id: 116, text: "Math/science problems frustrate me.", domain: 'emotional', ageGroup: '10-12', respondent: 'student' },
    { id: 117, text: "Writing essays feels overwhelming.", domain: 'emotional', ageGroup: '10-12', respondent: 'student' },
    { id: 118, text: "I doubt my intelligence often.", domain: 'emotional', ageGroup: '10-12', respondent: 'student' },
    { id: 119, text: "Late-night study affects my sleep.", domain: 'emotional', ageGroup: '10-12', respondent: 'student' },
    { id: 120, text: "Headaches or tiredness from screens/books.", domain: 'emotional', ageGroup: '10-12', respondent: 'student' },
    { id: 121, text: "Teacher feedback upsets me for days.", domain: 'emotional', ageGroup: '10-12', respondent: 'student' },
    { id: 122, text: "I feel burned out by end of term.", domain: 'emotional', ageGroup: '10-12', respondent: 'student' },

    // Social Challenges Domain (6 questions)
    { id: 123, text: "English grammar/vocab is a big challenge.", domain: 'social', ageGroup: '10-12', respondent: 'student' },
    { id: 124, text: "I wish for less competition in class.", domain: 'social', ageGroup: '10-12', respondent: 'student' },
    { id: 125, text: "Group studies make me nervous.", domain: 'social', ageGroup: '10-12', respondent: 'student' },
    { id: 126, text: "Online classes bore or confuse me.", domain: 'social', ageGroup: '10-12', respondent: 'student' },
    { id: 127, text: "I cheat or guess in tests sometimes.", domain: 'social', ageGroup: '10-12', respondent: 'student' },
    { id: 128, text: "Time management for subjects is hard.", domain: 'social', ageGroup: '10-12', respondent: 'student' },
];

const questions1012StudentHi: PersonalQuestion[] = [
    { id: 101, text: "मैं परीक्षा के नतीजों को लेकर बहुत चिंता करता/करती हूँ।", domain: 'academic', ageGroup: '10-12', respondent: 'student' },
    { id: 102, text: "टेस्ट से पहले मेरा दिल जोर से धड़कता है।", domain: 'academic', ageGroup: '10-12', respondent: 'student' },
    { id: 103, text: "होमवर्क का बोझ मुझे तनाव देता है।", domain: 'academic', ageGroup: '10-12', respondent: 'student' },
    { id: 104, text: "शोर वाली क्लास में मैं ध्यान नहीं लगा पाता/पाती।", domain: 'academic', ageGroup: '10-12', respondent: 'student' },
    { id: 105, text: "कम नंबर आने पर मुझे लगता है कि मैं असफल (Failure) हूँ।", domain: 'academic', ageGroup: '10-12', respondent: 'student' },
    { id: 106, text: "ट्यूशन/क्लास का दबाव बहुत ज्यादा है।", domain: 'academic', ageGroup: '10-12', respondent: 'student' },
    { id: 107, text: "मैं रोज अपने नंबरों की तुलना दोस्तों से करता/करती हूँ।", domain: 'academic', ageGroup: '10-12', respondent: 'student' },
    { id: 108, text: "मुश्किल विषयों को शुरू करने में टालमटोल करता/करती हूँ।", domain: 'academic', ageGroup: '10-12', respondent: 'student' },

    { id: 109, text: "पढ़ाई छोड़कर खेलने पर मुझे दोषी (Guilty) महसूस होता है।", domain: 'family', ageGroup: '10-12', respondent: 'student' },
    { id: 110, text: "माता-पिता मेरे पढ़ाई के समय को लेकर बहस करते हैं।", domain: 'family', ageGroup: '10-12', respondent: 'student' },
    { id: 111, text: "भाई-बहन मेरा ध्यान भटकाते हैं।", domain: 'family', ageGroup: '10-12', respondent: 'student' },
    { id: 112, text: "मैं अपनी रिपोर्ट कार्ड परिवार से छुपाता/छुपाती हूँ।", domain: 'family', ageGroup: '10-12', respondent: 'student' },
    { id: 113, text: "कमजोर विषयों के बारे में बात करने से बचता/बचती हूँ।", domain: 'family', ageGroup: '10-12', respondent: 'student' },
    { id: 114, text: "पढ़ाई का टाइम-टेबल मेरे लिए काम नहीं करता।", domain: 'family', ageGroup: '10-12', respondent: 'student' },

    { id: 115, text: "महत्वपूर्ण सवालों के दौरान मेरा दिमाग खाली हो जाता है।", domain: 'emotional', ageGroup: '10-12', respondent: 'student' },
    { id: 116, text: "गणित/विज्ञान के सवाल मुझे परेशान करते हैं।", domain: 'emotional', ageGroup: '10-12', respondent: 'student' },
    { id: 117, text: "निबंध (Essays) लिखना मुझे बहुत भारी लगता है।", domain: 'emotional', ageGroup: '10-12', respondent: 'student' },
    { id: 118, text: "मैं अक्सर अपनी बुद्धिमत्ता (Intelligence) पर शक करता/करती हूँ।", domain: 'emotional', ageGroup: '10-12', respondent: 'student' },
    { id: 119, text: "देर रात पढ़ाई करने से मेरी नींद खराब होती है।", domain: 'emotional', ageGroup: '10-12', respondent: 'student' },
    { id: 120, text: "किताबों/स्क्रीन से सिरदर्द या थकान होती है।", domain: 'emotional', ageGroup: '10-12', respondent: 'student' },
    { id: 121, text: "टीचर की टिप्पणी मुझे कई दिनों तक परेशान करती है।", domain: 'emotional', ageGroup: '10-12', respondent: 'student' },
    { id: 122, text: "टर्म के अंत तक मैं बहुत थका हुआ महसूस करता/करती हूँ।", domain: 'emotional', ageGroup: '10-12', respondent: 'student' },

    { id: 123, text: "अंग्रेजी व्याकरण/शब्दावली एक बड़ी चुनौती है।", domain: 'social', ageGroup: '10-12', respondent: 'student' },
    { id: 124, text: "काश क्लास में कम प्रतिस्पर्धा (Competition) होती।", domain: 'social', ageGroup: '10-12', respondent: 'student' },
    { id: 125, text: "ग्रुप में पढ़ाई करने से मुझे घबराहट होती है।", domain: 'social', ageGroup: '10-12', respondent: 'student' },
    { id: 126, text: "ऑनलाइन क्लास मुझे बोर या भ्रमित (Confuse) करती हैं।", domain: 'social', ageGroup: '10-12', respondent: 'student' },
    { id: 127, text: "कभी-कभी टेस्ट में नकल या तुक्का लगाता/लगाती हूँ।", domain: 'social', ageGroup: '10-12', respondent: 'student' },
    { id: 128, text: "विषयों के लिए समय का प्रबंधन (Time Management) करना कठिन है।", domain: 'social', ageGroup: '10-12', respondent: 'student' },
];

// Export combined questions by age group and language
export const personalCounsellingQuestions = {
    '7-9': {
        en: questions79StudentEn,
        hi: questions79StudentHi
    },
    '10-12': {
        en: questions1012StudentEn,
        hi: questions1012StudentHi
    }
};

// Scoring functions
export function calculatePersonalScore(answers: { [key: number]: string }) {
    const scores = {
        academic: 0,
        family: 0,
        emotional: 0,
        social: 0
    };

    const counts = {
        academic: 0,
        family: 0,
        emotional: 0,
        social: 0
    };

    Object.entries(answers).forEach(([questionId, answer]) => {
        // Find the question to get its domain
        const allQuestions = [
            ...questions79StudentEn,
            ...questions1012StudentEn
        ];

        const question = allQuestions.find(q => q.id === parseInt(questionId));
        if (!question) return;

        const domain = question.domain;
        counts[domain]++;

        // Score: Always=2, Sometimes=1, Never=0
        if (answer === 'always') scores[domain] += 2;
        else if (answer === 'sometimes') scores[domain] += 1;
        else scores[domain] += 0;
    });

    // Calculate percentages (score / max possible * 100)
    const maxScores = {
        academic: counts.academic * 2,
        family: counts.family * 2,
        emotional: counts.emotional * 2,
        social: counts.social * 2
    };

    return {
        academicScore: scores.academic,
        familyScore: scores.family,
        emotionalScore: scores.emotional,
        socialScore: scores.social,
        academicPercentage: maxScores.academic > 0 ? Math.round((scores.academic / maxScores.academic) * 100) : 0,
        familyPercentage: maxScores.family > 0 ? Math.round((scores.family / maxScores.family) * 100) : 0,
        emotionalPercentage: maxScores.emotional > 0 ? Math.round((scores.emotional / maxScores.emotional) * 100) : 0,
        socialPercentage: maxScores.social > 0 ? Math.round((scores.social / maxScores.social) * 100) : 0,
    };
}

export function getPersonalBand(percentage: number) {
    if (percentage <= 33) {
        return {
            band: 'Low Concern',
            bandHi: 'कम चिंता',
            color: '🟢',
            action: 'Normal range, routine check-in',
            actionHi: 'सामान्य स्तर, नियमित जांच'
        };
    } else if (percentage <= 66) {
        return {
            band: 'Moderate Concern',
            bandHi: 'मध्यम चिंता',
            color: '🟡',
            action: 'Needs targeted 1:1 session',
            actionHi: 'व्यक्तिगत परामर्श आवश्यक'
        };
    } else {
        return {
            band: 'High Concern',
            bandHi: 'उच्च चिंता',
            color: '🔴',
            action: 'Priority counselling + parent call',
            actionHi: 'प्राथमिकता परामर्श + अभिभावक कॉल'
        };
    }
}
