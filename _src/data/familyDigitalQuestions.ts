// Family Health and Digital Challenges Assessment
// Focus: Home dynamics, physical well-being, and screen habits
// Response scale: 0=Never, 1=Sometimes, 2=Always

export interface FamilyDigitalQuestion {
    id: number;
    text: string;
    textHi: string;
    ageGroup: '7-9' | '10-12';
    respondent: 'student' | 'parent';
}

// Student Self-Report: Ages 7-9 (25 items)
// Instructions: "Circle: 😊=Never (0), 🙂=Sometimes (1), 😟= Always. About home, body, and screens!"
const student79Questions: FamilyDigitalQuestion[] = [
    { id: 1, text: "Parents yell about my schoolwork.", textHi: "मम्मी-पापा पढ़ाई को लेकर चिल्लाते हैं।", ageGroup: '7-9', respondent: 'student' },
    { id: 2, text: "I fight with brothers/sisters daily.", textHi: "मैं रोज भाई-बहनों से लड़ता/लड़ती हूँ।", ageGroup: '7-9', respondent: 'student' },
    { id: 3, text: "No time to play with family.", textHi: "परिवार के साथ खेलने का समय नहीं मिलता।", ageGroup: '7-9', respondent: 'student' },
    { id: 4, text: "Mom/Dad too busy for me.", textHi: "मम्मी-पापा मेरे लिए बहुत व्यस्त रहते हैं।", ageGroup: '7-9', respondent: 'student' },
    { id: 5, text: "I feel hungry at school often.", textHi: "मुझे स्कूल में अक्सर भूख लगती है।", ageGroup: '7-9', respondent: 'student' },
    { id: 6, text: "My head/stomach hurts a lot.", textHi: "मेरा सिर/पेट बहुत दुखता है।", ageGroup: '7-9', respondent: 'student' },
    { id: 7, text: "I don't like how I look.", textHi: "मुझे अपना दिखना पसंद नहीं है।", ageGroup: '7-9', respondent: 'student' },
    { id: 8, text: "Too tired to do homework.", textHi: "होमवर्क करने के लिए बहुत थकान होती है।", ageGroup: '7-9', respondent: 'student' },
    { id: 9, text: "I play games till late night.", textHi: "मैं देर रात तक गेम खेलता/खेलती हूँ।", ageGroup: '7-9', respondent: 'student' },
    { id: 10, text: "Screens make my eyes hurt.", textHi: "स्क्रीन (फोन/TV) से मेरी आँखों में दर्द होता है।", ageGroup: '7-9', respondent: 'student' },
    { id: 11, text: "I eat junk food every day.", textHi: "मैं रोज जंक फूड खाता/खाती हूँ।", ageGroup: '7-9', respondent: 'student' },
    { id: 12, text: "No outdoor play after school.", textHi: "स्कूल के बाद बाहर खेलने का समय नहीं मिलता।", ageGroup: '7-9', respondent: 'student' },
    { id: 13, text: "Parents compare me to others.", textHi: "मम्मी-पापा मेरी तुलना दूसरों से करते हैं।", ageGroup: '7-9', respondent: 'student' },
    { id: 14, text: "Home feels noisy/scary.", textHi: "घर में बहुत शोर या डर लगता है।", ageGroup: '7-9', respondent: 'student' },
    { id: 15, text: "I skip meals when upset.", textHi: "उदास होने पर मैं खाना छोड़ देता/देती हूँ।", ageGroup: '7-9', respondent: 'student' },
    { id: 16, text: "Can't sleep because of phone.", textHi: "फोन की वजह से नींद नहीं आती।", ageGroup: '7-9', respondent: 'student' },
    { id: 17, text: "I get sick from too much TV.", textHi: "ज्यादा टीवी देखने से मैं बीमार हो जाता/जाती हूँ।", ageGroup: '7-9', respondent: 'student' },
    { id: 18, text: "Family doesn't eat together.", textHi: "परिवार एक साथ खाना नहीं खाता।", ageGroup: '7-9', respondent: 'student' },
    { id: 19, text: "I want more sleep but can't.", textHi: "मैं और सोना चाहता/चाहती हूँ पर सो नहीं पाता/पाती।", ageGroup: '7-9', respondent: 'student' },
    { id: 20, text: "Screens stop me from reading.", textHi: "स्क्रीन की वजह से मैं पढ़ाई/रीडिंग नहीं कर पाता/पाती।", ageGroup: '7-9', respondent: 'student' },
    { id: 21, text: "Parents argue in front of me.", textHi: "मम्मी-पापा मेरे सामने बहस करते हैं।", ageGroup: '7-9', respondent: 'student' },
    { id: 22, text: "I don't brush teeth regularly.", textHi: "मैं नियमित रूप से ब्रश नहीं करता/करती।", ageGroup: '7-9', respondent: 'student' },
    { id: 23, text: "Too much phone makes me sad.", textHi: "बहुत ज्यादा फोन चलाने से मुझे उदासी होती है।", ageGroup: '7-9', respondent: 'student' },
    { id: 24, text: "No family hugs or talks.", textHi: "परिवार में कोई गले नहीं मिलता या बात नहीं करता।", ageGroup: '7-9', respondent: 'student' },
    { id: 25, text: "I feel weak playing sports.", textHi: "खेलते समय मुझे कमजोरी महसूस होती है।", ageGroup: '7-9', respondent: 'student' },
];

