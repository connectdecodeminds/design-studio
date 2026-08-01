// Academic Stress and Study Habits Assessment
// Focus: Test Anxiety, Homework Stress, Study Skills, Academic Performance
// Response scale: 0=Never, 1=Sometimes, 2=Always/Often

export interface AcademicQuestion {
    id: number;
    text: string;
    textHi: string;
    ageGroup: '7-9' | '10-12';
    respondent: 'student' | 'parent';
}

// Student Self-Report: Ages 7-9 (25 items)
// Instructions: "Circle the face: 😊=Never (0), 🙂=Sometimes (1), 😟=Always (2). No right or wrong!"
const student79Questions: AcademicQuestion[] = [
    { id: 1, text: "I feel scared before tests or exams.", textHi: "मुझे टेस्ट या परीक्षा से पहले डर लगता है।", ageGroup: '7-9', respondent: 'student' },
    { id: 2, text: "My tummy hurts when I think about homework.", textHi: "होमवर्क के बारे में सोचकर मेरे पेट में दर्द होता है।", ageGroup: '7-9', respondent: 'student' },
    { id: 3, text: "I forget what the teacher says in class.", textHi: "मैं क्लास में टीचर की कही बातें भूल जाता/जाती हूँ।", ageGroup: '7-9', respondent: 'student' },
    { id: 4, text: "Homework takes me a very long time.", textHi: "मुझे होमवर्क करने में बहुत समय लगता है।", ageGroup: '7-9', respondent: 'student' },
    { id: 5, text: "I cry or get angry when studying is hard.", textHi: "जब पढ़ाई मुश्किल लगती है तो मैं रोने लगता/लगती हूँ या गुस्सा हो जाता/जाती हूँ।", ageGroup: '7-9', respondent: 'student' },
    { id: 6, text: "I don't like going to school because of studies.", textHi: "मुझे पढ़ाई की वजह से स्कूल जाना पसंद नहीं है।", ageGroup: '7-9', respondent: 'student' },
    { id: 7, text: "My friends finish work faster than me.", textHi: "मेरे दोस्त मुझसे जल्दी काम खत्म कर लेते हैं।", ageGroup: '7-9', respondent: 'student' },
    { id: 8, text: "I mix up letters or numbers when writing.", textHi: "लिखते समय मैं अक्षरों या नंबरों को मिला देता/देती हूँ।", ageGroup: '7-9', respondent: 'student' },
    { id: 9, text: "I feel tired after just a little study.", textHi: "थोड़ी देर पढ़ाई करने के बाद ही मुझे थकान महसूस होती है।", ageGroup: '7-9', respondent: 'student' },
    { id: 10, text: "Parents get upset if my marks are low.", textHi: "अगर मेरे नंबर कम आते हैं तो मम्मी-पापा नाराज हो जाते हैं।", ageGroup: '7-9', respondent: 'student' },
    { id: 11, text: "I can't sit still during class or homework.", textHi: "मैं क्लास या होमवर्क के दौरान एक जगह टिक कर नहीं बैठ पाता/पाती।", ageGroup: '7-9', respondent: 'student' },
    { id: 12, text: "Math makes me feel worried or confused.", textHi: "गणित (Maths) से मुझे घबराहट या उलझन होती है।", ageGroup: '7-9', respondent: 'student' },
    { id: 13, text: "I don't understand stories or books we read.", textHi: "मुझे किताबों की कहानियां समझ में नहीं आतीं।", ageGroup: '7-9', respondent: 'student' },
    { id: 14, text: "I need help every time with school bag work.", textHi: "मुझे स्कूल बैग तैयार करने में हर बार मदद चाहिए होती है।", ageGroup: '7-9', respondent: 'student' },
    { id: 15, text: "I think \"I am not good at studies.\"", textHi: "मुझे लगता है कि \"मैं पढ़ाई में अच्छा/अच्छी नहीं हूँ।\"", ageGroup: '7-9', respondent: 'student' },
    { id: 16, text: "School tests make me lose sleep.", textHi: "स्कूल के टेस्ट की वजह से मुझे नींद नहीं आती।", ageGroup: '7-9', respondent: 'student' },
    { id: 17, text: "I copy from friends to finish fast.", textHi: "मैं जल्दी काम खत्म करने के लिए दोस्तों से कॉपी करता/करती हूँ।", ageGroup: '7-9', respondent: 'student' },
    { id: 18, text: "My head hurts from too much thinking.", textHi: "ज़्यादा सोचने से मेरे सिर में दर्द होता है।", ageGroup: '7-9', respondent: 'student' },
    { id: 19, text: "I don't want to talk about school at home.", textHi: "मैं घर पर स्कूल की बातें नहीं करना चाहता/चाहती।", ageGroup: '7-9', respondent: 'student' },
    { id: 20, text: "English words are too hard for me.", textHi: "अंग्रेजी के शब्द मेरे लिए बहुत कठिन हैं।", ageGroup: '7-9', respondent: 'student' },
    { id: 21, text: "I feel bad if teacher says my name.", textHi: "अगर टीचर मेरा नाम लेते हैं तो मुझे बुरा लगता है।", ageGroup: '7-9', respondent: 'student' },
    { id: 22, text: "Study time feels never-ending.", textHi: "पढ़ाई का समय कभी खत्म नहीं होता लगता है।", ageGroup: '7-9', respondent: 'student' },
    { id: 23, text: "I fight with brother/sister over books.", textHi: "किताबों को लेकर मेरा भाई-बहनों से झगड़ा होता है।", ageGroup: '7-9', respondent: 'student' },
    { id: 24, text: "I hide my bad test paper.", textHi: "मैं अपने खराब टेस्ट पेपर को छुपा लेता/लेती हूँ।", ageGroup: '7-9', respondent: 'student' },
    { id: 25, text: "I wish school had no homework days.", textHi: "काश स्कूल में कोई होमवर्क न मिलता।", ageGroup: '7-9', respondent: 'student' },
];

