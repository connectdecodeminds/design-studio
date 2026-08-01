// Stream Selection Assessment for 10th Standard Students (Ages 15-17)
// Three separate tests: Science, Commerce, Arts/Humanities
// Each test: 40 questions (4 sections × 10 items)
// Scale: 1-5 (Strongly Disagree → Strongly Agree)

export interface StreamQuestion {
    id: number;
    text: string;
    textHi: string;
    section: number;
    isReversed?: boolean; // For Section 4 (Risk signals)
}

export interface StreamAssessmentData {
    en: StreamQuestion[];
    hi: StreamQuestion[];
}

// ==================== SCIENCE STREAM ASSESSMENT ====================

export const scienceStreamQuestionsEn: StreamQuestion[] = [
    // Section 1: Science Interest & Aptitude (10 items)
    { id: 1, text: "I enjoy learning how things work in nature (body, plants, machines, sky).", textHi: "मुझे प्रकृति में चीजें कैसे काम करती हैं यह सीखना पसंद है (शरीर, पौधे, मशीनें, आकाश)।", section: 1 },
    { id: 2, text: "School Science (Physics/Chemistry/Biology) is one of my favourite subjects.", textHi: "स्कूल विज्ञान (भौतिकी/रसायन/जीवविज्ञान) मेरे पसंदीदा विषयों में से एक है।", section: 1 },
    { id: 3, text: "I like doing experiments or simple science activities at home or school.", textHi: "मुझे घर या स्कूल में प्रयोग या सरल विज्ञान गतिविधियाँ करना पसंद है।", section: 1 },
    { id: 4, text: "I am curious about 'why' and 'how' behind everyday things.", textHi: "मुझे रोजमर्रा की चीजों के पीछे 'क्यों' और 'कैसे' के बारे में जिज्ञासा है।", section: 1 },
    { id: 5, text: "I am okay with drawing and reading diagrams, charts and graphs.", textHi: "मैं आरेख, चार्ट और ग्राफ बनाने और पढ़ने में सहज हूँ।", section: 1 },
    { id: 6, text: "I am ready to work with formulas and problem-solving in Maths.", textHi: "मैं गणित में सूत्रों और समस्या-समाधान के साथ काम करने के लिए तैयार हूँ।", section: 1 },
    { id: 7, text: "I feel happy when I understand a tough science concept.", textHi: "जब मैं एक कठिन विज्ञान अवधारणा को समझता हूँ तो मुझे खुशी होती है।", section: 1 },
    { id: 8, text: "Watching science or technology videos makes me excited.", textHi: "विज्ञान या प्रौद्योगिकी वीडियो देखने से मुझे उत्साह मिलता है।", section: 1 },
    { id: 9, text: "I don't give up quickly if a science sum or concept is difficult.", textHi: "अगर कोई विज्ञान सवाल या अवधारणा कठिन है तो मैं जल्दी हार नहीं मानता।", section: 1 },
    { id: 10, text: "I can sit with Science/Maths for at least 1-2 focused hours most days.", textHi: "मैं अधिकांश दिनों में कम से कम 1-2 घंटे विज्ञान/गणित पर ध्यान केंद्रित कर सकता हूँ।", section: 1 },

    // Section 2: Career Images & Dreams (10 items)
    { id: 11, text: "I can imagine myself in a science-related career (doctor, engineer, researcher, technician).", textHi: "मैं खुद को विज्ञान से संबंधित करियर में देख सकता हूँ (डॉक्टर, इंजीनियर, शोधकर्ता, तकनीशियन)।", section: 2 },
    { id: 12, text: "Health-care or tech careers (like doctor, nurse, lab tech, IT) sound meaningful to me.", textHi: "स्वास्थ्य देखभाल या तकनीकी करियर (जैसे डॉक्टर, नर्स, लैब टेक, आईटी) मुझे सार्थक लगते हैं।", section: 2 },
    { id: 13, text: "I like the idea of solving real-life problems using science.", textHi: "मुझे विज्ञान का उपयोग करके वास्तविक जीवन की समस्याओं को हल करने का विचार पसंद है।", section: 2 },
    { id: 14, text: "I feel proud when I think of working in hospitals, labs, or tech companies.", textHi: "जब मैं अस्पतालों, प्रयोगशालाओं या तकनीकी कंपनियों में काम करने के बारे में सोचता हूँ तो मुझे गर्व महसूस होता है।", section: 2 },
    { id: 15, text: "I am okay if my study path is longer (5-7 years) to reach my science career.", textHi: "मुझे कोई आपत्ति नहीं है अगर मेरा अध्ययन मार्ग लंबा है (5-7 साल) अपने विज्ञान करियर तक पहुँचने के लिए।", section: 2 },
    { id: 16, text: "I am open to science careers beyond 'doctor or engineer' (like paramedical, agriculture, environment).", textHi: "मैं 'डॉक्टर या इंजीनियर' से परे विज्ञान करियर के लिए खुला हूँ (जैसे पैरामेडिकल, कृषि, पर्यावरण)।", section: 2 },
    { id: 17, text: "I am fine with wearing lab coats, safety gear, and following rules.", textHi: "मुझे लैब कोट, सुरक्षा उपकरण पहनने और नियमों का पालन करने में कोई आपत्ति नहीं है।", section: 2 },
    { id: 18, text: "I want a career where I keep learning new science and technology.", textHi: "मैं एक ऐसा करियर चाहता हूँ जहाँ मैं नई विज्ञान और प्रौद्योगिकी सीखता रहूँ।", section: 2 },
    { id: 19, text: "I am willing to give up some free time for science coaching or extra classes.", textHi: "मैं विज्ञान कोचिंग या अतिरिक्त कक्षाओं के लिए कुछ खाली समय देने को तैयार हूँ।", section: 2 },
    { id: 20, text: "I feel excited, not scared, when I hear about 11th-12th science workload.", textHi: "जब मैं 11वीं-12वीं विज्ञान के कार्यभार के बारे में सुनता हूँ तो मुझे उत्साह होता है, डर नहीं।", section: 2 },

    // Section 3: Readiness & Reality Check (10 items)
    { id: 21, text: "My 9th-10th marks in Science are usually above 70%.", textHi: "विज्ञान में मेरे 9वीं-10वीं के अंक आमतौर पर 70% से ऊपर हैं।", section: 3 },
    { id: 22, text: "My 9th-10th marks in Maths are usually above 70%.", textHi: "गणित में मेरे 9वीं-10वीं के अंक आमतौर पर 70% से ऊपर हैं।", section: 3 },
    { id: 23, text: "I am ready for regular homework, tests and coaching in 11th Science.", textHi: "मैं 11वीं विज्ञान में नियमित होमवर्क, परीक्षण और कोचिंग के लिए तैयार हूँ।", section: 3 },
    { id: 24, text: "I can manage stress when there are many tests and assignments together.", textHi: "जब एक साथ कई परीक्षण और असाइनमेंट होते हैं तो मैं तनाव को संभाल सकता हूँ।", section: 3 },
    { id: 25, text: "I am ready to sleep on time and follow a proper study routine.", textHi: "मैं समय पर सोने और उचित अध्ययन दिनचर्या का पालन करने के लिए तैयार हूँ।", section: 3 },
    { id: 26, text: "My family can support extra science coaching if needed (online or offline).", textHi: "मेरा परिवार आवश्यकता पड़ने पर अतिरिक्त विज्ञान कोचिंग का समर्थन कर सकता है (ऑनलाइन या ऑफलाइन)।", section: 3 },
    { id: 27, text: "My parents and I have discussed science stream calmly, not only in anger or fear.", textHi: "मेरे माता-पिता और मैंने विज्ञान धारा पर शांति से चर्चा की है, केवल गुस्से या डर में नहीं।", section: 3 },
    { id: 28, text: "I know that there are also simpler science-based diplomas and degrees, not only top colleges.", textHi: "मुझे पता है कि सरल विज्ञान-आधारित डिप्लोमा और डिग्रियां भी हैं, केवल शीर्ष कॉलेज ही नहीं।", section: 3 },
    { id: 29, text: "I am ready to ask teachers for help when I do not understand science topics.", textHi: "जब मुझे विज्ञान विषय समझ नहीं आते तो मैं शिक्षकों से मदद मांगने के लिए तैयार हूँ।", section: 3 },
    { id: 30, text: "I feel that choosing Science is my own wish, not only pressure.", textHi: "मुझे लगता है कि विज्ञान चुनना मेरी अपनी इच्छा है, केवल दबाव नहीं।", section: 3 },

    // Section 4: Risk & Warning Signals (10 items) - REVERSED SCORING
    { id: 31, text: "Science and Maths already make me feel very scared or stuck.", textHi: "विज्ञान और गणित पहले से ही मुझे बहुत डरा हुआ या फंसा हुआ महसूस कराते हैं।", section: 4, isReversed: true },
    { id: 32, text: "I often copy in Science/Maths tests because I don't understand.", textHi: "मैं अक्सर विज्ञान/गणित परीक्षणों में नकल करता हूँ क्योंकि मुझे समझ नहीं आता।", section: 4, isReversed: true },
    { id: 33, text: "I feel sick (headache, stomach ache) when I think about science exams.", textHi: "जब मैं विज्ञान परीक्षाओं के बारे में सोचता हूँ तो मुझे बीमार (सिरदर्द, पेट दर्द) महसूस होता है।", section: 4, isReversed: true },
    { id: 34, text: "My teachers have advised me to 'rethink' taking Science in 11th.", textHi: "मेरे शिक्षकों ने मुझे 11वीं में विज्ञान लेने पर 'पुनर्विचार' करने की सलाह दी है।", section: 4, isReversed: true },
    { id: 35, text: "I am choosing Science only because 'everyone says it is best'.", textHi: "मैं विज्ञान केवल इसलिए चुन रहा हूँ क्योंकि 'सभी कहते हैं कि यह सबसे अच्छा है'।", section: 4, isReversed: true },
    { id: 36, text: "I feel more interested in drawing, people, language or business than in science.", textHi: "मुझे विज्ञान की तुलना में चित्रकला, लोगों, भाषा या व्यवसाय में अधिक रुचि है।", section: 4, isReversed: true },
    { id: 37, text: "I am choosing Science only to make my family happy.", textHi: "मैं केवल अपने परिवार को खुश करने के लिए विज्ञान चुन रहा हूँ।", section: 4, isReversed: true },
    { id: 38, text: "My family will get very angry if I don't take Science.", textHi: "अगर मैं विज्ञान नहीं लूंगा तो मेरा परिवार बहुत गुस्सा होगा।", section: 4, isReversed: true },
    { id: 39, text: "There is no quiet place at home for long focused study.", textHi: "घर पर लंबे समय तक केंद्रित अध्ययन के लिए कोई शांत जगह नहीं है।", section: 4, isReversed: true },
    { id: 40, text: "In the last 2 months, I felt sad, tense or angry about studies on most days.", textHi: "पिछले 2 महीनों में, मैं अधिकांश दिनों में पढ़ाई के बारे में उदास, तनावग्रस्त या गुस्से में महसूस करता था।", section: 4, isReversed: true },
];

