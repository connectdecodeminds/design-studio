export interface EarlyChildhoodQuestion {
    id: number;
    text: string;
    textHi: string;
    ageGroup: '1-2' | '3-4' | '5';
}

export const physicalDevelopmentQuestions = {
    '1-2': [
        { id: 1, text: "Walks alone in the room without holding on", textHi: "कमरे में बिना सहारे के अकेला चलता है", ageGroup: '1-2' },
        { id: 2, text: "Gets up from floor without hands", textHi: "बिना हाथों का सहारा लिए जमीन से उठता है", ageGroup: '1-2' },
        { id: 3, text: "Climbs on low stool or bed by himself", textHi: "खुद से कम ऊंचे स्टूल या बिस्तर पर चढ़ता है", ageGroup: '1-2' },
        { id: 4, text: "Walks along sofa holding with one hand", textHi: "एक हाथ पकड़कर सोफे के साथ चलता है", ageGroup: '1-2' },
        { id: 5, text: "Pushes toy cart while walking", textHi: "चलते समय खिलौना गाड़ी को धक्का देता है", ageGroup: '1-2' },
        { id: 6, text: "Sits down, picks toy, stands up alone", textHi: "बैठता है, खिलौना उठाता है, और अकेले खड़ा हो जाता है", ageGroup: '1-2' },
        { id: 7, text: "Throws soft ball ahead", textHi: "नरम गेंद को आगे फेंकता है", ageGroup: '1-2' },
        { id: 8, text: "Bangs 2 blocks together", textHi: "2 ब्लॉकों को एक साथ आपस में मारता है", ageGroup: '1-2' },
        { id: 9, text: "Picks tiny bits like dal with fingers", textHi: "दाल जैसे छोटे टुकड़ों को उंगलियों से उठाता है", ageGroup: '1-2' },
        { id: 10, text: "Drops toy inside cup", textHi: "खिलौने को कप के अंदर डालता है", ageGroup: '1-2' },
        { id: 11, text: "Makes scribbles with fat crayon", textHi: "मोटे क्रेयॉन से आड़ी-तिरछी रेखाएं बनाता है", ageGroup: '1-2' },
        { id: 12, text: "Feeds himself with hand or spoon", textHi: "हाथ या चम्मच से खुद को खिलाता है", ageGroup: '1-2' },
        { id: 13, text: "Drinks from glass with little spill", textHi: "गिलास से थोड़ा गिराए बिना पीता है", ageGroup: '1-2' },
        { id: 14, text: "Climbs 1-2 home steps holding side", textHi: "किनारे को पकड़कर घर की 1-2 सीढ़ियां चढ़ता है", ageGroup: '1-2' },
        { id: 15, text: "Pulls string toy like baby elephant", textHi: "बेबी हाथी जैसे डोरी वाले खिलौने को खींचता है", ageGroup: '1-2' },
        { id: 16, text: "Pats ball sitting down", textHi: "बैठकर गेंद को थपथपाता है", ageGroup: '1-2' },
        { id: 17, text: "Stacks 2 blocks or diyas", textHi: "2 ब्लॉक या दीये का ढेर लगाता है", ageGroup: '1-2' },
        { id: 18, text: "Waves bye-bye while walking", textHi: "चलते समय बाय-बाय करता है", ageGroup: '1-2' },
        { id: 19, text: "Kicks ball sitting", textHi: "बैठकर गेंद को लात मारता है", ageGroup: '1-2' },
        { id: 20, text: "Walks backward a bit with help", textHi: "मदद के साथ थोड़ा पीछे चलता है", ageGroup: '1-2' }
    ],
    '3-4': [
        { id: 21, text: "Runs in courtyard without falling", textHi: "आंगन में बिना गिरे दौड़ता है", ageGroup: '3-4' },
        { id: 22, text: "Goes up stairs one foot at a time, no hold", textHi: "बिना पकड़े एक बार में एक पैर सीढ़ियों पर चढ़ता है", ageGroup: '3-4' },
        { id: 23, text: "Jumps both feet off floor", textHi: "फर्श से दोनों पैरों से कूदता है", ageGroup: '3-4' },
        { id: 24, text: "Catches big ball with arms open", textHi: "खुली बाहों से बड़ी गेंद पकड़ता है", ageGroup: '3-4' },
        { id: 25, text: "Makes tall tower of 8 blocks", textHi: "8 ब्लॉकों का ऊंचा टॉवर बनाता है", ageGroup: '3-4' },
        { id: 26, text: "Cuts paper with kids scissors", textHi: "बच्चों की कैंची से कागज काटता है", ageGroup: '3-4' },
        { id: 27, text: "Draws round circle with crayon", textHi: "क्रेयॉन से गोल घेरा बनाता है", ageGroup: '3-4' },
        { id: 28, text: "Puts on easy shirt with small help", textHi: "थोड़ी मदद से आसान शर्ट पहनता है", ageGroup: '3-4' },
        { id: 29, text: "Takes off pants all by self", textHi: "पैंट अपने आप उतारता है", ageGroup: '3-4' },
        { id: 30, text: "Rides little tricycle in yard", textHi: "आंगन में छोटी तिपहिया साइकिल चलाता है", ageGroup: '3-4' },
        { id: 31, text: "Stands on one leg 3 seconds", textHi: "3 सेकंड के लिए एक पैर पर खड़ा होता है", ageGroup: '3-4' },
        { id: 32, text: "Throws ball over shoulder far", textHi: "कंधे के ऊपर से गेंद दूर फेंकता है", ageGroup: '3-4' },
        { id: 33, text: "Kicks ball ahead without trip", textHi: "बिना लड़खड़ाए गेंद को आगे मारता है", ageGroup: '3-4' },
        { id: 34, text: "Puts 4-5 big beads on string", textHi: "डोरी पर 4-5 बड़े मोती डालता है", ageGroup: '3-4' },
        { id: 35, text: "Turns book pages one by one", textHi: "किताब के पन्ने एक-एक करके पलटता है", ageGroup: '3-4' },
        { id: 36, text: "Eats roti-sabzi neat with spoon", textHi: "चम्मच से रोटी-सब्जी सफाई से खाता है", ageGroup: '3-4' },
        { id: 37, text: "Pours water jug to glass", textHi: "जग से गिलास में पानी डालता है", ageGroup: '3-4' },
        { id: 38, text: "Claps hands to bhajan tune", textHi: "भजन की धुन पर ताली बजाता है", ageGroup: '3-4' },
        { id: 39, text: "Walks straight line like on rope", textHi: "रस्सी जैसी सीधी रेखा पर चलता है", ageGroup: '3-4' },
        { id: 40, text: "Hops on one foot 2-3 hops", textHi: "एक पैर पर 2-3 बार कूदता है", ageGroup: '3-4' }
    ],
    '5': [
        { id: 41, text: "Hops on one foot long way", textHi: "एक पैर पर लंबी दूरी तक कूदता है", ageGroup: '5' },
        { id: 42, text: "Stands on one foot 10 seconds", textHi: "10 सेकंड के लिए एक पैर पर खड़ा होता है", ageGroup: '5' },
        { id: 43, text: "Skips like in games, feet apart", textHi: "खेलों की तरह पैर फैलाकर कूदता है", ageGroup: '5' },
        { id: 44, text: "Rides tricycle fast in park", textHi: "पार्क में तेजी से तिपहिया साइकिल चलाता है", ageGroup: '5' },
        { id: 45, text: "Catches small ball after bounce", textHi: "उछाल के बाद छोटी गेंद पकड़ता है", ageGroup: '5' },
        { id: 46, text: "Jumps ahead 2-3 steps", textHi: "2-3 कदम आगे कूदता है", ageGroup: '5' },
        { id: 47, text: "Makes block tower and bridge", textHi: "ब्लॉक टॉवर और पुल बनाता है", ageGroup: '5' },
        { id: 48, text: "Cuts round shape from paper", textHi: "कागज से गोल आकार काटता है", ageGroup: '5' },
        { id: 49, text: "Draws person with head, body, arms", textHi: "सिर, शरीर, और भुजाओं के साथ व्यक्ति का चित्र बनाता है", ageGroup: '5' },
        { id: 50, text: "Dresses full alone, buttons too", textHi: "पूरी तरह से अकेला कपड़े पहनता है, बटन भी लगाता है", ageGroup: '5' },
        { id: 51, text: "Ties shoe string simple knot", textHi: "जूते के फीते की साधारण गांठ बांधता है", ageGroup: '5' },
        { id: 52, text: "Brushes teeth whole 2 minutes", textHi: "पूरे 2 मिनट दांत ब्रश करता है", ageGroup: '5' },
        { id: 53, text: "Combs hair nice front-back", textHi: "बालों को आगे-पीछे अच्छे से कंघी करता है", ageGroup: '5' },
        { id: 54, text: "Writes own name or straight line", textHi: "अपना नाम या सीधी रेखा लिखता है", ageGroup: '5' },
        { id: 55, text: "Eats rice-dal with spoon no mess", textHi: "बिना गंदगी किए चम्मच से चावल-दाल खाता है", ageGroup: '5' },
        { id: 56, text: "Turns thin book pages singly", textHi: "पतली किताब के पन्ने एक-एक करके पलटता है", ageGroup: '5' },
        { id: 57, text: "Walks on low wall or step", textHi: "कम ऊंची दीवार या सीढ़ी पर चलता है", ageGroup: '5' },
        { id: 58, text: "Climbs slide ladder safe", textHi: "स्लाइड की सीढ़ी सुरक्षित रूप से चढ़ता है", ageGroup: '5' },
        { id: 59, text: "Kicks ball into goal", textHi: "गेंद को गोल में मारता है", ageGroup: '5' },
        { id: 60, text: "Copies rangoli design with chalk", textHi: "चॉक से रंगोली डिजाइन की नकल करता है", ageGroup: '5' }
    ]
};

