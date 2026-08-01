export interface EarlyChildhoodQuestion {
    id: number;
    text: string;
    textHi: string;
    ageGroup: '1-2' | '3-4' | '5';
}

export const socialEmotionalQuestions = {
    '1-2': [
        { id: 1, text: "Smiles big when sees mama-papa?", textHi: "मामा-पापा को देखकर बहुत मुस्कुराता है?", ageGroup: '1-2' },
        { id: 2, text: "Turns head when you call their name?", textHi: "जब आप नाम पुकारते हैं तो सिर घुमाता है?", ageGroup: '1-2' },
        { id: 3, text: "Likes some people more, like nani best?", textHi: "कुछ लोगों को ज्यादा पसंद करता है, जैसे नानी सबसे अच्छी?", ageGroup: '1-2' },
        { id: 4, text: "Cries when mama leaves room?", textHi: "जब माँ कमरे से बाहर जाती है तो रोता है?", ageGroup: '1-2' },
        { id: 5, text: "Loves peekaboo or pat-a-cake game?", textHi: "पीकाबू या पैट-ए-केक खेल पसंद करता है?", ageGroup: '1-2' },
        { id: 6, text: "Copies your smile or wave bye-bye?", textHi: "आपकी मुस्कान या बाय-बाय की नकल करता है?", ageGroup: '1-2' },
        { id: 7, text: "Shows happy, mad, or sad face clear?", textHi: "खुश, गुस्सा या उदास चेहरा स्पष्ट दिखाता है?", ageGroup: '1-2' },
        { id: 8, text: "Calms down with hug from you?", textHi: "आपके गले लगाने से शांत हो जाता है?", ageGroup: '1-2' },
        { id: 9, text: "Looks happy seeing baby in mirror?", textHi: "शीशे में बच्चे को देखकर खुश होता है?", ageGroup: '1-2' },
        { id: 10, text: "Claps hands when excited?", textHi: "उत्साहित होने पर ताली बजाता है?", ageGroup: '1-2' },
        { id: 11, text: "Reaches for hug from family?", textHi: "परिवार से गले मिलने के लिए हाथ बढ़ाता है?", ageGroup: '1-2' },
        { id: 12, text: "Gets shy hiding face from guests?", textHi: "मेहमानों से चेहरा छिपाकर शर्माता है?", ageGroup: '1-2' },
        { id: 13, text: "Laughs at funny faces you make?", textHi: "आपके मज़ेदार चेहरे बनाने पर हंसता है?", ageGroup: '1-2' },
        { id: 14, text: "Points to show what they want?", textHi: "जो चाहिए उसे दिखाने के लिए इशारा करता है?", ageGroup: '1-2' },
        { id: 15, text: "Stays close to you in new place?", textHi: "नई जगह पर आपके करीब रहता है?", ageGroup: '1-2' },
        { id: 16, text: "Copies brother-sister dancing?", textHi: "भाई-बहन के नाचने की नकल करता है?", ageGroup: '1-2' },
        { id: 17, text: "Shows off toy to papa proudly?", textHi: "पापा को गर्व से खिलौना दिखाता है?", ageGroup: '1-2' },
        { id: 18, text: "Settles with favorite lullaby?", textHi: "पसंदीदा लोरी सुनकर शांत हो जाता है?", ageGroup: '1-2' },
        { id: 19, text: "Watches other babies playing?", textHi: "दूसरे बच्चों को खेलते हुए देखता है?", ageGroup: '1-2' },
        { id: 20, text: "Gets happy with temple bells sound?", textHi: "मंदिर की घंटी की आवाज से खुश होता है?", ageGroup: '1-2' }
    ],
    '3-4': [
        { id: 21, text: "Plays near other kids happily?", textHi: "दूसरे बच्चों के पास खुशी से खेलता है?", ageGroup: '3-4' },
        { id: 22, text: "Takes turns in game when told?", textHi: "बताए जाने पर खेल में अपनी बारी का इंतजार करता है?", ageGroup: '3-4' },
        { id: 23, text: "Shares toys even if says no first?", textHi: "पहले ना कहने पर भी खिलौने साझा करता है?", ageGroup: '3-4' },
        { id: 24, text: "Says \"want milk\" instead of crying?", textHi: "रोने के बजाय \"दूध चाहिए\" कहता है?", ageGroup: '3-4' },
        { id: 25, text: "Worries when sister cries hurt?", textHi: "जब बहन चोट लगने पर रोती है तो चिंता करता है?", ageGroup: '3-4' },
        { id: 26, text: "Stops hitting when you say no?", textHi: "जब आप ना कहते हैं तो मारना बंद कर देता है?", ageGroup: '3-4' },
        { id: 27, text: "Says \"look mama I did it!\" proud?", textHi: "गर्व से कहता है \"देखो माँ मैंने कर दिया!\"?", ageGroup: '3-4' },
        { id: 28, text: "Goes to neighbor aunty without cry?", textHi: "बिना रोए पड़ोसी आंटी के पास जाता है?", ageGroup: '3-4' },
        { id: 29, text: "Plays simple house with doll family?", textHi: "गुड़िया परिवार के साथ घर-घर खेलता है?", ageGroup: '3-4' },
        { id: 30, text: "Invites friend to play car together?", textHi: "दोस्त को साथ में कार खेलने के लिए बुलाता है?", ageGroup: '3-4' },
        { id: 31, text: "Says please or thank you sometimes?", textHi: "कभी-कभी प्लीज या थैंक यू कहता है?", ageGroup: '3-4' },
        { id: 32, text: "Hugs to make someone feel better?", textHi: "किसी को बेहतर महसूस कराने के लिए गले लगाता है?", ageGroup: '3-4' },
        { id: 33, text: "Waits for biscuit after brother?", textHi: "भाई के बाद बिस्कुट का इंतजार करता है?", ageGroup: '3-4' },
        { id: 34, text: "Knows own favorite color or toy?", textHi: "अपना पसंदीदा रंग या खिलौना जानता है?", ageGroup: '3-4' },
        { id: 35, text: "Copies mama cooking in pretend?", textHi: "खेल में माँ के खाना पकाने की नकल करता है?", ageGroup: '3-4' },
        { id: 36, text: "Says sorry after small fight?", textHi: "छोटी लड़ाई के बाद सॉरी बोलता है?", ageGroup: '3-4' },
        { id: 37, text: "Likes Diwali dress-up with family?", textHi: "परिवार के साथ दिवाली पर तैयार होना पसंद करता है?", ageGroup: '3-4' },
        { id: 38, text: "Stops tantrum faster with talk?", textHi: "बात करने से नखरे जल्दी बंद कर देता है?", ageGroup: '3-4' },
        { id: 39, text: "Names one best friend?", textHi: "एक सबसे अच्छे दोस्त का नाम बताता है?", ageGroup: '3-4' },
        { id: 40, text: "Joins group dance at function?", textHi: "समारोह में समूह नृत्य में शामिल होता है?", ageGroup: '3-4' }
    ],
    '5': [
        { id: 41, text: "Plays team games with friends?", textHi: "दोस्तों के साथ टीम गेम खेलता है?", ageGroup: '5' },
        { id: 42, text: "Says please-thank you without tell?", textHi: "बिना कहे प्लीज-थैंक यू कहता है?", ageGroup: '5' },
        { id: 43, text: "Tells \"I feel sad\" in words?", textHi: "शब्दों में बताता है \"मैं उदास हूँ\"?", ageGroup: '5' },
        { id: 44, text: "Accepts no toy now, tries later?", textHi: "अभी खिलौना न मिलने पर मान जाता है, बाद में कोशिश करता है?", ageGroup: '5' },
        { id: 45, text: "Waits turn in group with little help?", textHi: "थोड़ी मदद के साथ समूह में अपनी बारी का इंतजार करता है?", ageGroup: '5' },
        { id: 46, text: "Says \"let me play first\" to friend?", textHi: "दोस्त से कहता है \"मुझे पहले खेलने दो\"?", ageGroup: '5' },
        { id: 47, text: "Says \"this my favorite frock\"?", textHi: "कहता है \"यह मेरी पसंदीदा फ्रॉक है\"?", ageGroup: '5' },
        { id: 48, text: "Knows friend sad from sad face?", textHi: "उदास चेहरा देखकर जानता है कि दोस्त उदास है?", ageGroup: '5' },
        { id: 49, text: "Calms down after upset with hug?", textHi: "नाराज होने के बाद गले लगाने पर शांत हो जाता है?", ageGroup: '5' },
        { id: 50, text: "Makes up after fight with words?", textHi: "लड़ाई के बाद बातों से सुलह कर लेता है?", ageGroup: '5' },
        { id: 51, text: "Leads game telling rules?", textHi: "नियम बताते हुए खेल का नेतृत्व करता है?", ageGroup: '5' },
        { id: 52, text: "Comforts hurt cousin properly?", textHi: "चोटिल चचेरे भाई/बहन को ठीक से सांत्वना देता है?", ageGroup: '5' },
        { id: 53, text: "Shares sweets fair at party?", textHi: "पार्टी में मिठाइयां ईमानदारी से बांटता है?", ageGroup: '5' },
        { id: 54, text: "Says sorry first after mistake?", textHi: "गलती के बाद पहले सॉरी बोलता है?", ageGroup: '5' },
        { id: 55, text: "Plays shopkeeper fair with money?", textHi: "पैसे के साथ दुकानदार ईमानदारी से खेलता है?", ageGroup: '5' },
        { id: 56, text: "Likes own photo vs brother photo?", textHi: "भाई की फोटो के बजाय अपनी फोटो पसंद करता है?", ageGroup: '5' },
        { id: 57, text: "Follows classroom sitting rules?", textHi: "कक्षा में बैठने के नियमों का पालन करता है?", ageGroup: '5' },
        { id: 58, text: "Asks friend feelings \"you okay?\"", textHi: "दोस्त की भावनाओं को पूछता है \"क्या तुम ठीक हो?\"?", ageGroup: '5' },
        { id: 59, text: "Stays happy losing small game?", textHi: "छोटा खेल हारने पर भी खुश रहता है?", ageGroup: '5' },
        { id: 60, text: "Invites neighbors for playdate?", textHi: "पड़ोसियों को खेलने के लिए आमंत्रित करता है?", ageGroup: '5' }
    ]
};

