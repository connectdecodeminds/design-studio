export interface EarlyChildhoodQuestion {
    id: number;
    text: string;
    textHi: string;
    ageGroup: '1-2' | '3-4' | '5';
}

export const communicationQuestions = {
    '1-2': [
        { id: 1, text: "Turns when you call their name?", textHi: "जब आप उनका नाम पुकारते हैं तो मुड़ते हैं?", ageGroup: '1-2' },
        { id: 2, text: "Knows \"come here\" or \"no no\"?", textHi: "\"यहां आओ\" या \"नहीं-नहीं\" जानते हैं?", ageGroup: '1-2' },
        { id: 3, text: "Points to mama or ball when asked?", textHi: "पूछने पर मामा या गेंद की ओर इशारा करते हैं?", ageGroup: '1-2' },
        { id: 4, text: "Says mama, papa, ball, paani?", textHi: "मामा, पापा, बॉल, पानी बोलते हैं?", ageGroup: '1-2' },
        { id: 5, text: "Tries to copy your words?", textHi: "आपके शब्दों की नकल करने की कोशिश करते हैं?", ageGroup: '1-2' },
        { id: 6, text: "Points and makes sound for wants?", textHi: "इशारा करते हैं और चाहत के लिए आवाज निकालते हैं?", ageGroup: '1-2' },
        { id: 7, text: "Says \"more milk\" or \"mama up\"?", textHi: "\"और दूध\" या \"मामा ऊपर\" बोलते हैं?", ageGroup: '1-2' },
        { id: 8, text: "Does \"give nani\" without pointing?", textHi: "बिना इशारा किए \"नानी को दो\" करते हैं?", ageGroup: '1-2' },
        { id: 9, text: "Waves bye-bye and says something?", textHi: "हाथ हिलाकर बाय-बाय करते हैं और कुछ बोलते हैं?", ageGroup: '1-2' },
        { id: 10, text: "Names 2-3 home things like fan, door?", textHi: "घर की 2-3 चीजें जैसे पंखा, दरवाजा नाम बताते हैं?", ageGroup: '1-2' },
        { id: 11, text: "Makes animal sounds - cow \"maa\"?", textHi: "जानवरों की आवाज निकालते हैं - गाय \"माँ\"?", ageGroup: '1-2' },
        { id: 12, text: "Shakes head no or nods yes?", textHi: "सिर हिलाकर ना या हां करते हैं?", ageGroup: '1-2' },
        { id: 13, text: "Looks at picture book with you?", textHi: "आपके साथ तस्वीरों वाली किताब देखते हैं?", ageGroup: '1-2' },
        { id: 14, text: "Says \"hot\" for chai or \"yum\" food?", textHi: "चाय के लिए \"गर्म\" या खाने के लिए \"यम\" बोलते हैं?", ageGroup: '1-2' },
        { id: 15, text: "Copies simple song words?", textHi: "सरल गाने के शब्दों की नकल करते हैं?", ageGroup: '1-2' },
        { id: 16, text: "Points to nose, eyes when asked?", textHi: "पूछने पर नाक, आंखों की ओर इशारा करते हैं?", ageGroup: '1-2' },
        { id: 17, text: "Says \"all gone\" when food finish?", textHi: "खाना खत्म होने पर \"सब खत्म\" बोलते हैं?", ageGroup: '1-2' },
        { id: 18, text: "Understands \"quiet\" or \"clap\"?", textHi: "\"शांत\" या \"ताली\" समझते हैं?", ageGroup: '1-2' },
        { id: 19, text: "Babbles like talking on phone?", textHi: "फोन पर बात करने की तरह बड़बड़ाते हैं?", ageGroup: '1-2' },
        { id: 20, text: "Gets excited hearing name in story?", textHi: "कहानी में नाम सुनकर उत्साहित हो जाते हैं?", ageGroup: '1-2' }
    ],
    '3-4': [
        { id: 21, text: "Says \"want that ball please\"?", textHi: "कहते हैं \"कृपया वह गेंद चाहिए\"?", ageGroup: '3-4' },
        { id: 22, text: "Family understands their talk?", textHi: "परिवार उनकी बात समझता है?", ageGroup: '3-4' },
        { id: 23, text: "Asks \"where papa?\" or \"what that\"?", textHi: "पूछते हैं \"पापा कहां हैं?\" या \"वह क्या है\"?", ageGroup: '3-4' },
        { id: 24, text: "Answers \"where shoe?\" right?", textHi: "\"जूता कहां है?\" का सही जवाब देते हैं?", ageGroup: '3-4' },
        { id: 25, text: "Does \"pick toy, give mama\"?", textHi: "\"खिलौना उठाओ, मामा को दो\" करते हैं?", ageGroup: '3-4' },
        { id: 26, text: "Names dog, cow in picture?", textHi: "तस्वीर में कुत्ता, गाय का नाम बताते हैं?", ageGroup: '3-4' },
        { id: 27, text: "Sings along nursery rhymes?", textHi: "नर्सरी कविताओं के साथ गाते हैं?", ageGroup: '3-4' },
        { id: 28, text: "Says \"help me\" when stuck?", textHi: "फंसने पर \"मेरी मदद करो\" कहते हैं?", ageGroup: '3-4' },
        { id: 29, text: "Tells \"me go park yesterday\"?", textHi: "बताते हैं \"मैं कल पार्क गया था\"?", ageGroup: '3-4' },
        { id: 30, text: "Knows colors - red, blue rangoli?", textHi: "रंग जानते हैं - लाल, नीली रंगोली?", ageGroup: '3-4' },
        { id: 31, text: "Says \"my turn\" in games?", textHi: "खेलों में \"मेरी बारी\" कहते हैं?", ageGroup: '3-4' },
        { id: 32, text: "Counts \"one-two\" toys right?", textHi: "\"एक-दो\" खिलौने सही गिनते हैं?", ageGroup: '3-4' },
        { id: 33, text: "Repeats TV ad lines funny?", textHi: "टीवी विज्ञापन की लाइनें मजेदार तरीके से दोहराते हैं?", ageGroup: '3-4' },
        { id: 34, text: "Names body parts - hand, leg?", textHi: "शरीर के अंगों के नाम - हाथ, पैर बताते हैं?", ageGroup: '3-4' },
        { id: 35, text: "Asks \"why light on mama?\"", textHi: "पूछते हैं \"मामा लाइट क्यों है?\"", ageGroup: '3-4' },
        { id: 36, text: "Says \"big elephant\" vs small?", textHi: "\"बड़ा हाथी\" बनाम छोटा कहते हैं?", ageGroup: '3-4' },
        { id: 37, text: "Understands \"not now, later\"?", textHi: "\"अभी नहीं, बाद में\" समझते हैं?", ageGroup: '3-4' },
        { id: 38, text: "Talks while playing house?", textHi: "घर-घर खेलते समय बात करते हैं?", ageGroup: '3-4' },
        { id: 39, text: "Names fruits - apple, mango?", textHi: "फलों के नाम - सेब, आम बताते हैं?", ageGroup: '3-4' },
        { id: 40, text: "Joins bhajan words at home?", textHi: "घर पर भजन के शब्दों में शामिल होते हैं?", ageGroup: '3-4' }
    ],
    '5': [
        { id: 41, text: "Makes full sentences easy understand?", textHi: "आसानी से समझ आने वाले पूरे वाक्य बनाते हैं?", ageGroup: '5' },
        { id: 42, text: "Tells \"we ate laddoo at fair\"?", textHi: "बताते हैं \"हमने मेले में लड्डू खाए\"?", ageGroup: '5' },
        { id: 43, text: "Says \"big red ball\" or fast/slow?", textHi: "\"बड़ी लाल गेंद\" या तेज/धीमा कहते हैं?", ageGroup: '5' },
        { id: 44, text: "Answers \"what cat doing in pic?\"?", textHi: "जवाब देते हैं \"तस्वीर में बिल्ली क्या कर रही है?\"?", ageGroup: '5' },
        { id: 45, text: "Does \"wash hand, take plate, sit\"?", textHi: "\"हाथ धोओ, प्लेट लो, बैठो\" करते हैं?", ageGroup: '5' },
        { id: 46, text: "Says \"I scared dark\" feelings?", textHi: "\"मुझे अंधेरे से डर लगता है\" भावनाएं बताते हैं?", ageGroup: '5' },
        { id: 47, text: "Uses I, you, he right mostly?", textHi: "मैं, तुम, वह का अधिकतर सही उपयोग करते हैं?", ageGroup: '5' },
        { id: 48, text: "Strangers understand their talk?", textHi: "अजनबी उनकी बात समझते हैं?", ageGroup: '5' },
        { id: 49, text: "Says \"hello aunty\" greeting?", textHi: "\"हैलो आंटी\" अभिवादन करते हैं?", ageGroup: '5' },
        { id: 50, text: "Counts 1-10 toys correct?", textHi: "1-10 खिलौने सही गिनते हैं?", ageGroup: '5' },
        { id: 51, text: "Tells yesterday Diwali story?", textHi: "कल की दिवाली की कहानी बताते हैं?", ageGroup: '5' },
        { id: 52, text: "Asks \"how make roti mama?\"?", textHi: "पूछते हैं \"मामा रोटी कैसे बनाते हैं?\"?", ageGroup: '5' },
        { id: 53, text: "Names days - Monday, Tuesday?", textHi: "दिनों के नाम - सोमवार, मंगलवार बताते हैं?", ageGroup: '5' },
        { id: 54, text: "Says \"mine bigger than yours\"?", textHi: "कहते हैं \"मेरा तुम्हारे वाले से बड़ा है\"?", ageGroup: '5' },
        { id: 55, text: "Recites short poem from school?", textHi: "स्कूल से छोटी कविता सुनाते हैं?", ageGroup: '5' },
        { id: 56, text: "Understands jokes or riddles?", textHi: "चुटकुले या पहेलियां समझते हैं?", ageGroup: '5' },
        { id: 57, text: "Explains picture \"boy runs fast\"?", textHi: "तस्वीर समझाते हैं \"लड़का तेज दौड़ता है\"?", ageGroup: '5' },
        { id: 58, text: "Uses thank you, sorry right?", textHi: "धन्यवाद, क्षमा का सही उपयोग करते हैं?", ageGroup: '5' },
        { id: 59, text: "Talks about dreams or tomorrow?", textHi: "सपनों या कल के बारे में बात करते हैं?", ageGroup: '5' },
        { id: 60, text: "Reads simple words like \"stop\"?", textHi: "सरल शब्द जैसे \"रुको\" पढ़ते हैं?", ageGroup: '5' }
    ]
};

