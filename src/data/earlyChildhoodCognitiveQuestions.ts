export interface EarlyChildhoodQuestion {
    id: number;
    text: string;
    textHi: string;
    ageGroup: '1-2' | '3-4' | '5';
}

export const cognitiveBehavioralQuestions = {
    '1-2': [
        { id: 1, text: "Knows family like mama, papa by name?", textHi: "परिवार को नाम से जानता है जैसे मामा, पापा?", ageGroup: '1-2' },
        { id: 2, text: "Does what you say, like \"give ball\"?", textHi: "जो आप कहते हैं वह करता है, जैसे \"गेंद दो\"?", ageGroup: '1-2' },
        { id: 3, text: "Looks for hidden toy under cloth?", textHi: "कपड़े के नीचे छिपा हुआ खिलौना ढूंढता है?", ageGroup: '1-2' },
        { id: 4, text: "Copies you clapping or waving bye?", textHi: "आपकी नकल करते हुए ताली बजाता है या बाय करता है?", ageGroup: '1-2' },
        { id: 5, text: "Touches and looks at new things curiously?", textHi: "नई चीजों को जिज्ञासा से छूता और देखता है?", ageGroup: '1-2' },
        { id: 6, text: "Points to picture when you ask \"where doggy\"?", textHi: "जब आप पूछते हैं \"कुत्ता कहाँ है\" तो तस्वीर की ओर इशारा करता है?", ageGroup: '1-2' },
        { id: 7, text: "Knows daily routine like eat time, sleep time?", textHi: "दैनिक दिनचर्या जैसे खाने का समय, सोने का समय जानता है?", ageGroup: '1-2' },
        { id: 8, text: "Uses spoon to mouth or phone to ear right?", textHi: "चम्मच को मुंह तक या फोन को कान तक सही तरीके से ले जाता है?", ageGroup: '1-2' },
        { id: 9, text: "Finds toy you hide behind cup?", textHi: "कप के पीछे छिपाए गए खिलौने को ढूंढता है?", ageGroup: '1-2' },
        { id: 10, text: "Says simple words like \"ball\" or \"milk\"?", textHi: "सरल शब्द जैसे \"गेंद\" या \"दूध\" बोलता है?", ageGroup: '1-2' },
        { id: 11, text: "Points to body parts like nose when asked?", textHi: "पूछने पर नाक जैसे शरीर के अंगों की ओर इशारा करता है?", ageGroup: '1-2' },
        { id: 12, text: "Bangs spoon on plate to make sound like you?", textHi: "आपकी तरह आवाज करने के लिए चम्मच को प्लेट पर मारता है?", ageGroup: '1-2' },
        { id: 13, text: "Looks at book pictures and smiles?", textHi: "किताब की तस्वीरों को देखकर मुस्कुराता है?", ageGroup: '1-2' },
        { id: 14, text: "Puts shapes in simple sorter toy?", textHi: "सरल सॉर्टर खिलौने में आकार डालता है?", ageGroup: '1-2' },
        { id: 15, text: "Knows hot/cold like \"hot chai no touch\"?", textHi: "गर्म/ठंडा जानता है जैसे \"गर्म चाय मत छुओ\"?", ageGroup: '1-2' },
        { id: 16, text: "Plays peek-a-boo game happily?", textHi: "लुक-छिपी का खेल खुशी से खेलता है?", ageGroup: '1-2' },
        { id: 17, text: "Stays calm with favorite blanket or toy?", textHi: "पसंदीदा कंबल या खिलौने के साथ शांत रहता है?", ageGroup: '1-2' },
        { id: 18, text: "Copies animal sounds like cow \"maa\"?", textHi: "गाय की तरह जानवरों की आवाज \"माँ\" की नकल करता है?", ageGroup: '1-2' },
        { id: 19, text: "Shares toy for short time with brother?", textHi: "भाई के साथ थोड़े समय के लिए खिलौना साझा करता है?", ageGroup: '1-2' },
        { id: 20, text: "Gets excited seeing familiar park or temple?", textHi: "परिचित पार्क या मंदिर देखकर उत्साहित हो जाता है?", ageGroup: '1-2' }
    ],
    '3-4': [
        { id: 21, text: "Follows two things like \"pick toy, give me\"?", textHi: "दो निर्देशों का पालन करता है जैसे \"खिलौना उठाओ, मुझे दो\"?", ageGroup: '3-4' },
        { id: 22, text: "Pretends to cook roti or feed doll?", textHi: "रोटी पकाने या गुड़िया को खिलाने का नाटक करता है?", ageGroup: '3-4' },
        { id: 23, text: "Sorts toys by color like all red together?", textHi: "रंग के अनुसार खिलौनों को छांटता है जैसे सभी लाल एक साथ?", ageGroup: '3-4' },
        { id: 24, text: "Gets toy from shelf using stool smartly?", textHi: "स्टूल का उपयोग करके शेल्फ से खिलौना समझदारी से निकालता है?", ageGroup: '3-4' },
        { id: 25, text: "Remembers yesterday's park visit?", textHi: "कल की पार्क यात्रा याद रखता है?", ageGroup: '3-4' },
        { id: 26, text: "Asks \"why sky blue mama?\"", textHi: "पूछता है \"आसमान नीला क्यों है माँ?\"", ageGroup: '3-4' },
        { id: 27, text: "Talks about \"tomorrow festival\" or now?", textHi: "\"कल के त्योहार\" या अभी के बारे में बात करता है?", ageGroup: '3-4' },
        { id: 28, text: "Takes turns rolling ball in game?", textHi: "खेल में गेंद लुढ़काने के लिए अपनी बारी का इंतजार करता है?", ageGroup: '3-4' },
        { id: 29, text: "Names 2-3 colors when you point?", textHi: "जब आप इशारा करते हैं तो 2-3 रंगों के नाम बताता है?", ageGroup: '3-4' },
        { id: 30, text: "Counts 3 fingers or toys right?", textHi: "3 उंगलियों या खिलौनों को सही गिनता है?", ageGroup: '3-4' },
        { id: 31, text: "Matches same shapes like circle Diwali rangoli?", textHi: "समान आकारों का मिलान करता है जैसे गोलाकार दिवाली रंगोली?", ageGroup: '3-4' },
        { id: 32, text: "Knows big/small fruits like apple vs grape?", textHi: "बड़े/छोटे फलों जैसे सेब बनाम अंगूर को जानता है?", ageGroup: '3-4' },
        { id: 33, text: "Plays shopkeeper with real money toys?", textHi: "असली पैसे वाले खिलौनों के साथ दुकानदार खेलता है?", ageGroup: '3-4' },
        { id: 34, text: "Remembers where hid favorite toy?", textHi: "याद रखता है कि पसंदीदा खिलौना कहाँ छिपाया था?", ageGroup: '3-4' },
        { id: 35, text: "Sings simple nursery rhyme lines?", textHi: "सरल नर्सरी कविता की पंक्तियाँ गाता है?", ageGroup: '3-4' },
        { id: 36, text: "Helps set table for dinner simple way?", textHi: "रात के खाने के लिए टेबल लगाने में सरल तरीके से मदद करता है?", ageGroup: '3-4' },
        { id: 37, text: "Comforts crying sister with hug?", textHi: "रोती हुई बहन को गले लगाकर सांत्वना देता है?", ageGroup: '3-4' },
        { id: 38, text: "Says sorry if bumps you by mistake?", textHi: "अगर गलती से आपसे टकरा जाए तो सॉरी बोलता है?", ageGroup: '3-4' },
        { id: 39, text: "Stays busy with puzzle 5 minutes?", textHi: "5 मिनट तक पहेली में व्यस्त रहता है?", ageGroup: '3-4' },
        { id: 40, text: "Knows \"mine\" vs \"yours\" with toys?", textHi: "खिलौनों के साथ \"मेरा\" बनाम \"आपका\" जानता है?", ageGroup: '3-4' }
    ],
    '5': [
        { id: 41, text: "Does bedtime routine alone like brush teeth?", textHi: "सोने के समय की दिनचर्या अकेले करता है जैसे दांत ब्रश करना?", ageGroup: '5' },
        { id: 42, text: "Follows game rules like no pushing?", textHi: "खेल के नियमों का पालन करता है जैसे धक्का नहीं देना?", ageGroup: '5' },
        { id: 43, text: "Says \"use chair to get high shelf ball\"?", textHi: "कहता है \"ऊंची शेल्फ से गेंद लेने के लिए कुर्सी का उपयोग करो\"?", ageGroup: '5' },
        { id: 44, text: "Counts 5 toys or fingers correct?", textHi: "5 खिलौनों या उंगलियों को सही गिनता है?", ageGroup: '5' },
        { id: 45, text: "Tells what happened at school today?", textHi: "बताता है कि आज स्कूल में क्या हुआ?", ageGroup: '5' },
        { id: 46, text: "Names circle, square, red, blue?", textHi: "गोला, चौकोर, लाल, नीला नाम बताता है?", ageGroup: '5' },
        { id: 47, text: "Hugs sad friend and asks what's wrong?", textHi: "उदास दोस्त को गले लगाता है और पूछता है कि क्या हुआ?", ageGroup: '5' },
        { id: 48, text: "Knows \"if throw plate, it breaks\"?", textHi: "जानता है \"अगर प्लेट फेंको, तो वह टूट जाती है\"?", ageGroup: '5' },
        { id: 49, text: "Does puzzle or story 10 minutes focus?", textHi: "पहेली या कहानी पर 10 मिनट ध्यान केंद्रित करता है?", ageGroup: '5' },
        { id: 50, text: "Compares \"this ball bigger than that\"?", textHi: "तुलना करता है \"यह गेंद उससे बड़ी है\"?", ageGroup: '5' },
        { id: 51, text: "Makes up story about toy elephant trip?", textHi: "खिलौना हाथी की यात्रा के बारे में कहानी बनाता है?", ageGroup: '5' },
        { id: 52, text: "Writes own name or A-B-C letters?", textHi: "अपना नाम या A-B-C अक्षर लिखता है?", ageGroup: '5' },
        { id: 53, text: "Plays board game turn by turn full?", textHi: "बोर्ड गेम बारी-बारी से पूरा खेलता है?", ageGroup: '5' },
        { id: 54, text: "Remembers birthday party from last month?", textHi: "पिछले महीने की जन्मदिन की पार्टी याद रखता है?", ageGroup: '5' },
        { id: 55, text: "Sorts clothes by color for washing?", textHi: "धोने के लिए कपड़ों को रंग के अनुसार छांटता है?", ageGroup: '5' },
        { id: 56, text: "Asks \"how make laddoo like nani?\"", textHi: "पूछता है \"नानी की तरह लड्डू कैसे बनाएं?\"", ageGroup: '5' },
        { id: 57, text: "Shares toys fair with friends?", textHi: "दोस्तों के साथ खिलौने निष्पक्ष रूप से साझा करता है?", ageGroup: '5' },
        { id: 58, text: "Waits turn in line without fuss?", textHi: "बिना हंगामा किए लाइन में अपनी बारी का इंतजार करता है?", ageGroup: '5' },
        { id: 59, text: "Draws simple house with door window?", textHi: "दरवाजे और खिड़की के साथ साधारण घर का चित्र बनाता है?", ageGroup: '5' },
        { id: 60, text: "Knows morning, evening, yesterday time words?", textHi: "सुबह, शाम, कल जैसे समय के शब्दों को जानता है?", ageGroup: '5' }
    ]
};

