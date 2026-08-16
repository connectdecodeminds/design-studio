// Emotional and Behavioral Challenges Assessment
// Focus: Anxiety, Low Mood, Self-Esteem, Anger Regulation, Behavioral Signs
// Response scale: 0=Never, 1=Sometimes, 2=Always

export interface EmotionalQuestion {
    id: number;
    text: string;
    textHi: string;
    ageGroup: '7-9' | '10-12';
    respondent: 'student' | 'parent';
}

// Student Self-Report: Ages 7-9 (25 items)
// Instructions: "Circle the face: 😊=Never (0), 🙂=Sometimes (1), 😟=Always (2)"
const student79Questions: EmotionalQuestion[] = [
    { id: 1, text: "I feel sad for no reason.", textHi: "मुझे बिना कारण उदास महसूस होता है।", ageGroup: '7-9', respondent: 'student' },
    { id: 2, text: "I worry that my friends don't like me.", textHi: "मुझे चिंता होती है कि मेरे दोस्त मुझे पसंद नहीं करते।", ageGroup: '7-9', respondent: 'student' },
    { id: 3, text: "I get angry very fast.", textHi: "मुझे बहुत जल्दी गुस्सा आ जाता है।", ageGroup: '7-9', respondent: 'student' },
    { id: 4, text: "I feel like crying at school.", textHi: "मुझे स्कूल में रोने का मन करता है।", ageGroup: '7-9', respondent: 'student' },
    { id: 5, text: "I think I am not good at anything.", textHi: "मुझे लगता है कि मैं किसी भी चीज में अच्छा/अच्छी नहीं हूँ।", ageGroup: '7-9', respondent: 'student' },
    { id: 6, text: "I am scared of new things.", textHi: "मुझे नई चीजों से डर लगता है।", ageGroup: '7-9', respondent: 'student' },
    { id: 7, text: "I don't want to play with others.", textHi: "मैं दूसरों के साथ खेलना नहीं चाहता/चाहती।", ageGroup: '7-9', respondent: 'student' },
    { id: 8, text: "My tummy feels funny when nervous.", textHi: "घबराने पर मेरे पेट में अजीब सा लगता है।", ageGroup: '7-9', respondent: 'student' },
    { id: 9, text: "I fight with friends often.", textHi: "मैं दोस्तों से अक्सर झगड़ता/झगड़ती हूँ।", ageGroup: '7-9', respondent: 'student' },
    { id: 10, text: "I feel alone even with people.", textHi: "लोगों के साथ भी मुझे अकेला महसूस होता है।", ageGroup: '7-9', respondent: 'student' },
    { id: 11, text: "I can't stop thinking bad thoughts.", textHi: "मैं बुरे विचारों को रोक नहीं पाता/पाती।", ageGroup: '7-9', respondent: 'student' },
    { id: 12, text: "I am too shy to talk in class.", textHi: "मैं क्लास में बोलने से बहुत शर्माता/शर्माती हूँ।", ageGroup: '7-9', respondent: 'student' },
    { id: 13, text: "I get upset if I lose a game.", textHi: "अगर मैं खेल में हार जाऊं तो परेशान हो जाता/जाती हूँ।", ageGroup: '7-9', respondent: 'student' },
    { id: 14, text: "I don't like myself sometimes.", textHi: "कभी-कभी मुझे खुद से नफरत होती है।", ageGroup: '7-9', respondent: 'student' },
    { id: 15, text: "I feel tired all the time.", textHi: "मुझे हर समय थकान महसूस होती है।", ageGroup: '7-9', respondent: 'student' },
    { id: 16, text: "I am afraid of the dark or noises.", textHi: "मुझे अंधेरे या आवाजों से डर लगता है।", ageGroup: '7-9', respondent: 'student' },
    { id: 17, text: "I hit or push when mad.", textHi: "गुस्सा आने पर मैं मारता/मारती या धक्का देता/देती हूँ।", ageGroup: '7-9', respondent: 'student' },
    { id: 18, text: "I don't sleep well at night.", textHi: "मुझे रात में अच्छी नींद नहीं आती।", ageGroup: '7-9', respondent: 'student' },
    { id: 19, text: "I think everyone is better than me.", textHi: "मुझे लगता है कि सब मुझसे बेहतर हैं।", ageGroup: '7-9', respondent: 'student' },
    { id: 20, text: "I feel shaky before speaking.", textHi: "बोलने से पहले मुझे कंपकंपी महसूस होती है।", ageGroup: '7-9', respondent: 'student' },
    { id: 21, text: "I break toys when angry.", textHi: "गुस्से में मैं खिलौने तोड़ देता/देती हूँ।", ageGroup: '7-9', respondent: 'student' },
    { id: 22, text: "I don't want to go to school.", textHi: "मैं स्कूल नहीं जाना चाहता/चाहती।", ageGroup: '7-9', respondent: 'student' },
    { id: 23, text: "I feel bad about my looks.", textHi: "मुझे अपनी शक्ल से बुरा लगता है।", ageGroup: '7-9', respondent: 'student' },
    { id: 24, text: "I can't calm down after fights.", textHi: "लड़ाई के बाद मैं शांत नहीं हो पाता/पाती।", ageGroup: '7-9', respondent: 'student' },
    { id: 25, text: "I worry about bad things happening.", textHi: "मुझे बुरी चीजें होने की चिंता रहती है।", ageGroup: '7-9', respondent: 'student' },
];