export function calculatePhysicalScore(answers: { [key: number]: string }) {
    let totalScore = 0;
    Object.values(answers).forEach(answer => {
        if (answer === 'always') totalScore += 2;
        else if (answer === 'sometimes') totalScore += 1;
        // never is 0
    });
    return totalScore;
}

export function getPhysicalDevelopmentBand(score: number, totalQuestions: number) {
    const maxScore = totalQuestions * 2;
    const percentage = (score / maxScore) * 100;

    if (percentage >= 75) {
        return {
            band: "Physical development is age-appropriate.",
            bandHi: "शारीरिक विकास उम्र के लिए उपयुक्त है।",
            level: "Mostly Always",
            color: "🟢",
            action: "Continue providing movement-rich play and varied fine motor activities.",
            actionHi: "आंदोलन-समृद्ध खेल और विविध ठीक मोटर गतिविधियों को प्रदान करना जारी रखें।"
        };
    } else if (percentage >= 40) {
        return {
            band: "Developing normally but needs practice.",
            bandHi: "सामान्य रूप से विकसित हो रहा है लेकिन अभ्यास की आवश्यकता है।",
            level: "Mostly Sometimes",
            color: "🟡",
            action: "Regular opportunities to practice motor skills through play and routines.",
            actionHi: "खेल और दिनचर्या के माध्यम से मोटर कौशल का अभ्यास करने के नियमित अवसर दें।"
        };
    } else {
        return {
            band: "Potential delay in gross or fine motor development.",
            bandHi: "सकल या ठीक मोटर विकास में संभावित देरी।",
            level: "Mostly Never",
            color: "🔴",
            action: "Observe further and consider referral for physical or occupational therapy evaluation.",
            actionHi: "आगे निरीक्षण करें और शारीरिक या व्यावसायिक चिकित्सा मूल्यांकन के लिए रेफरल पर विचार करें।"
        };
    }
}