export function calculateCognitiveScore(answers: { [key: number]: string }) {
    let totalScore = 0;
    Object.values(answers).forEach(answer => {
        if (answer === 'always') totalScore += 2;
        else if (answer === 'sometimes') totalScore += 1;
        // never is 0
    });
    return totalScore;
}

export function getCognitiveDevelopmentBand(score: number, totalQuestions: number) {
    const maxScore = totalQuestions * 2;
    const percentage = (score / maxScore) * 100;

    if (percentage >= 75) {
        return {
            band: "Cognitive development is age-appropriate.",
            bandHi: "संज्ञानात्मक विकास उम्र के लिए उपयुक्त है।",
            level: "Mostly Always",
            color: "🟢",
            action: "Continue providing stimulating activities and social interactions.",
            actionHi: "उत्तेजक गतिविधियों और सामाजिक बातचीत प्रदान करना जारी रखें।"
        };
    } else if (percentage >= 40) {
        return {
            band: "Developing normally but needs support.",
            bandHi: "सामान्य रूप से विकसित हो रहा है लेकिन समर्थन की आवश्यकता है।",
            level: "Mostly Sometimes",
            color: "🟡",
            action: "Engage in more interactive play, storytelling, and simple problem-solving games.",
            actionHi: "अधिक इंटरैक्टिव खेल, कहानी कहने और सरल समस्या-समाधान खेलों में संलग्न हों।"
        };
    } else {
        return {
            band: "Potential delay in cognitive or behavioral development.",
            bandHi: "संज्ञानात्मक या व्यवहारिक विकास में संभावित देरी।",
            level: "Mostly Never",
            color: "🔴",
            action: "Monitor closely and consult a pediatrician or child psychologist for evaluation.",
            actionHi: "बारीकी से निगरानी करें और मूल्यांकन के लिए बाल रोग विशेषज्ञ या बाल मनोवैज्ञानिक से परामर्श करें।"
        };
    }
}