export const scienceStreamQuestionsHi = scienceStreamQuestionsEn;

export const scienceStreamQuestions: StreamAssessmentData = {
    en: scienceStreamQuestionsEn,
    hi: scienceStreamQuestionsHi
};

// ==================== COMMERCE STREAM ASSESSMENT ====================

export const commerceStreamQuestionsEn: StreamQuestion[] = [
    // Section 1: Number & Account Interest (10 items)
    { id: 1, text: "I like working with numbers, totals and simple calculations.", textHi: "मुझे संख्याओं, योगों और सरल गणनाओं के साथ काम करना पसंद है।", section: 1 },
    { id: 2, text: "I enjoy Maths more than Science or History.", textHi: "मुझे विज्ञान या इतिहास की तुलना में गणित अधिक पसंद है।", section: 1 },
    { id: 3, text: "I find it satisfying to balance money, totals, or marks sheets.", textHi: "मुझे पैसे, योग या अंक पत्रक को संतुलित करना संतोषजनक लगता है।", section: 1 },
    { id: 4, text: "I am curious about how shops, businesses or companies manage money.", textHi: "मुझे इस बारे में जिज्ञासा है कि दुकानें, व्यवसाय या कंपनियां पैसे का प्रबंधन कैसे करती हैं।", section: 1 },
    { id: 5, text: "I do not mind doing similar money-related sums again and again.", textHi: "मुझे बार-बार समान पैसे से संबंधित सवाल करने में कोई आपत्ति नहीं है।", section: 1 },
    { id: 6, text: "I can sit calmly and do book-work without getting bored too fast.", textHi: "मैं शांति से बैठ सकता हूँ और बहुत जल्दी ऊब के बिना किताबी काम कर सकता हूँ।", section: 1 },
    { id: 7, text: "I like the idea of learning Accounts, Business Studies and Economics.", textHi: "मुझे लेखा, व्यवसाय अध्ययन और अर्थशास्त्र सीखने का विचार पसंद है।", section: 1 },
    { id: 8, text: "I enjoy solving percentage, profit-loss or interest problems.", textHi: "मुझे प्रतिशत, लाभ-हानि या ब्याज की समस्याओं को हल करना पसंद है।", section: 1 },
    { id: 9, text: "I like using Excel or calculator to organize numbers.", textHi: "मुझे संख्याओं को व्यवस्थित करने के लिए एक्सेल या कैलकुलेटर का उपयोग करना पसंद है।", section: 1 },
    { id: 10, text: "I feel comfortable checking for small mistakes in numbers.", textHi: "मुझे संख्याओं में छोटी गलतियों की जांच करने में सहजता महसूस होती है।", section: 1 },

    // Section 2: Money, Business & Career Dreams (10 items)
    { id: 11, text: "I want a future where I work with money, business or finance.", textHi: "मैं एक ऐसा भविष्य चाहता हूँ जहाँ मैं पैसे, व्यवसाय या वित्त के साथ काम करूँ।", section: 2 },
    { id: 12, text: "I like the idea of jobs such as CA, banker, accountant, or financial analyst.", textHi: "मुझे सीए, बैंकर, लेखाकार या वित्तीय विश्लेषक जैसी नौकरियों का विचार पसंद है।", section: 2 },
    { id: 13, text: "I am interested in how companies earn profit and manage expenses.", textHi: "मुझे इस बात में दिलचस्पी है कि कंपनियां लाभ कैसे कमाती हैं और खर्चों का प्रबंधन कैसे करती हैं।", section: 2 },
    { id: 14, text: "I would like to help my family or others manage their money better.", textHi: "मैं अपने परिवार या दूसरों को उनके पैसे का बेहतर प्रबंधन करने में मदद करना चाहूंगा।", section: 2 },
    { id: 15, text: "I prefer a career with stable income and growth over very risky jobs.", textHi: "मैं बहुत जोखिम भरी नौकरियों की तुलना में स्थिर आय और विकास वाले करियर को पसंद करता हूँ।", section: 2 },
    { id: 16, text: "I am okay to study hard for competitive exams (CA, bank exams, etc.).", textHi: "मैं प्रतियोगी परीक्षाओं (सीए, बैंक परीक्षा, आदि) के लिए कड़ी मेहनत करने के लिए तैयार हूँ।", section: 2 },
    { id: 17, text: "I feel excited when I hear about business, stock market, or start-ups.", textHi: "जब मैं व्यवसाय, शेयर बाजार या स्टार्ट-अप के बारे में सुनता हूँ तो मुझे उत्साह होता है।", section: 2 },
    { id: 18, text: "I can imagine myself working in an office with computer and files.", textHi: "मैं खुद को कंप्यूटर और फाइलों के साथ एक कार्यालय में काम करते हुए देख सकता हूँ।", section: 2 },
    { id: 19, text: "I like planning and organizing, not only creative or outdoor work.", textHi: "मुझे योजना बनाना और व्यवस्थित करना पसंद है, केवल रचनात्मक या बाहरी काम नहीं।", section: 2 },
    { id: 20, text: "I am ready to do extra courses like Tally, MS Excel, or banking certificates.", textHi: "मैं टैली, एमएस एक्सेल या बैंकिंग प्रमाणपत्र जैसे अतिरिक्त पाठ्यक्रम करने के लिए तैयार हूँ।", section: 2 },

    // Section 3: Readiness & Practical Fit (10 items)
    { id: 21, text: "My 9th-10th Maths marks are usually above 60%.", textHi: "मेरे 9वीं-10वीं गणित के अंक आमतौर पर 60% से ऊपर हैं।", section: 3 },
    { id: 22, text: "I am willing to improve maths if I am weak now.", textHi: "अगर मैं अभी कमजोर हूँ तो मैं गणित में सुधार करने के लिए तैयार हूँ।", section: 3 },
    { id: 23, text: "I am ready to do regular written practice for commerce subjects.", textHi: "मैं वाणिज्य विषयों के लिए नियमित लिखित अभ्यास करने के लिए तैयार हूँ।", section: 3 },
    { id: 24, text: "I am okay with reading and understanding long theory answers.", textHi: "मुझे लंबे सिद्धांत उत्तरों को पढ़ने और समझने में कोई आपत्ति नहीं है।", section: 3 },
    { id: 25, text: "My family supports the idea of Commerce stream.", textHi: "मेरा परिवार वाणिज्य धारा के विचार का समर्थन करता है।", section: 3 },
    { id: 26, text: "My parents and I have calmly discussed commerce careers beyond 'only CA'.", textHi: "मेरे माता-पिता और मैंने 'केवल सीए' से परे वाणिज्य करियर पर शांति से चर्चा की है।", section: 3 },
    { id: 27, text: "I am okay starting with B.Com or diplomas if CA feels too heavy later.", textHi: "अगर सीए बाद में बहुत भारी लगता है तो मुझे बी.कॉम या डिप्लोमा से शुरुआत करने में कोई आपत्ति नहीं है।", section: 3 },
    { id: 28, text: "I am ready to follow a daily study timetable with fewer distractions.", textHi: "मैं कम विकर्षणों के साथ दैनिक अध्ययन समय सारणी का पालन करने के लिए तैयार हूँ।", section: 3 },
    { id: 29, text: "I am willing to reduce mobile/social media during study time.", textHi: "मैं अध्ययन के समय मोबाइल/सोशल मीडिया कम करने के लिए तैयार हूँ।", section: 3 },
    { id: 30, text: "I feel taking Commerce is my own choice, not only pressure.", textHi: "मुझे लगता है कि वाणिज्य लेना मेरी अपनी पसंद है, केवल दबाव नहीं।", section: 3 },

    // Section 4: Risk & Warning Signals (10 items) - REVERSED SCORING
    { id: 31, text: "I strongly dislike Maths and number work.", textHi: "मुझे गणित और संख्या कार्य से बहुत नापसंद है।", section: 4, isReversed: true },
    { id: 32, text: "I get very bored doing repetitive written work.", textHi: "मुझे दोहराए जाने वाले लिखित काम करते हुए बहुत ऊब होती है।", section: 4, isReversed: true },
    { id: 33, text: "I am choosing Commerce only because I could not get Science.", textHi: "मैं वाणिज्य केवल इसलिए चुन रहा हूँ क्योंकि मुझे विज्ञान नहीं मिल सका।", section: 4, isReversed: true },
    { id: 34, text: "I feel more interested in art, design, media or social work than business.", textHi: "मुझे व्यवसाय की तुलना में कला, डिजाइन, मीडिया या सामाजिक कार्य में अधिक रुचि है।", section: 4, isReversed: true },
    { id: 35, text: "I am scared when I hear about CA or long-term exams.", textHi: "जब मैं सीए या दीर्घकालिक परीक्षाओं के बारे में सुनता हूँ तो मुझे डर लगता है।", section: 4, isReversed: true },
    { id: 36, text: "My family expects CA or big job, but I am not sure I want that.", textHi: "मेरा परिवार सीए या बड़ी नौकरी की उम्मीद करता है, लेकिन मुझे यकीन नहीं है कि मैं वह चाहता हूँ।", section: 4, isReversed: true },
    { id: 37, text: "I am choosing Commerce because my friends are taking it.", textHi: "मैं वाणिज्य इसलिए चुन रहा हूँ क्योंकि मेरे दोस्त इसे ले रहे हैं।", section: 4, isReversed: true },
    { id: 38, text: "At home, there is a lot of fight about which stream I should take.", textHi: "घर पर, मुझे कौन सी धारा लेनी चाहिए इसके बारे में बहुत लड़ाई होती है।", section: 4, isReversed: true },
    { id: 39, text: "I do not know any clear career options in Commerce, I am just guessing.", textHi: "मुझे वाणिज्य में कोई स्पष्ट करियर विकल्प नहीं पता, मैं बस अनुमान लगा रहा हूँ।", section: 4, isReversed: true },
    { id: 40, text: "In the last 2 months, I felt tense or low about my future almost every day.", textHi: "पिछले 2 महीनों में, मैं लगभग हर दिन अपने भविष्य के बारे में तनावग्रस्त या उदास महसूस करता था।", section: 4, isReversed: true },
];

