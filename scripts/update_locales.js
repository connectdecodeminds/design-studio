import fs from 'fs';

const enPath = 'src/i18n/locales/en.json';
const hiPath = 'src/i18n/locales/hi.json';

const en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
const hi = JSON.parse(fs.readFileSync(hiPath, 'utf8'));

en.career = {
    title: "Career Counselling & Psychometric Guidance | Decode Minds — India",
    meta: "Expert data-driven career counselling for students...",
    heroTag: "India's Most Empathetic Career Mapping",
    heroTitle1: "Decode Your",
    heroTitleHighlight: "Potential",
    heroTitle2: "Design Your Future",
    heroDesc: "Moving beyond marks and trends. Experience India's most empathetic, data-driven career mapping powered by the best psychometric career assessment tests.",
    processTag: "Our Process",
    processTitle: "How It Works",
    processDesc: "A clean, science-backed journey from confusion to clarity — in four structured phases.",
    whyTag: "Our Difference",
    whyTitle: "Why Decode Minds?",
    whyDesc: "Most career platforms rely on a single automated test. At Decode Minds, we believe a career is a human journey, not a data point.",
    specializationTag: "Specialization Modules",
    specializationTitle1: "Wherever You Are in Life,",
    specializationTitle2: "We Have a Path for You",
    frameworkTag: "Our Scientific Framework",
    frameworkTitle: "The RIASEC × Aptitude Sweet Spot",
    frameworkDesc: "We map your RIASEC Interests against five Cognitive Aptitudes — Numerical, Verbal, Spatial, Logical, and Organizational — to find careers where you will naturally excel, not just enjoy.",
    faqTitle: "Career Counselling FAQs",
    ctaTitle1: "Your Mind is a Puzzle.",
    ctaTitleHighlight: "Let's Decode It",
    ctaTitle2: "Together.",
    ctaDesc: "Don't let your potential go untapped. Join hundreds of students across India who have found their \"True Potential\" with Decode Minds."
};

hi.career = {
    title: "करियर काउंसलिंग और साइकोमेट्रिक मार्गदर्शन | डिकोड माइंड्स — भारत",
    meta: "छात्रों के लिए विशेषज्ञ डेटा-संचालित करियर काउंसलिंग...",
    heroTag: "भारत की सबसे सहानुभूतिपूर्ण करियर मैपिंग",
    heroTitle1: "अपनी",
    heroTitleHighlight: "क्षमता",
    heroTitle2: "को पहचानें, भविष्य बनाएं",
    heroDesc: "अंकों और प्रवृत्तियों से परे। सर्वश्रेष्ठ साइकोमेट्रिक करियर मूल्यांकन परीक्षणों द्वारा संचालित भारत की सबसे सहानुभूतिपूर्ण, डेटा-संचालित करियर मैपिंग का अनुभव करें।",
    processTag: "हमारी प्रक्रिया",
    processTitle: "यह कैसे काम करता है",
    processDesc: "भ्रम से स्पष्टता तक एक स्वच्छ, विज्ञान-समर्थित यात्रा — चार संरचित चरणों में।",
    whyTag: "हमारा अंतर",
    whyTitle: "डिकोड माइंड्स क्यों?",
    whyDesc: "अधिकांश करियर प्लेटफॉर्म एक ही स्वचालित परीक्षण पर निर्भर करते हैं। डिकोड माइंड्स में, हमारा मानना है कि करियर एक मानवीय यात्रा है, डेटा बिंदु नहीं।",
    specializationTag: "विशेषज्ञता मॉड्यूल",
    specializationTitle1: "आप जीवन में जहां भी हैं,",
    specializationTitle2: "हमारे पास आपके लिए एक रास्ता है",
    frameworkTag: "हमारा वैज्ञानिक ढांचा",
    frameworkTitle: "RIASEC × एप्टीट्यूड स्वीट स्पॉट",
    frameworkDesc: "हम आपकी योग्यताओं का मिलान 5 संज्ञानात्मक तर्कों से करते हैं।",
    faqTitle: "करियर काउंसलिंग अक्सर पूछे जाने वाले प्रश्न",
    ctaTitle1: "आपका दिमाग एक पहेली है।",
    ctaTitleHighlight: "आइए इसे एक साथ",
    ctaTitle2: "सुलझाएं।",
    ctaDesc: "अपनी क्षमता को अप्रयुक्त न रहने दें। हमारे साथ जुड़ें।"
};