// Parent Report: Ages 7-9 (25 items)
// Instructions: "0=Never, 1=Sometimes, 2=Always over last month."
const parent79Questions: FamilyDigitalQuestion[] = [
    { id: 101, text: "Frequent arguments over academics.", textHi: "पढ़ाई को लेकर अक्सर बहस होती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 102, text: "Sibling rivalry escalations.", textHi: "भाई-बहनों के झगड़े बढ़ रहे हैं।", ageGroup: '7-9', respondent: 'parent' },
    { id: 103, text: "Limited family bonding time.", textHi: "परिवार के साथ समय बिताने का मौका कम मिलता है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 104, text: "Parental unavailability noted.", textHi: "माता-पिता की अनुपलब्धता महसूस होती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 105, text: "Irregular hunger complaints.", textHi: "अनियमित भूख की शिकायतें।", ageGroup: '7-9', respondent: 'parent' },
    { id: 106, text: "Frequent unexplained pains.", textHi: "अक्सर बिना कारण दर्द की शिकायत।", ageGroup: '7-9', respondent: 'parent' },
    { id: 107, text: "Early body image worries.", textHi: "शरीर की छवि (Body Image) को लेकर शुरुआती चिंताएँ।", ageGroup: '7-9', respondent: 'parent' },
    { id: 108, text: "Chronic daytime fatigue.", textHi: "दिन में लगातार थकान रहती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 109, text: "Late-night gaming sessions.", textHi: "देर रात तक गेमिंग करना।", ageGroup: '7-9', respondent: 'parent' },
    { id: 110, text: "Eye strain from devices.", textHi: "डिवाइस से आँखों पर जोर/तनाव।", ageGroup: '7-9', respondent: 'parent' },
    { id: 111, text: "Junk food dominance.", textHi: "जंक फूड का अधिक सेवन।", ageGroup: '7-9', respondent: 'parent' },
    { id: 112, text: "Minimal physical activity.", textHi: "शारीरिक गतिविधि बहुत कम है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 113, text: "Peer comparisons at home.", textHi: "घर पर साथियों (Peers) से तुलना।", ageGroup: '7-9', respondent: 'parent' },
    { id: 114, text: "Home environment stressors.", textHi: "घर के माहौल में तनाव।", ageGroup: '7-9', respondent: 'parent' },
    { id: 115, text: "Emotional eating patterns.", textHi: "भावनात्मक खाने (Emotional Eating) की आदतें।", ageGroup: '7-9', respondent: 'parent' },
    { id: 116, text: "Device-disrupted sleep.", textHi: "डिवाइस के कारण नींद में खलल।", ageGroup: '7-9', respondent: 'parent' },
    { id: 117, text: "Screen-related illnesses.", textHi: "स्क्रीन से संबंधित बीमारियाँ।", ageGroup: '7-9', respondent: 'parent' },
    { id: 118, text: "Rare family meals.", textHi: "परिवार का साथ खाना बहुत कम होता है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 119, text: "Sleep routine issues.", textHi: "नींद की दिनचर्या में समस्याएं।", ageGroup: '7-9', respondent: 'parent' },
    { id: 120, text: "Screens replace other activities.", textHi: "स्क्रीन ने अन्य गतिविधियों की जगह ले ली है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 121, text: "Parental conflicts witnessed.", textHi: "माता-पिता के झगड़े देखे हैं।", ageGroup: '7-9', respondent: 'parent' },
    { id: 122, text: "Poor hygiene habits.", textHi: "साफ-सफाई की खराब आदतें।", ageGroup: '7-9', respondent: 'parent' },
    { id: 123, text: "Digital mood impacts.", textHi: "डिजिटल उपयोग का मूड पर असर।", ageGroup: '7-9', respondent: 'parent' },
    { id: 124, text: "Emotional distance in family.", textHi: "परिवार में भावनात्मक दूरी।", ageGroup: '7-9', respondent: 'parent' },
    { id: 125, text: "Low physical fitness signs.", textHi: "कम शारीरिक फिटनेस के संकेत।", ageGroup: '7-9', respondent: 'parent' },
];

// Placeholder for 10-12 to prevent errors, using same question set for now
// In a real scenario, these would be specific to 10-12 age group
const student1012Questions = [...student79Questions].map(q => ({ ...q, ageGroup: '10-12' as const }));
const parent1012Questions = [...parent79Questions].map(q => ({ ...q, ageGroup: '10-12' as const }));


export const familyDigitalQuestions = {
    '7-9': {
        student: {
            en: student79Questions,
            hi: student79Questions
        },
        parent: {
            en: parent79Questions,
            hi: parent79Questions
        }
    },
    '10-12': {
        student: {
            en: student1012Questions,
            hi: student1012Questions
        },
        parent: {
            en: parent1012Questions,
            hi: parent1012Questions
        }
    }
};

export function calculateFamilyScore(answers: { [key: number]: string }) {
    let totalScore = 0;
    Object.values(answers).forEach(answer => {
        if (answer === 'always') totalScore += 2;
        else if (answer === 'sometimes') totalScore += 1;
        else totalScore += 0;
    });
    return totalScore;
}

export function getFamilyBand(score: number, ageGroup: '7-9' | '10-12', respondent: 'student' | 'parent') {
    // Scoring Bands: Total 0-50 for 7-9 (25 items)

    if (score <= 10) {
        return {
            band: respondent === 'student' ? 'Balanced home/health/digital habits' : 'Healthy family/health balance',
            bandHi: respondent === 'student' ? 'संतुलित घर/स्वास्थ्य/डिजिटल आदतें' : 'स्वस्थ परिवार/स्वास्थ्य संतुलन',
            level: 'Low',
            levelHi: 'कम चिंता',
            color: '🟢',
            range: '0-10',
            action: 'Maintain current healthy routines',
            actionHi: 'वर्तमान स्वस्थ दिनचर्या बनाए रखें'
        };
    } else if (score <= 20) {
        return {
            band: respondent === 'student' ? 'Routine tweaks, family check-ins' : 'Wellness routines, monitor screens',
            bandHi: respondent === 'student' ? 'दिनचर्या में बदलाव, परिवार के साथ बातचीत' : 'कल्याण नित्यकर्म, स्क्रीन की निगरानी',
            level: 'Medium',
            levelHi: 'मध्यम चिंता',
            color: '🟡',
            range: '11-20',
            action: 'Review screen time and family habits',
            actionHi: 'स्क्रीन समय और पारिवारिक आदतों की समीक्षा करें'
        };
    } else {
        return {
            band: respondent === 'student' ? 'Health screening, screen limits' : 'Family counselling, pediatric check',
            bandHi: respondent === 'student' ? 'स्वास्थ्य जांच, स्क्रीन सीमाएं' : 'पारिवारिक परामर्श, बाल चिकित्सा जांच',
            level: 'High',
            levelHi: 'उच्च चिंता',
            color: '🔴',
            range: '21+',
            action: 'Consult specialist for digital wellness and health',
            actionHi: 'डिजिटल कल्याण और स्वास्थ्य के लिए विशेषज्ञ से सलाह लें'
        };
    }
}