// Parent Report: Ages 7-9 (25 items)
// Instructions: "0=Never, 1=Sometimes, 2=Always over last month for your child."
const parent79Questions: EmotionalQuestion[] = [
    { id: 101, text: "Seems sad or unhappy often.", textHi: "अक्सर उदास या नाखुश दिखता/दिखती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 102, text: "Worries about friendships.", textHi: "दोस्ती को लेकर चिंतित रहता/रहती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 103, text: "Quick temper outbursts.", textHi: "जल्दी गुस्सा हो जाता/जाती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 104, text: "Cries easily over small things.", textHi: "छोटी-छोटी बातों पर आसानी से रो देता/देती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 105, text: "Negative self-talk (\"I'm bad\").", textHi: "खुद के बारे में नकारात्मक बातें कहता/कहती है (\"मैं खराब हूँ\")।", ageGroup: '7-9', respondent: 'parent' },
    { id: 106, text: "Anxious about changes/routines.", textHi: "बदलाव या दिनचर्या को लेकर चिंतित रहता/रहती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 107, text: "Withdraws from playmates.", textHi: "खेलने वाले साथियों से दूर रहता/रहती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 108, text: "Stomach aches without illness.", textHi: "बिना बीमारी के पेट दर्द की शिकायत करता/करती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 109, text: "Frequent peer conflicts.", textHi: "साथियों के साथ बार-बार झगड़ा करता/करती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 110, text: "Appears lonely or isolated.", textHi: "अकेला या अलग-थलग दिखता/दिखती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 111, text: "Repetitive worry thoughts.", textHi: "बार-बार एक ही चिंता के विचार आते हैं।", ageGroup: '7-9', respondent: 'parent' },
    { id: 112, text: "Excessive shyness in groups.", textHi: "समूह में ज्यादा शर्मीला/शर्मीली रहता/रहती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 113, text: "Overreacts to losing.", textHi: "हारने पर ज्यादा प्रतिक्रिया देता/देती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 114, text: "Low self-esteem comments.", textHi: "कम आत्मसम्मान वाली टिप्पणियां करता/करती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 115, text: "Unusual fatigue/lethargy.", textHi: "असामान्य थकान या सुस्ती दिखाता/दिखाती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 116, text: "Nighttime fears.", textHi: "रात को डर लगता है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 117, text: "Physical aggression when upset.", textHi: "परेशान होने पर शारीरिक रूप से आक्रामक हो जाता/जाती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 118, text: "Sleep disturbances.", textHi: "नींद में गड़बड़ी होती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 119, text: "Compares self negatively to others.", textHi: "दूसरों से अपनी नकारात्मक तुलना करता/करती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 120, text: "Trembling/nervousness in situations.", textHi: "कुछ स्थितियों में कांपना या घबराहट दिखाता/दिखाती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 121, text: "Destructive behavior in anger.", textHi: "गुस्से में विनाशकारी व्यवहार करता/करती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 122, text: "School avoidance.", textHi: "स्कूल जाने से बचता/बचती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 123, text: "Body image concerns.", textHi: "शारीरिक रूप को लेकर चिंता करता/करती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 124, text: "Difficulty calming after tantrums.", textHi: "गुस्से के बाद शांत होने में कठिनाई होती है।", ageGroup: '7-9', respondent: 'parent' },
    { id: 125, text: "Excessive worry about dangers.", textHi: "खतरों को लेकर अत्यधिक चिंता करता/करती है।", ageGroup: '7-9', respondent: 'parent' },
];

// Student Self-Report: Ages 10-12 (27 items)
// Instructions: "Circle: Never (0), Sometimes (1), Always (2). Honest answers help you feel better!"
const student1012Questions: EmotionalQuestion[] = [
    { id: 201, text: "I feel sad or depressed most days.", textHi: "मुझे ज़्यादातर दिन उदास या अवसादित महसूस होता है।", ageGroup: '10-12', respondent: 'student' },
    { id: 202, text: "I worry too much about everything.", textHi: "मैं हर चीज़ के बारे में बहुत ज्यादा चिंता करता/करती हूँ।", ageGroup: '10-12', respondent: 'student' },
    { id: 203, text: "I get angry and stay mad for a long time.", textHi: "मुझे गुस्सा आता है और लंबे समय तक गुस्से में रहता/रहती हूँ।", ageGroup: '10-12', respondent: 'student' },
    { id: 204, text: "I don't enjoy things I used to.", textHi: "जो चीजें मुझे पहले पसंद थीं, अब उनमें मज़ा नहीं आता।", ageGroup: '10-12', respondent: 'student' },
    { id: 205, text: "I feel worthless or a failure.", textHi: "मुझे लगता है कि मैं बेकार हूँ या असफल हूँ।", ageGroup: '10-12', respondent: 'student' },
    { id: 206, text: "Panic attacks or fast heartbeat.", textHi: "मुझे पैनिक अटैक आते हैं या दिल तेज़ धड़कता है।", ageGroup: '10-12', respondent: 'student' },
    { id: 207, text: "I avoid friends or family.", textHi: "मैं दोस्तों या परिवार से बचता/बचती हूँ।", ageGroup: '10-12', respondent: 'student' },
    { id: 208, text: "Irritable with everyone.", textHi: "मैं सबके साथ चिड़चिड़ा/चिड़चिड़ी रहता/रहती हूँ।", ageGroup: '10-12', respondent: 'student' },
    { id: 209, text: "Low energy, hard to get up.", textHi: "मुझमें ऊर्जा कम है, उठना मुश्किल होता है।", ageGroup: '10-12', respondent: 'student' },
    { id: 210, text: "Self-harm thoughts (scratching, etc.).", textHi: "खुद को नुकसान पहुंचाने के विचार आते हैं (खरोंचना, आदि)।", ageGroup: '10-12', respondent: 'student' },
    { id: 211, text: "I feel hopeless about the future.", textHi: "मुझे भविष्य के बारे में निराशा महसूस होती है।", ageGroup: '10-12', respondent: 'student' },
    { id: 212, text: "Overthink mistakes for days.", textHi: "मैं गलतियों के बारे में कई दिनों तक सोचता/सोचती रहता/रहती हूँ।", ageGroup: '10-12', respondent: 'student' },
    { id: 213, text: "Social anxiety in groups.", textHi: "समूहों में सामाजिक चिंता महसूस होती है।", ageGroup: '10-12', respondent: 'student' },
    { id: 214, text: "Ashamed about family/school issues.", textHi: "परिवार या स्कूल के मुद्दों को लेकर शर्मिंदा महसूस करता/करती हूँ।", ageGroup: '10-12', respondent: 'student' },
    { id: 215, text: "Eating changes (too much/too little).", textHi: "खाने में बदलाव (बहुत ज्यादा या बहुत कम)।", ageGroup: '10-12', respondent: 'student' },
    { id: 216, text: "Nightmares or bad dreams often.", textHi: "अक्सर बुरे सपने या डरावने सपने आते हैं।", ageGroup: '10-12', respondent: 'student' },
    { id: 217, text: "Argue or fight with parents a lot.", textHi: "माता-पिता के साथ बहुत बहस या झगड़ा करता/करती हूँ।", ageGroup: '10-12', respondent: 'student' },
    { id: 218, text: "I feel different from other kids.", textHi: "मुझे लगता है कि मैं दूसरे बच्चों से अलग हूँ।", ageGroup: '10-12', respondent: 'student' },
    { id: 219, text: "Can't concentrate because I'm sad.", textHi: "उदासी की वजह से मैं ध्यान केंद्रित नहीं कर पाता/पाती।", ageGroup: '10-12', respondent: 'student' },
    { id: 220, text: "Body image makes me hate myself.", textHi: "शारीरिक रूप की वजह से मुझे खुद से नफरत होती है।", ageGroup: '10-12', respondent: 'student' },
    { id: 221, text: "Explosive anger outbursts.", textHi: "अचानक गुस्से में विस्फोट हो जाता है।", ageGroup: '10-12', respondent: 'student' },
    { id: 222, text: "I lie to avoid problems.", textHi: "मैं समस्याओं से बचने के लिए झूठ बोलता/बोलती हूँ।", ageGroup: '10-12', respondent: 'student' },
    { id: 223, text: "I feel guilty all the time.", textHi: "मुझे हर समय दोषी महसूस होता है।", ageGroup: '10-12', respondent: 'student' },
    { id: 224, text: "Suicidal thoughts (even joking).", textHi: "आत्महत्या के विचार (मजाक में भी)।", ageGroup: '10-12', respondent: 'student' },
    { id: 225, text: "Numb feelings, like nothing matters.", textHi: "सुन्न भावनाएं, जैसे कुछ भी मायने नहीं रखता।", ageGroup: '10-12', respondent: 'student' },
    { id: 226, text: "Cut off from emotions.", textHi: "भावनाओं से कटा हुआ महसूस करता/करती हूँ।", ageGroup: '10-12', respondent: 'student' },
    { id: 227, text: "Overreact to criticism.", textHi: "आलोचना पर अधिक प्रतिक्रिया देता/देती हूँ।", ageGroup: '10-12', respondent: 'student' },
];

// Parent Report: Ages 10-12 (27 items)
// Instructions: "0=Never, 1=Sometimes, 2=Always for your child last month."
const parent1012Questions: EmotionalQuestion[] = [
    { id: 301, text: "Persistent sadness/low mood.", textHi: "लगातार उदासी या कम मूड।", ageGroup: '10-12', respondent: 'parent' },
    { id: 302, text: "Excessive worrying/generalized anxiety.", textHi: "अत्यधिक चिंता या सामान्यीकृत चिंता।", ageGroup: '10-12', respondent: 'parent' },
    { id: 303, text: "Prolonged anger/resentment.", textHi: "लंबे समय तक गुस्सा या नाराजगी।", ageGroup: '10-12', respondent: 'parent' },
    { id: 304, text: "Loss of interest in activities.", textHi: "गतिविधियों में रुचि की कमी।", ageGroup: '10-12', respondent: 'parent' },
    { id: 305, text: "Poor self-worth statements.", textHi: "कम आत्म-मूल्य वाले बयान।", ageGroup: '10-12', respondent: 'parent' },
    { id: 306, text: "Physical anxiety symptoms.", textHi: "शारीरिक चिंता के लक्षण।", ageGroup: '10-12', respondent: 'parent' },
    { id: 307, text: "Social withdrawal.", textHi: "सामाजिक अलगाव।", ageGroup: '10-12', respondent: 'parent' },
    { id: 308, text: "Increased irritability.", textHi: "बढ़ी हुई चिड़चिड़ाहट।", ageGroup: '10-12', respondent: 'parent' },
    { id: 309, text: "Fatigue/lack of motivation.", textHi: "थकान या प्रेरणा की कमी।", ageGroup: '10-12', respondent: 'parent' },
    { id: 310, text: "Self-injury risk behaviors.", textHi: "स्व-चोट जोखिम व्यवहार।", ageGroup: '10-12', respondent: 'parent' },
    { id: 311, text: "Hopeless future outlook.", textHi: "भविष्य के बारे में निराशाजनक दृष्टिकोण।", ageGroup: '10-12', respondent: 'parent' },
    { id: 312, text: "Rumination on negatives.", textHi: "नकारात्मक बातों पर चिंतन।", ageGroup: '10-12', respondent: 'parent' },
    { id: 313, text: "Avoidance of social situations.", textHi: "सामाजिक स्थितियों से बचना।", ageGroup: '10-12', respondent: 'parent' },
    { id: 314, text: "Family/school shame.", textHi: "परिवार या स्कूल से संबंधित शर्म।", ageGroup: '10-12', respondent: 'parent' },
    { id: 315, text: "Appetite/sleep changes.", textHi: "भूख या नींद में बदलाव।", ageGroup: '10-12', respondent: 'parent' },
    { id: 316, text: "Frequent nightmares.", textHi: "बार-बार बुरे सपने।", ageGroup: '10-12', respondent: 'parent' },
    { id: 317, text: "Parent-child conflicts escalated.", textHi: "माता-पिता-बच्चे के बीच टकराव बढ़ गया है।", ageGroup: '10-12', respondent: 'parent' },
    { id: 318, text: "Identity confusion.", textHi: "पहचान में भ्रम।", ageGroup: '10-12', respondent: 'parent' },
    { id: 319, text: "Concentration affected by mood.", textHi: "मूड से एकाग्रता प्रभावित।", ageGroup: '10-12', respondent: 'parent' },
    { id: 320, text: "Body dissatisfaction.", textHi: "शरीर से असंतोष।", ageGroup: '10-12', respondent: 'parent' },
    { id: 321, text: "Anger control problems.", textHi: "गुस्से को नियंत्रित करने में समस्या।", ageGroup: '10-12', respondent: 'parent' },
    { id: 322, text: "Dishonesty to escape issues.", textHi: "समस्याओं से बचने के लिए बेईमानी।", ageGroup: '10-12', respondent: 'parent' },
    { id: 323, text: "Chronic guilt feelings.", textHi: "लगातार दोषी भावनाएं।", ageGroup: '10-12', respondent: 'parent' },
    { id: 324, text: "Suicidality risk (statements/behavior).", textHi: "आत्महत्या का जोखिम (बयान या व्यवहार)।", ageGroup: '10-12', respondent: 'parent' },
    { id: 325, text: "Emotional numbness.", textHi: "भावनात्मक सुन्नता।", ageGroup: '10-12', respondent: 'parent' },
    { id: 326, text: "Alexithymia (can't name feelings).", textHi: "भावनाओं को नाम नहीं दे पाना।", ageGroup: '10-12', respondent: 'parent' },
    { id: 327, text: "Hypersensitive to feedback.", textHi: "प्रतिक्रिया के प्रति अत्यधिक संवेदनशील।", ageGroup: '10-12', respondent: 'parent' },
];

// Export questions organized by age group and respondent
export const emotionalBehavioralQuestions = {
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
export function calculateEmotionalScore(answers: { [key: number]: string }) {
    let totalScore = 0;

    Object.values(answers).forEach(answer => {
        if (answer === 'always') totalScore += 2;
        else if (answer === 'sometimes') totalScore += 1;
        else totalScore += 0; // never
    });

    return totalScore;
}

// Band calculation based on age group and respondent
export function getEmotionalBand(score: number, ageGroup: '7-9' | '10-12', respondent: 'student' | 'parent') {
    if (ageGroup === '7-9') {
        // Total 0-50 for both student and parent
        if (score <= 10) {
            return {
                band: respondent === 'student' ? 'Healthy emotions, good coping' : 'Stable emotional health',
                bandHi: respondent === 'student' ? 'स्वस्थ भावनाएं, अच्छी तरीके से निपटना' : 'स्थिर भावनात्मक स्वास्थ्य',
                level: 'Low',
                levelHi: 'कम चिंता',
                color: '🟢',
                range: '0-10',
                action: respondent === 'student' ? 'Continue positive reinforcement' : 'Maintain current support',
                actionHi: respondent === 'student' ? 'सकारात्मक प्रोत्साहन जारी रखें' : 'वर्तमान सहायता बनाए रखें'
            };
        } else if (score <= 20) {
            return {
                band: respondent === 'student' ? 'Some ups/downs, teach simple calm-down tricks' : 'Monitor moods, build emotional vocabulary',
                bandHi: respondent === 'student' ? 'कुछ उतार-चढ़ाव, शांत होने के आसान तरीके सिखाएं' : 'मूड पर नजर रखें, भावनात्मक शब्दावली बनाएं',
                level: 'Medium',
                levelHi: 'मध्यम चिंता',
                color: '🟡',
                range: '11-20',
                action: 'Emotion coaching and coping skills training',
                actionHi: 'भावना कोचिंग और निपटने के कौशल की ट्रेनिंग'
            };
        } else {
            return {
                band: respondent === 'student' ? 'Needs regular check-ins, emotion coaching' : 'Professional screening recommended',
                bandHi: respondent === 'student' ? 'नियमित जांच की आवश्यकता, भावना कोचिंग' : 'पेशेवर जांच की सिफारिश',
                level: 'High',
                levelHi: 'उच्च चिंता',
                color: '🔴',
                range: '21+',
                action: 'Urgent referral to child psychologist',
                actionHi: 'बाल मनोवैज्ञानिक के पास तत्काल रेफरल'
            };
        }
    } else {
        // Ages 10-12: Total 0-54 for both student and parent
        if (score <= 13) {
            return {
                band: respondent === 'student' ? 'Good emotional balance' : 'Resilient emotional profile',
                bandHi: respondent === 'student' ? 'अच्छा भावनात्मक संतुलन' : 'लचीली भावनात्मक प्रोफ़ाइल',
                level: 'Low',
                levelHi: 'कम चिंता',
                color: '🟢',
                range: '0-13',
                action: 'Encourage healthy habits',
                actionHi: 'स्वस्थ आदतों को प्रोत्साहित करें'
            };
        } else if (score <= 27) {
            return {
                band: respondent === 'student' ? 'Stress management tools helpful' : 'Family-based emotion skills training',
                bandHi: respondent === 'student' ? 'तनाव प्रबंधन उपकरण मददगार' : 'परिवार-आधारित भावना कौशल प्रशिक्षण',
                level: 'Medium',
                levelHi: 'मध्यम चिंता',
                color: '🟡',
                range: '14-27',
                action: 'Individual counselling sessions recommended',
                actionHi: 'व्यक्तिगत परामर्श सत्र की सिफारिश'
            };
        } else {
            return {
                band: respondent === 'student' ? 'Urgent counselling support needed' : 'Refer to child psychologist immediately',
                bandHi: respondent === 'student' ? 'तत्काल परामर्श सहायता की आवश्यकता' : 'तुरंत बाल मनोवैज्ञानिक के पास भेजें',
                level: 'High',
                levelHi: 'उच्च चिंता',
                color: '🔴',
                range: '28+',
                action: 'URGENT: Professional mental health evaluation',
                actionHi: 'तत्काल: पेशेवर मानसिक स्वास्थ्य मूल्यांकन'
            };
        }
    }
}