en.mental = {
    heroTag: "Compassionate Digital Care",
    heroTitle: "Find Your Center, Regain Control",
    heroDesc: "Expert clinical support for anxiety, depression, and relationship distress. Healing is a journey, and you don't have to walk it alone.",
    signsTag: "Recognize the Signs",
    signsTitle: "When to Seek Help",
    signsDesc: "Don't ignore the quiet signs of distress.",
    conditionsTag: "What We Treat",
    conditionsTitle: "Specialized Clinical Focus",
    conditionsDesc: "Our psychologists are trained to help you navigate and overcome severe emotional blockers.",
    ctaTitle: "Ready to Start Healing?",
    ctaDesc: "Join hundreds of individuals finding peace and clarity through our clinical methodology."
};

hi.mental = {
    heroTag: "करुणापूर्ण डिजिटल देखभाल",
    heroTitle: "अपना केंद्र खोजें, नियंत्रण वापस पाएं",
    heroDesc: "चिंता, अवसाद और रिश्ते की परेशानी के लिए विशेषज्ञ नैदानिक सहायता। हम आपके साथ हैं।",
    signsTag: "संकेतों को पहचानें",
    signsTitle: "मदद कब लें",
    signsDesc: "संकट के शांत संकेतों को नज़रअंदाज़ न करें।",
    conditionsTag: "हम किसका इलाज करते हैं",
    conditionsTitle: "विशिष्ट नैदानिक फोकस",
    conditionsDesc: "हमारे मनोवैज्ञानिक आपकी सहायता के लिए प्रशिक्षित हैं।",
    ctaTitle: "क्या आप स्वस्थ होने के लिए तैयार हैं?",
    ctaDesc: "हमारी नैदानिक पद्धति के माध्यम से शांति और स्पष्टता खोजने वाले सैकड़ों व्यक्तियों से जुड़ें।"
};

en.parenting = {
    heroTag: "Child & Family Guidance",
    heroTitle: "Nurturing Growth, Building Resilience",
    heroDesc: "Expert guidance for parents to foster emotional intelligence, positive behavior, and a secure environment for adolescents and young adults.",
    modulesTag: "Development Stages",
    modulesTitle: "Tailored Support for Every Stage",
    modulesDesc: "We provide targeted guidance as your child evolves.",
    ctaTitle: "Empower Your Child's Future",
    ctaDesc: "Build a stronger foundation for your family."
};

hi.parenting = {
    heroTag: "बाल एवं परिवार मार्गदर्शन",
    heroTitle: "विकास का पोषण, लचीलापन बढ़ाना",
    heroDesc: "भावनात्मक बुद्धिमत्ता और सुरक्षित वातावरण को बढ़ावा देने के लिए माता-पिता के लिए विशेषज्ञ मार्गदर्शन।",
    modulesTag: "विकास के चरण",
    modulesTitle: "हर चरण के लिए अनुरूप सहायता",
    modulesDesc: "जैसे-जैसे आपका बच्चा विकसित होता है, हम लक्षित मार्गदर्शन प्रदान करते हैं।",
    ctaTitle: "अपने बच्चे के भविष्य को सशक्त बनाएं",
    ctaDesc: "अपने परिवार के लिए एक मजबूत नींव बनाएं।"
};

fs.writeFileSync(enPath, JSON.stringify(en, null, 4));
fs.writeFileSync(hiPath, JSON.stringify(hi, null, 4));
console.log("Updated en.json and hi.json");