export const commerceStreamQuestionsHi = commerceStreamQuestionsEn;

export const commerceStreamQuestions: StreamAssessmentData = {
    en: commerceStreamQuestionsEn,
    hi: commerceStreamQuestionsHi
};

// ==================== ARTS/HUMANITIES STREAM ASSESSMENT ====================

export const artsStreamQuestionsEn: StreamQuestion[] = [
    // Section 1: People, Language & Creativity (10 items)
    { id: 1, text: "I enjoy subjects like History, Geography, Civics, or Social Science.", textHi: "मुझे इतिहास, भूगोल, नागरिक शास्त्र या सामाजिक विज्ञान जैसे विषय पसंद हैं।", section: 1 },
    { id: 2, text: "I like reading stories, news, or articles (in English or my language).", textHi: "मुझे कहानियां, समाचार या लेख पढ़ना पसंद है (अंग्रेजी या मेरी भाषा में)।", section: 1 },
    { id: 3, text: "I enjoy writing – essays, poems, stories, or social media posts.", textHi: "मुझे लिखना पसंद है - निबंध, कविताएं, कहानियां या सोशल मीडिया पोस्ट।", section: 1 },
    { id: 4, text: "I am interested in people's feelings, behaviour and society.", textHi: "मुझे लोगों की भावनाओं, व्यवहार और समाज में दिलचस्पी है।", section: 1 },
    { id: 5, text: "I enjoy discussions or debates about real-life issues.", textHi: "मुझे वास्तविक जीवन के मुद्दों पर चर्चा या बहस पसंद है।", section: 1 },
    { id: 6, text: "I like drawing, design, music, theatre, or other creative work.", textHi: "मुझे चित्रकला, डिजाइन, संगीत, रंगमंच या अन्य रचनात्मक कार्य पसंद हैं।", section: 1 },
    { id: 7, text: "I am curious about news, politics, law, or current events.", textHi: "मुझे समाचार, राजनीति, कानून या वर्तमान घटनाओं के बारे में जिज्ञासा है।", section: 1 },
    { id: 8, text: "I enjoy observing people and the world around me.", textHi: "मुझे लोगों और अपने आसपास की दुनिया को देखना पसंद है।", section: 1 },
    { id: 9, text: "I often think about 'why people do what they do'.", textHi: "मैं अक्सर सोचता हूँ कि 'लोग जो करते हैं वह क्यों करते हैं'।", section: 1 },
    { id: 10, text: "I feel comfortable expressing myself in front of others.", textHi: "मुझे दूसरों के सामने खुद को व्यक्त करने में सहजता महसूस होती है।", section: 1 },

    // Section 2: Career Images & Dreams (10 items)
    { id: 11, text: "I can imagine myself in careers like law, journalism, design, teaching, psychology or social work.", textHi: "मैं खुद को कानून, पत्रकारिता, डिजाइन, शिक्षण, मनोविज्ञान या सामाजिक कार्य जैसे करियर में देख सकता हूँ।", section: 2 },
    { id: 12, text: "I want a career where I work with people, ideas or creativity.", textHi: "मैं एक ऐसा करियर चाहता हूँ जहाँ मैं लोगों, विचारों या रचनात्मकता के साथ काम करूँ।", section: 2 },
    { id: 13, text: "I feel excited thinking about media, design, writing or public speaking.", textHi: "मीडिया, डिजाइन, लेखन या सार्वजनिक भाषण के बारे में सोचकर मुझे उत्साह होता है।", section: 2 },
    { id: 14, text: "I like the idea of helping society or communities through my work.", textHi: "मुझे अपने काम के माध्यम से समाज या समुदायों की मदद करने का विचार पसंद है।", section: 2 },
    { id: 15, text: "I feel okay that Arts paths may need building slowly with experience.", textHi: "मुझे लगता है कि कला मार्गों को अनुभव के साथ धीरे-धीरे बनाने की आवश्यकता हो सकती है।", section: 2 },
    { id: 16, text: "I am open to preparing for exams like UPSC/MPSC/other government exams later.", textHi: "मैं बाद में यूपीएससी/एमपीएससी/अन्य सरकारी परीक्षाओं की तैयारी के लिए तैयार हूँ।", section: 2 },
    { id: 17, text: "I am okay with reading many pages and remembering important points.", textHi: "मुझे कई पृष्ठ पढ़ने और महत्वपूर्ण बिंदुओं को याद रखने में कोई आपत्ति नहीं है।", section: 2 },
    { id: 18, text: "I feel proud when I think of being a good teacher, lawyer, counsellor or artist.", textHi: "जब मैं एक अच्छे शिक्षक, वकील, परामर्शदाता या कलाकार होने के बारे में सोचता हूँ तो मुझे गर्व महसूस होता है।", section: 2 },
    { id: 19, text: "I am ready to improve my language and communication skills.", textHi: "मैं अपनी भाषा और संचार कौशल में सुधार करने के लिए तैयार हूँ।", section: 2 },
    { id: 20, text: "I am open to multiple paths in Arts (e.g., BA + specialisations, design, social work).", textHi: "मैं कला में कई मार्गों के लिए खुला हूँ (जैसे, बीए + विशेषज्ञता, डिजाइन, सामाजिक कार्य)।", section: 2 },

    // Section 3: Readiness & Practical Fit (10 items)
    { id: 21, text: "My 9th-10th marks in languages and Social Science are usually above 65%.", textHi: "भाषाओं और सामाजिक विज्ञान में मेरे 9वीं-10वीं के अंक आमतौर पर 65% से ऊपर हैं।", section: 3 },
    { id: 22, text: "I do not mind writing long answers if I like the topic.", textHi: "अगर मुझे विषय पसंद है तो मुझे लंबे उत्तर लिखने में कोई आपत्ति नहीं है।", section: 3 },
    { id: 23, text: "I am ready to read newspapers, articles or books regularly.", textHi: "मैं नियमित रूप से समाचार पत्र, लेख या किताबें पढ़ने के लिए तैयार हूँ।", section: 3 },
    { id: 24, text: "My family respects Arts as a serious stream, not 'last option'.", textHi: "मेरा परिवार कला को एक गंभीर धारा के रूप में सम्मान करता है, 'अंतिम विकल्प' नहीं।", section: 3 },
    { id: 25, text: "I am willing to explain my Arts choice calmly to relatives if needed.", textHi: "मैं आवश्यकता पड़ने पर रिश्तेदारों को अपनी कला पसंद को शांति से समझाने के लिए तैयार हूँ।", section: 3 },
    { id: 26, text: "I understand that there are many strong careers in Arts (law, design, media, psychology, civil services).", textHi: "मैं समझता हूँ कि कला में कई मजबूत करियर हैं (कानून, डिजाइन, मीडिया, मनोविज्ञान, सिविल सेवाएं)।", section: 3 },
    { id: 27, text: "I am willing to build skills like design software, public speaking or content creation.", textHi: "मैं डिजाइन सॉफ्टवेयर, सार्वजनिक भाषण या सामग्री निर्माण जैसे कौशल बनाने के लिए तैयार हूँ।", section: 3 },
    { id: 28, text: "I am ready to handle comments from others who think Arts is 'easy'.", textHi: "मैं उन लोगों की टिप्पणियों को संभालने के लिए तैयार हूँ जो सोचते हैं कि कला 'आसान' है।", section: 3 },
    { id: 29, text: "I will work hard to build a strong portfolio (projects, activities, certificates).", textHi: "मैं एक मजबूत पोर्टफोलियो (परियोजनाएं, गतिविधियां, प्रमाणपत्र) बनाने के लिए कड़ी मेहनत करूंगा।", section: 3 },
    { id: 30, text: "I feel choosing Arts/Humanities is right for my strengths.", textHi: "मुझे लगता है कि कला/मानविकी चुनना मेरी ताकत के लिए सही है।", section: 3 },

    // Section 4: Risk & Warning Signals (10 items) - REVERSED SCORING
    { id: 31, text: "I am taking Arts only because my marks are low.", textHi: "मैं कला केवल इसलिए ले रहा हूँ क्योंकि मेरे अंक कम हैं।", section: 4, isReversed: true },
    { id: 32, text: "My family or teachers see Arts as 'no other choice' for me.", textHi: "मेरा परिवार या शिक्षक कला को मेरे लिए 'कोई अन्य विकल्प नहीं' के रूप में देखते हैं।", section: 4, isReversed: true },
    { id: 33, text: "I actually dislike reading and writing, but still plan Arts.", textHi: "मुझे वास्तव में पढ़ना और लिखना पसंद नहीं है, लेकिन फिर भी कला की योजना बना रहा हूँ।", section: 4, isReversed: true },
    { id: 34, text: "I feel there are 'no good jobs' after Arts.", textHi: "मुझे लगता है कि कला के बाद 'कोई अच्छी नौकरी नहीं' है।", section: 4, isReversed: true },
    { id: 35, text: "I am choosing Arts just to avoid Science and Commerce.", textHi: "मैं केवल विज्ञान और वाणिज्य से बचने के लिए कला चुन रहा हूँ।", section: 4, isReversed: true },
    { id: 36, text: "I am not ready to read a lot or prepare for competitive exams.", textHi: "मैं बहुत पढ़ने या प्रतियोगी परीक्षाओं की तैयारी के लिए तैयार नहीं हूँ।", section: 4, isReversed: true },
    { id: 37, text: "I feel ashamed to tell others that I want Arts.", textHi: "मुझे दूसरों को यह बताने में शर्म आती है कि मैं कला चाहता हूँ।", section: 4, isReversed: true },
    { id: 38, text: "At home there is confusion or fight about my decision for Arts.", textHi: "घर पर कला के लिए मेरे निर्णय के बारे में भ्रम या लड़ाई है।", section: 4, isReversed: true },
    { id: 39, text: "I have no idea about courses like BA, design, journalism, or psychology.", textHi: "मुझे बीए, डिजाइन, पत्रकारिता या मनोविज्ञान जैसे पाठ्यक्रमों के बारे में कोई जानकारी नहीं है।", section: 4, isReversed: true },
    { id: 40, text: "In the last 2 months, I felt hopeless about my future many days.", textHi: "पिछले 2 महीनों में, मैं कई दिनों तक अपने भविष्य के बारे में निराश महसूस करता था।", section: 4, isReversed: true },
];