// Parent Report: Ages 7-9 (25 items)
// Instructions: "Rate 0=Never, 1=Sometimes, 2=Always. Think about last month."
const parent79Questions: AcademicQuestion[] = [
    { id: 101, text: "The child seems scared before tests.", textHi: "बच्चा टेस्ट से पहले डरा हुआ लगता है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 102, text: "Complains of stomach ache on school days.", textHi: "स्कूल के दिनों में पेट दर्द की शिकायत करता है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 103, text: "Forgets instructions or classroom lessons.", textHi: "निर्देश (Instructions) या क्लास के पाठ भूल जाता है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 104, text: "Struggles to complete homework independently.", textHi: "अकेले होमवर्क पूरा करने में संघर्ष करता है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 105, text: "Gets upset or cries during study time.", textHi: "पढ़ाई के समय दुखी हो जाता है या रोने लगता है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 106, text: "Avoids school citing study worries.", textHi: "पढ़ाई की चिंता बताकर स्कूल जाने से बचता है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 107, text: "Compares self negatively to classmates.", textHi: "अपनी तुलना क्लास के बच्चों से नकारात्मक रूप से करता है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 108, text: "Makes frequent errors in reading/writing/math.", textHi: "पढ़ने/लिखने/गणित में बार-बार गलतियाँ करता है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 109, text: "Tires quickly during study sessions.", textHi: "पढ़ाई के दौरान जल्दी थक जाता है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 110, text: "Fears parental disappointment over marks.", textHi: "नंबर कम आने पर माता-पिता की नाराजगी से डरता है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 111, text: "Fidgets or can't focus on tasks.", textHi: "काम करते समय चंचल रहता है या ध्यान नहीं लगा पाता।", ageGroup: '7-9', respondent: 'parent' },
    { id: 112, text: "Shows anxiety specifically with math.", textHi: "खासकर गणित को लेकर घबराहट दिखाता है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 113, text: "Has trouble grasping reading comprehension.", textHi: "पढ़कर समझने (Comprehension) में परेशानी होती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 114, text: "Needs constant supervision for schoolwork.", textHi: "स्कूल के काम के लिए लगातार देखरेख की जरूरत होती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 115, text: "Says negative things about own abilities.", textHi: "अपनी क्षमताओं के बारे में नकारात्मक बातें कहता है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 116, text: "Has trouble sleeping before exams.", textHi: "परीक्षा से पहले सोने में परेशानी होती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 117, text: "Copies work from others frequently.", textHi: "अक्सर दूसरों का काम कॉपी करता है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 118, text: "Reports headaches from studying.", textHi: "पढ़ाई से सिरदर्द की शिकायत करता है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 119, text: "Shuts down when discussing school.", textHi: "स्कूल की बात करने पर चुप हो जाता है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 120, text: "Struggles with English language tasks.", textHi: "अंग्रेजी भाषा के कार्यों में संघर्ष करता है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 121, text: "Feels anxious when teacher attention is on them.", textHi: "जब टीचर का ध्यान उस पर होता है तो घबरा जाता है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 122, text: "Protests against long study periods.", textHi: "लंबे समय तक पढ़ाई का विरोध करता है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 123, text: "Argues over study materials at home.", textHi: "घर पर पढ़ाई की चीजों को लेकर बहस करता है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 124, text: "Hides poor performance from family.", textHi: "खराब प्रदर्शन को परिवार से छुपाता है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 125, text: "Wishes to skip homework altogether.", textHi: "होमवर्क को पूरी तरह छोड़ना चाहता है।", ageGroup: '7-9', respondent: 'parent' },
];

// Student Self-Report: Ages 10-12 (28 items)
// Instructions: "Circle: Never (0), Sometimes (1), Often (2). Be honest!"
const student1012Questions: AcademicQuestion[] = [
    { id: 201, text: "I worry a lot about exam results.", textHi: "मैं परीक्षा के नतीजों को लेकर बहुत चिंता करता/करती हूँ।", ageGroup: '10-12', respondent: 'student' },
    { id: 202, text: "My heart beats fast before tests.", textHi: "टेस्ट से पहले मेरा दिल जोर से धड़कता है।", ageGroup: '10-12', respondent: 'student' },
    { id: 203, text: "Homework pile-up stresses me out.", textHi: "होमवर्क का बोझ मुझे तनाव देता है।", ageGroup: '10-12', respondent: 'student' },
    { id: 204, text: "I can't concentrate in noisy classes.", textHi: "शोर वाली क्लास में मैं ध्यान नहीं लगा पाता/पाती।", ageGroup: '10-12', respondent: 'student' },
    { id: 205, text: "Low marks make me feel like a failure.", textHi: "कम नंबर आने पर मुझे लगता है कि मैं असफल (Failure) हूँ।", ageGroup: '10-12', respondent: 'student' },
    { id: 206, text: "Pressure from tuition/classes is too much.", textHi: "ट्यूशन/क्लास का दबाव बहुत ज्यादा है।", ageGroup: '10-12', respondent: 'student' },
    { id: 207, text: "I compare my scores with friends daily.", textHi: "मैं रोज अपने नंबरों की तुलना दोस्तों से करता/करती हूँ।", ageGroup: '10-12', respondent: 'student' },
    { id: 208, text: "Procrastinate starting tough subjects.", textHi: "मुश्किल विषयों को शुरू करने में टालमटोल करता/करती हूँ।", ageGroup: '10-12', respondent: 'student' },
    { id: 209, text: "I feel guilty if I play instead of study.", textHi: "पढ़ाई छोड़कर खेलने पर मुझे दोषी (Guilty) महसूस होता है।", ageGroup: '10-12', respondent: 'student' },
    { id: 210, text: "My parents argue about my study time.", textHi: "माता-पिता मेरे पढ़ाई के समय को लेकर बहस करते हैं।", ageGroup: '10-12', respondent: 'student' },
    { id: 211, text: "I blank out during important questions.", textHi: "महत्वपूर्ण सवालों के दौरान मेरा दिमाग खाली हो जाता है।", ageGroup: '10-12', respondent: 'student' },
    { id: 212, text: "Math/science problems frustrate me.", textHi: "गणित/विज्ञान के सवाल मुझे परेशान करते हैं।", ageGroup: '10-12', respondent: 'student' },
    { id: 213, text: "Writing essays feels overwhelming.", textHi: "निबंध (Essays) लिखना मुझे बहुत भारी लगता है।", ageGroup: '10-12', respondent: 'student' },
    { id: 214, text: "Time management for subjects is hard.", textHi: "विषयों के लिए समय का प्रबंधन (Time Management) करना कठिन है।", ageGroup: '10-12', respondent: 'student' },
    { id: 215, text: "I doubt my intelligence often.", textHi: "मैं अक्सर अपनी बुद्धिमत्ता (Intelligence) पर शक करता/करती हूँ।", ageGroup: '10-12', respondent: 'student' },
    { id: 216, text: "Late-night study affects my sleep.", textHi: "देर रात पढ़ाई करने से मेरी नींद खराब होती है।", ageGroup: '10-12', respondent: 'student' },
    { id: 217, text: "Cheat or guess in tests sometimes.", textHi: "कभी-कभी टेस्ट में नकल या तुक्का लगाता/लगाती हूँ।", ageGroup: '10-12', respondent: 'student' },
    { id: 218, text: "Headaches or tiredness from screens/books.", textHi: "किताबों/स्क्रीन से सिरदर्द या थकान होती है।", ageGroup: '10-12', respondent: 'student' },
    { id: 219, text: "Avoid talking about weak subjects.", textHi: "कमजोर विषयों के बारे में बात करने से बचता/बचती हूँ।", ageGroup: '10-12', respondent: 'student' },
    { id: 220, text: "English grammar/vocab is a big challenge.", textHi: "अंग्रेजी व्याकरण/शब्दावली एक बड़ी चुनौती है।", ageGroup: '10-12', respondent: 'student' },
    { id: 221, text: "Teacher feedback upsets me for days.", textHi: "टीचर की टिप्पणी मुझे कई दिनों तक परेशान करती है।", ageGroup: '10-12', respondent: 'student' },
    { id: 222, text: "Study schedules don't work for me.", textHi: "पढ़ाई का टाइम-टेबल मेरे लिए काम नहीं करता।", ageGroup: '10-12', respondent: 'student' },
    { id: 223, text: "Siblings distract my focus.", textHi: "भाई-बहन मेरा ध्यान भटकाते हैं।", ageGroup: '10-12', respondent: 'student' },
    { id: 224, text: "Hide report cards from family.", textHi: "मैं अपनी रिपोर्ट कार्ड परिवार से छुपाता/छुपाती हूँ।", ageGroup: '10-12', respondent: 'student' },
    { id: 225, text: "Wish for less competition in class.", textHi: "काश क्लास में कम प्रतिस्पर्धा (Competition) होती।", ageGroup: '10-12', respondent: 'student' },
    { id: 226, text: "Group studies make me nervous.", textHi: "ग्रुप में पढ़ाई करने से मुझे घबराहट होती है।", ageGroup: '10-12', respondent: 'student' },
    { id: 227, text: "Online classes bore or confuse me.", textHi: "ऑनलाइन क्लास मुझे बोर या भ्रमित (Confuse) करती हैं।", ageGroup: '10-12', respondent: 'student' },
    { id: 228, text: "Feel burned out by end of term.", textHi: "टर्म के अंत तक मैं बहुत थका हुआ महसूस करता/करती हूँ।", ageGroup: '10-12', respondent: 'student' },
];

// Parent Report: Ages 10-12 (28 items)
// Instructions: "0=Never, 1=Sometimes, 2=Always for last month."
const parent1012Questions: AcademicQuestion[] = [
    { id: 301, text: "Excessive worry about upcoming exams.", textHi: "आने वाली परीक्षाओं को लेकर अत्यधिक चिंता।", ageGroup: '10-12', respondent: 'parent' },
    { id: 302, text: "Physical signs of test anxiety (fast heartbeat).", textHi: "टेस्ट चिंता के शारीरिक संकेत (तेज़ दिल की धड़कन)।", ageGroup: '10-12', respondent: 'parent' },
    { id: 303, text: "Overwhelmed by homework volume.", textHi: "होमवर्क की मात्रा से अभिभूत।", ageGroup: '10-12', respondent: 'parent' },
    { id: 304, text: "Distracted easily in learning environments.", textHi: "सीखने के माहौल में आसानी से ध्यान भटक जाता है।", ageGroup: '10-12', respondent: 'parent' },
    { id: 305, text: "Takes low marks personally as failure.", textHi: "कम नंबरों को व्यक्तिगत असफलता के रूप में लेता है।", ageGroup: '10-12', respondent: 'parent' },
    { id: 306, text: "Complaints about extra tuition burden.", textHi: "अतिरिक्त ट्यूशन के बोझ की शिकायत।", ageGroup: '10-12', respondent: 'parent' },
    { id: 307, text: "Frequently compared to peers' performance.", textHi: "अक्सर साथियों के प्रदर्शन से तुलना करता है।", ageGroup: '10-12', respondent: 'parent' },
    { id: 308, text: "Delays starting challenging assignments.", textHi: "चुनौतीपूर्ण असाइनमेंट शुरू करने में देरी करता है।", ageGroup: '10-12', respondent: 'parent' },
    { id: 309, text: "Guilt over leisure vs study balance.", textHi: "मनोरंजन और पढ़ाई के संतुलन पर दोष।", ageGroup: '10-12', respondent: 'parent' },
    { id: 310, text: "Family conflicts around academics.", textHi: "शिक्षा को लेकर पारिवारिक संघर्ष।", ageGroup: '10-12', respondent: 'parent' },
    { id: 311, text: "Forgets content under exam pressure.", textHi: "परीक्षा के दबाव में सामग्री भूल जाता है।", ageGroup: '10-12', respondent: 'parent' },
    { id: 312, text: "Specific aversion to math/science.", textHi: "गणित/विज्ञान के प्रति विशिष्ट अरुचि।", ageGroup: '10-12', respondent: 'parent' },
    { id: 313, text: "Difficulty organizing written work.", textHi: "लिखित कार्य को व्यवस्थित करने में कठिनाई।", ageGroup: '10-12', respondent: 'parent' },
    { id: 314, text: "Poor planning across multiple subjects.", textHi: "कई विषयों में खराब योजना।", ageGroup: '10-12', respondent: 'parent' },
    { id: 315, text: "Low self-belief in academic potential.", textHi: "शैक्षणिक क्षमता में कम आत्म-विश्वास।", ageGroup: '10-12', respondent: 'parent' },
    { id: 316, text: "Sleep disrupted by study worries.", textHi: "पढ़ाई की चिंताओं से नींद खराब।", ageGroup: '10-12', respondent: 'parent' },
    { id: 317, text: "Tempted to cheat under pressure.", textHi: "दबाव में धोखा देने के लिए ललचाया जाता है।", ageGroup: '10-12', respondent: 'parent' },
    { id: 318, text: "Frequent fatigue from academic load.", textHi: "शैक्षणिक बोझ से बार-बार थकान।", ageGroup: '10-12', respondent: 'parent' },
    { id: 319, text: "Reluctant to discuss struggles.", textHi: "संघर्षों पर चर्चा करने में अनिच्छुक।", ageGroup: '10-12', respondent: 'parent' },
    { id: 320, text: "Persistent issues with language skills.", textHi: "भाषा कौशल के साथ लगातार समस्याएं।", ageGroup: '10-12', respondent: 'parent' },
    { id: 321, text: "Overreacts to teacher criticism.", textHi: "टीचर की आलोचना पर अधिक प्रतिक्रिया देता है।", ageGroup: '10-12', respondent: 'parent' },
    { id: 322, text: "Rejects structured study routines.", textHi: "संरचित अध्ययन दिनचर्या को अस्वीकार करता है।", ageGroup: '10-12', respondent: 'parent' },
    { id: 323, text: "Home distractions from siblings.", textHi: "भाई-बहनों से घर पर ध्यान भटकाव।", ageGroup: '10-12', respondent: 'parent' },
    { id: 324, text: "Conceals academic setbacks.", textHi: "शैक्षणिक असफलताओं को छुपाता है।", ageGroup: '10-12', respondent: 'parent' },
    { id: 325, text: "Resents competitive school atmosphere.", textHi: "प्रतिस्पर्धी स्कूल वातावरण से नाराज।", ageGroup: '10-12', respondent: 'parent' },
    { id: 326, text: "Anxious in group learning settings.", textHi: "समूह शिक्षण सेटिंग्स में चिंतित।", ageGroup: '10-12', respondent: 'parent' },
    { id: 327, text: "Disengages during digital classes.", textHi: "डिजिटल क्लासों के दौरान असंलग्न।", ageGroup: '10-12', respondent: 'parent' },
    { id: 328, text: "Shows signs of academic exhaustion.", textHi: "शैक्षणिक थकान के संकेत दिखाता है।", ageGroup: '10-12', respondent: 'parent' },
];

// Export questions organized by age group and respondent
export const academicStressQuestions = {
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

// Scoring function
export function calculateAcademicScore(answers: { [key: number]: string }) {
    let totalScore = 0;

    Object.values(answers).forEach(answer => {
        if (answer === 'always' || answer === 'often') totalScore += 2;
        else if (answer === 'sometimes') totalScore += 1;
        else totalScore += 0; // never
    });

    return totalScore;
}

// Band calculation based on age group
export function getAcademicBand(score: number, ageGroup: '7-9' | '10-12') {
    if (ageGroup === '7-9') {
        // Total 0-50
        if (score <= 10) {
            return {
                band: 'Strong study habits',
                bandHi: 'मजबूत अध्ययन आदतें',
                level: 'Low',
                levelHi: 'कम चिंता',
                color: '🟢',
                range: '0-10',
                action: 'Continue positive reinforcement and maintain current support',
                actionHi: 'सकारात्मक प्रोत्साहन जारी रखें और वर्तमान सहायता बनाए रखें'
            };
        } else if (score <= 20) {
            return {
                band: 'Building support needed',
                bandHi: 'सहायता की आवश्यकता',
                level: 'Medium',
                levelHi: 'मध्यम चिंता',
                color: '🟡',
                range: '11-20',
                action: 'Implement study skills training and stress management techniques',
                actionHi: 'अध्ययन कौशल प्रशिक्षण और तनाव प्रबंधन तकनीकों को लागू करें'
            };
        } else {
            return {
                band: 'Targeted interventions required',
                bandHi: 'लक्षित हस्तक्षेप की आवश्यकता',
                level: 'High',
                levelHi: 'उच्च चिंता',
                color: '🔴',
                range: '21+',
                action: 'Immediate academic counselling and individualized support plan',
                actionHi: 'तत्काल शैक्षणिक परामर्श और व्यक्तिगत सहायता योजना'
            };
        }
    } else {
        // Ages 10-12: Total 0-56
        if (score <= 14) {
            return {
                band: 'Resilient academic profile',
                bandHi: 'लचीली शैक्षणिक प्रोफ़ाइल',
                level: 'Low',
                levelHi: 'कम चिंता',
                color: '🟢',
                range: '0-14',
                action: 'Maintain healthy study patterns and celebrate achievements',
                actionHi: 'स्वस्थ अध्ययन पैटर्न बनाए रखें और उपलब्धियों का जश्न मनाएं'
            };
        } else if (score <= 28) {
            return {
                band: 'Monitor and support',
                bandHi: 'निगरानी और सहायता',
                level: 'Medium',
                levelHi: 'मध्यम चिंता',
                color: '🟡',
                range: '15-28',
                action: 'Regular check-ins, time management coaching, and subject-specific help',
                actionHi: 'नियमित जांच, समय प्रबंधन कोचिंग, और विषय-विशिष्ट सहायता'
            };
        } else {
            return {
                band: 'Counselling focus essential',
                bandHi: 'परामर्श केंद्रित आवश्यक',
                level: 'High',
                levelHi: 'उच्च चिंता',
                color: '🔴',
                range: '29+',
                action: 'URGENT: Comprehensive academic and emotional support program',
                actionHi: 'तत्काल: व्यापक शैक्षणिक और भावनात्मक सहायता कार्यक्रम'
            };
        }
    }
}