export function calculateSocialScore(answers: { [key: number]: string }) {
    let totalScore = 0;
    Object.values(answers).forEach(answer => {
        if (answer === 'always') totalScore += 2;
        else if (answer === 'sometimes') totalScore += 1;
        // never is 0
    });
    return totalScore;
}

export function getSocialEmotionalBand(score: number, totalQuestions: number) {
    const maxScore = totalQuestions * 2;
    const percentage = (score / maxScore) * 100;

    if (percentage >= 75) {
        return {
            band: "Social and emotional development appears age-appropriate.",
            bandHi: "सामाजिक और भावनात्मक विकास उम्र के लिए उपयुक्त प्रतीत होता है।",
            level: "Mostly Always",
            color: "🟢",
            action: "Guide parents to continue emotional labeling, routine-based security, and opportunities for peer interaction.",
            actionHi: "माता-पिता को भावनात्मक लेबलिंग, दिनचर्या-आधारित सुरक्षा और सहकर्मी बातचीत के अवसर जारी रखने के लिए मार्गदर्शन करें।"
        };
    } else if (percentage >= 50) {
        return {
            band: "Indicates developing social–emotional skills with some areas still maturing.",
            bandHi: "कुछ क्षेत्रों में अभी भी परिपक्व होने के साथ सामाजिक-भावनात्मक कौशल विकसित करने का संकेत देता है।",
            level: "Mix of Always & Sometimes",
            color: "🟡",
            action: "Encourage parents to model emotional expression, practice turn-taking, and gently coach problem-solving with peers.",
            actionHi: "माता-पिता को भावनात्मक अभिव्यक्ति का मॉडल बनाने, बारी-बारी से अभ्यास करने और साथियों के साथ समस्या-समाधान को धीरे से सिखाने के लिए प्रोत्साहित करें।"
        };
    } else if (percentage >= 25) {
        return {
            band: "Suggests mild concerns around emotional regulation, social interest, or empathy.",
            bandHi: "भावनात्मक विनियमन, सामाजिक रुचि या सहानुभूति के बारे में हल्की चिंताओं का सुझाव देता है।",
            level: "Frequent Sometimes",
            color: "🟠",
            action: "Explore temperament, family stress, screen time, and social exposure; consider parent guidance and follow-up monitoring.",
            actionHi: "स्वभाव, पारिवारिक तनाव, स्क्रीन समय और सामाजिक संपर्क का पता लगाएं; माता-पिता के मार्गदर्शन और अनुवर्ती निगरानी पर विचार करें।"
        };
    } else {
        return {
            band: "Possible significant social–emotional or neurodevelopmental concern.",
            bandHi: "संभावित महत्वपूर्ण सामाजिक-भावनात्मक या न्यूरोडेवलपमेंटल चिंता।",
            level: "Many Never",
            color: "🔴",
            action: "Consider referral for developmental pediatrician/child psychologist evaluation.",
            actionHi: "विकासात्मक बाल रोग विशेषज्ञ/बाल मनोवैज्ञानिक मूल्यांकन के लिए रेफरल पर विचार करें।"
        };
    }
}