export function calculateCommunicationScore(answers: { [key: number]: string }) {
    let totalScore = 0;
    Object.values(answers).forEach(answer => {
        if (answer === 'always') totalScore += 2;
        else if (answer === 'sometimes') totalScore += 1;
        // never is 0
    });
    return totalScore;
}

export function getCommunicationBand(score: number, totalQuestions: number) {
    const maxScore = totalQuestions * 2;
    const percentage = (score / maxScore) * 100;

    if (percentage >= 75) {
        return {
            band: "Language development is age-appropriate.",
            bandHi: "भाषा विकास उम्र के लिए उपयुक्त है।",
            level: "Mostly Always",
            color: "🟢",
            action: "Continue providing movement-rich play and varied fine motor activities.",
            actionHi: "आंदोलन-समृद्ध खेल और विविध ठीक मोटर गतिविधियों को प्रदान करना जारी रखें।"
        };
    } else if (percentage >= 40) {
        return {
            band: "Child is developing normally but may benefit from practice.",
            bandHi: "बच्चा सामान्य रूप से विकसित हो रहा है लेकिन अभ्यास से लाभान्वित हो सकता है।",
            level: "Mostly Sometimes",
            color: "🟡",
            action: "Regular opportunities to practice motor skills through play and routines.",
            actionHi: "खेल और दिनचर्या के माध्यम से मोटर कौशल का अभ्यास करने के नियमित अवसर दें।"
        };
    } else {
        return {
            band: "Indicates potential delay in speech or language development.",
            bandHi: "भाषण या भाषा विकास में संभावित देरी का संकेत देता है।",
            level: "Mostly Never",
            color: "🔴",
            action: "Observe further and consider referral for speech therapy evaluation.",
            actionHi: "आगे निरीक्षण करें और स्पीच थेरेपी मूल्यांकन के लिए रेफरल पर विचार करें।"
        };
    }
}