export const artsStreamQuestionsHi = artsStreamQuestionsEn;

export const artsStreamQuestions: StreamAssessmentData = {
    en: artsStreamQuestionsEn,
    hi: artsStreamQuestionsHi
};

// ==================== SCORING FUNCTIONS ====================

export interface StreamScores {
    fitScore: number;
    riskScore: number;
    totalScore: number;
    fitPercentage: number;
    riskPercentage: number;
    overallPercentage: number;
    section1Score: number;
    section2Score: number;
    section3Score: number;
    section4Score: number;
    band: string;
    bandHi: string;
    color: string;
    riskLevel: string;
    riskLevelHi: string;
    interpretation: string;
    interpretationHi: string;
}

export const calculateStreamScores = (
    responses: Record<number, number>,
    streamType: 'science' | 'commerce' | 'arts'
): StreamScores => {
    let section1Score = 0;
    let section2Score = 0;
    let section3Score = 0;
    let section4Score = 0;

    // Calculate section scores
    for (let i = 1; i <= 40; i++) {
        const response = responses[i] || 3; // Default to 3 (Not sure) if not answered

        if (i <= 10) {
            section1Score += response;
        } else if (i <= 20) {
            section2Score += response;
        } else if (i <= 30) {
            section3Score += response;
        } else {
            // Section 4 - REVERSED scoring
            section4Score += (6 - response); // 1→5, 2→4, 3→3, 4→2, 5→1
        }
    }

    const fitScore = section1Score + section2Score + section3Score; // Max 150
    const riskScore = section4Score; // Max 50 (reversed)
    const totalScore = fitScore + riskScore; // Max 200

    const fitPercentage = (fitScore / 150) * 100;
    const riskPercentage = (riskScore / 50) * 100;
    const overallPercentage = (totalScore / 200) * 100;

    // Determine band
    let band = '';
    let bandHi = '';
    let color = '';
    let interpretation = '';
    let interpretationHi = '';

    if (overallPercentage >= 80) {
        band = 'EXCELLENT FIT';
        bandHi = 'उत्कृष्ट फिट';
        color = '🟢 Green';
        interpretation = 'Stream highly suitable. Move forward confidently.';
        interpretationHi = 'धारा अत्यधिक उपयुक्त। आत्मविश्वास से आगे बढ़ें।';
    } else if (overallPercentage >= 60) {
        band = 'GOOD FIT';
        bandHi = 'अच्छी फिट';
        color = '🟡 Yellow';
        interpretation = 'Stream suitable with support. Address risk areas.';
        interpretationHi = 'समर्थन के साथ धारा उपयुक्त। जोखिम क्षेत्रों को संबोधित करें।';
    } else if (overallPercentage >= 40) {
        band = 'MODERATE FIT';
        bandHi = 'मध्यम फिट';
        color = '🟠 Orange';
        interpretation = 'Stream possible but needs serious thought. Consider alternatives.';
        interpretationHi = 'धारा संभव है लेकिन गंभीर विचार की आवश्यकता है। विकल्पों पर विचार करें।';
    } else {
        band = 'POOR FIT';
        bandHi = 'खराब फिट';
        color = '🔴 Red';
        interpretation = 'Stream likely mismatched. Explore other options first.';
        interpretationHi = 'धारा संभवतः बेमेल। पहले अन्य विकल्पों का पता लगाएं।';
    }

    // Determine risk level
    let riskLevel = '';
    let riskLevelHi = '';

    if (riskPercentage <= 30) {
        riskLevel = 'Low Risk - Proceed normally';
        riskLevelHi = 'कम जोखिम - सामान्य रूप से आगे बढ़ें';
    } else if (riskPercentage <= 50) {
        riskLevel = 'Moderate Risk - Address barriers';
        riskLevelHi = 'मध्यम जोखिम - बाधाओं को दूर करें';
    } else if (riskPercentage <= 70) {
        riskLevel = 'High Risk - Support plan needed';
        riskLevelHi = 'उच्च जोखिम - सहायता योजना की आवश्यकता';
    } else {
        riskLevel = 'Critical Risk - Urgent intervention';
        riskLevelHi = 'गंभीर जोखिम - तत्काल हस्तक्षेप';
    }

    return {
        fitScore,
        riskScore,
        totalScore,
        fitPercentage: Math.round(fitPercentage),
        riskPercentage: Math.round(riskPercentage),
        overallPercentage: Math.round(overallPercentage),
        section1Score,
        section2Score,
        section3Score,
        section4Score,
        band,
        bandHi,
        color,
        riskLevel,
        riskLevelHi,
        interpretation,
        interpretationHi
    };
};
