import fs from 'fs';

const enPath = 'src/i18n/locales/en.json';
const hiPath = 'src/i18n/locales/hi.json';

const en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
const hi = JSON.parse(fs.readFileSync(hiPath, 'utf8'));

en.feedback = {
    title: "Client Feedback & Testimonial",
    subtitle: "Your journey helps others find their path.",
    share: "Share Your Experience",
    formName: "Full Name (Optional for anonymity)",
    formService: "Service Received",
    formRating: "Overall Rating",
    formFeedback: "Write your feedback / testimonial",
    submit: "Submit Feedback"
};

hi.feedback = {
    title: "क्लाइंट प्रतिक्रिया और प्रशंसापत्र",
    subtitle: "आपकी यात्रा दूसरों को उनका रास्ता खोजने में मदद करती है।",
    share: "अपना अनुभव साझा करें",
    formName: "पूरा नाम (गुमनामी के लिए वैकल्पिक)",
    formService: "प्राप्त सेवा",
    formRating: "समग्र रेटिंग",
    formFeedback: "अपनी प्रतिक्रिया / प्रशंसापत्र लिखें",
    submit: "प्रतिक्रिया सबमिट करें"
};

en.online = {
    title: "Transformative Online Counselling across India",
    subtitle: "Expert psychological support from the comfort of your home.",
    whyOnline: "Why Online Counselling?",
    cta: "Book Online Session"
};

hi.online = {
    title: "पूरे भारत में परिवर्तनकारी ऑनलाइन काउंसलिंग",
    subtitle: "अपने घर के आराम से विशेषज्ञ मनोवैज्ञानिक सहायता।",
    whyOnline: "ऑनलाइन काउंसलिंग क्यों?",
    cta: "ऑनलाइन सत्र बुक करें"
};

en.local = {
    heroTag: "Clinical Psychology & Career Guidance",
    cta: "Book Consultation"
};

hi.local = {
    heroTag: "नैदानिक मनोविज्ञान और करियर मार्गदर्शन",
    cta: "परामर्श बुक करें"
};

en.auth = {
    loginTitle: "Welcome Back",
    signupTitle: "Create an Account",
    loginSub: "Login to Decode Minds",
    signupSub: "Join Decode Minds",
    email: "Email Address",
    password: "Password",
    name: "Full Name",
    loginBtn: "Login",
    signupBtn: "Create Account"
};

hi.auth = {
    loginTitle: "वापसी पर स्वागत है",
    signupTitle: "एक खाता बनाएँ",
    loginSub: "डिकोड माइंड्स में लॉगिन करें",
    signupSub: "डिकोड माइंड्स से जुड़ें",
    email: "ईमेल पता",
    password: "पासवर्ड",
    name: "पूरा नाम",
    loginBtn: "लॉगिन करें",
    signupBtn: "खाता बनाएँ"
};

fs.writeFileSync(enPath, JSON.stringify(en, null, 4));
fs.writeFileSync(hiPath, JSON.stringify(hi, null, 4));
console.log("Updated trailing locales");
