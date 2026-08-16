// Career Counselling Assessment for 11th and 12th Standard Students
// 90 Total Questions: 30 per domain
// Domain 1: Study Load & Exam Pressure (30 questions)
// Domain 2: Emotions, Health & Support (30 questions)
// Domain 3: Career Clarity & Path (30 questions)
// Scoring: Problem items (P) vs Strength items (S) for reverse scoring

export type SeniorResponseType = 'always-never';

export interface SeniorQuestion {
    id: number;
    text: string;
    responseType: SeniorResponseType;
    domain: 1 | 2 | 3;
    subdomain?: string;
    itemType: 'P' | 'S'; // Problem or Strength
}

export interface SeniorCareerCounsellingQuestions {
    en: SeniorQuestion[];
    hi: SeniorQuestion[];
}

// English Version
export const seniorCareerCounsellingQuestionsEn: SeniorQuestion[] = [
    // Domain 1: Study Load & Exam Pressure (30 questions)
    // Class & Coaching (1-10)
    { id: 1, text: "In long classes or coaching, my mind gets tired very fast.", responseType: 'always-never', domain: 1, subdomain: 'Class & Coaching', itemType: 'P' },
    { id: 2, text: "In class, my thoughts go somewhere else even when I sit quietly.", responseType: 'always-never', domain: 1, subdomain: 'Class & Coaching', itemType: 'P' },
    { id: 3, text: "When many periods come one after another, I cannot focus well.", responseType: 'always-never', domain: 1, subdomain: 'Class & Coaching', itemType: 'P' },
    { id: 4, text: "I feel sleepy or dull in important classes.", responseType: 'always-never', domain: 1, subdomain: 'Class & Coaching', itemType: 'P' },
    { id: 5, text: "School plus coaching together feel \"too much\" for me.", responseType: 'always-never', domain: 1, subdomain: 'Class & Coaching', itemType: 'P' },
    { id: 6, text: "I feel scared or shy to ask doubts to teachers.", responseType: 'always-never', domain: 1, subdomain: 'Class & Coaching', itemType: 'P' },
    { id: 7, text: "Teachers go so fast that I miss important points.", responseType: 'always-never', domain: 1, subdomain: 'Class & Coaching', itemType: 'P' },
    { id: 8, text: "Different teachers and notes confuse me.", responseType: 'always-never', domain: 1, subdomain: 'Class & Coaching', itemType: 'P' },
    { id: 9, text: "I mostly depend on friends' notes instead of my own notes.", responseType: 'always-never', domain: 1, subdomain: 'Class & Coaching', itemType: 'P' },
    { id: 10, text: "I get very nervous when a teacher suddenly asks me a question.", responseType: 'always-never', domain: 1, subdomain: 'Class & Coaching', itemType: 'P' },

    // Self-Study & Time (11-20)
    { id: 11, text: "I keep delaying study and start very late.", responseType: 'always-never', domain: 1, subdomain: 'Self-Study & Time', itemType: 'P' },
    { id: 12, text: "I find it hard to follow a fixed daily timetable.", responseType: 'always-never', domain: 1, subdomain: 'Self-Study & Time', itemType: 'P' },
    { id: 13, text: "Phone / social media easily break my study mood.", responseType: 'always-never', domain: 1, subdomain: 'Self-Study & Time', itemType: 'P' },
    { id: 14, text: "I sit with books, but my mind is somewhere else.", responseType: 'always-never', domain: 1, subdomain: 'Self-Study & Time', itemType: 'P' },
    { id: 15, text: "I study seriously only when exams are very near.", responseType: 'always-never', domain: 1, subdomain: 'Self-Study & Time', itemType: 'P' },
    { id: 16, text: "I feel guilty after wasting time, but still repeat it.", responseType: 'always-never', domain: 1, subdomain: 'Self-Study & Time', itemType: 'P' },
    { id: 17, text: "I start one chapter and then jump to another without finishing.", responseType: 'always-never', domain: 1, subdomain: 'Self-Study & Time', itemType: 'P' },
    { id: 18, text: "I do not know how many hours of real, focused study I do daily.", responseType: 'always-never', domain: 1, subdomain: 'Self-Study & Time', itemType: 'P' },
    { id: 19, text: "I rarely revise the same day what I learned in class.", responseType: 'always-never', domain: 1, subdomain: 'Self-Study & Time', itemType: 'P' },
    { id: 20, text: "I wish someone would guide me step-by-step for studies.", responseType: 'always-never', domain: 1, subdomain: 'Self-Study & Time', itemType: 'P' },

    // Exams & Marks (21-30)
    { id: 21, text: "Before exams, my tension becomes very high.", responseType: 'always-never', domain: 1, subdomain: 'Exams & Marks', itemType: 'P' },
    { id: 22, text: "In exams, I forget things which I remembered at home.", responseType: 'always-never', domain: 1, subdomain: 'Exams & Marks', itemType: 'P' },
    { id: 23, text: "My marks do not match the effort I put in.", responseType: 'always-never', domain: 1, subdomain: 'Exams & Marks', itemType: 'P' },
    { id: 24, text: "One bad paper spoils my mood for all other papers.", responseType: 'always-never', domain: 1, subdomain: 'Exams & Marks', itemType: 'P' },
    { id: 25, text: "I feel board exam result will close many doors for me.", responseType: 'always-never', domain: 1, subdomain: 'Exams & Marks', itemType: 'P' },
    { id: 26, text: "I keep comparing my marks with toppers.", responseType: 'always-never', domain: 1, subdomain: 'Exams & Marks', itemType: 'P' },
    { id: 27, text: "Sometimes I feel \"no matter what I do, I cannot score well.\"", responseType: 'always-never', domain: 1, subdomain: 'Exams & Marks', itemType: 'P' },
    { id: 28, text: "I feel pressure to join many test series and extra exams.", responseType: 'always-never', domain: 1, subdomain: 'Exams & Marks', itemType: 'P' },
    { id: 29, text: "I feel confused which books or test series to focus on.", responseType: 'always-never', domain: 1, subdomain: 'Exams & Marks', itemType: 'P' },
    { id: 30, text: "I feel I need help to plan my studies in a smarter way.", responseType: 'always-never', domain: 1, subdomain: 'Exams & Marks', itemType: 'P' },

    // Domain 2: Emotions, Health & Support (30 questions)
    // Feelings & Motivation (31-40)
    { id: 31, text: "I feel worried about my future on many days.", responseType: 'always-never', domain: 2, subdomain: 'Feelings & Motivation', itemType: 'P' },
    { id: 32, text: "Many days I feel sad or \"empty\" without a clear reason.", responseType: 'always-never', domain: 2, subdomain: 'Feelings & Motivation', itemType: 'P' },
    { id: 33, text: "Small mistakes in study can spoil my whole day.", responseType: 'always-never', domain: 2, subdomain: 'Feelings & Motivation', itemType: 'P' },
    { id: 34, text: "I feel I am not good enough compared to others.", responseType: 'always-never', domain: 2, subdomain: 'Feelings & Motivation', itemType: 'P' },
    { id: 35, text: "Sometimes I feel like giving up on studies.", responseType: 'always-never', domain: 2, subdomain: 'Feelings & Motivation', itemType: 'P' },
    { id: 36, text: "I enjoy my hobbies less than before.", responseType: 'always-never', domain: 2, subdomain: 'Feelings & Motivation', itemType: 'P' },
    { id: 37, text: "I get angry quickly at home because of study pressure.", responseType: 'always-never', domain: 2, subdomain: 'Feelings & Motivation', itemType: 'P' },
    { id: 38, text: "My confidence goes down when I see others doing better.", responseType: 'always-never', domain: 2, subdomain: 'Feelings & Motivation', itemType: 'P' },
    { id: 39, text: "I feel I must be \"perfect\" in everything.", responseType: 'always-never', domain: 2, subdomain: 'Feelings & Motivation', itemType: 'P' },
    { id: 40, text: "Even in free time, my mind does not relax fully.", responseType: 'always-never', domain: 2, subdomain: 'Feelings & Motivation', itemType: 'P' },

    // Sleep, Body & Energy (41-50)
    { id: 41, text: "I sleep late because of phone or study.", responseType: 'always-never', domain: 2, subdomain: 'Sleep, Body & Energy', itemType: 'P' },
    { id: 42, text: "I feel very sleepy in class or coaching.", responseType: 'always-never', domain: 2, subdomain: 'Sleep, Body & Energy', itemType: 'P' },
    { id: 43, text: "When I am tense, I get headache or body pain.", responseType: 'always-never', domain: 2, subdomain: 'Sleep, Body & Energy', itemType: 'P' },
    { id: 44, text: "I skip meals or eat in a hurry due to classes.", responseType: 'always-never', domain: 2, subdomain: 'Sleep, Body & Energy', itemType: 'P' },
    { id: 45, text: "I feel too tired to even go for a small walk.", responseType: 'always-never', domain: 2, subdomain: 'Sleep, Body & Energy', itemType: 'P' },
    { id: 46, text: "I rarely get a full day to rest properly.", responseType: 'always-never', domain: 2, subdomain: 'Sleep, Body & Energy', itemType: 'P' },
    { id: 47, text: "My energy suddenly drops while studying or in exams.", responseType: 'always-never', domain: 2, subdomain: 'Sleep, Body & Energy', itemType: 'P' },
    { id: 48, text: "Many days I feel fully \"drained out\" or burned out.", responseType: 'always-never', domain: 2, subdomain: 'Sleep, Body & Energy', itemType: 'P' },
    { id: 49, text: "I use phone / OTT mainly to escape from stress.", responseType: 'always-never', domain: 2, subdomain: 'Sleep, Body & Energy', itemType: 'P' },
    { id: 50, text: "After using phone late night, next day goes very slow.", responseType: 'always-never', domain: 2, subdomain: 'Sleep, Body & Energy', itemType: 'P' },

    // Family, Friends & Support (51-60)
    { id: 51, text: "It is hard for me to share my real worries with parents.", responseType: 'always-never', domain: 2, subdomain: 'Family, Friends & Support', itemType: 'P' },
    { id: 52, text: "I feel my family looks more at marks than my feelings.", responseType: 'always-never', domain: 2, subdomain: 'Family, Friends & Support', itemType: 'P' },
    { id: 53, text: "I feel uncomfortable when relatives ask about marks or stream.", responseType: 'always-never', domain: 2, subdomain: 'Family, Friends & Support', itemType: 'P' },
    { id: 54, text: "I hide my struggles from friends.", responseType: 'always-never', domain: 2, subdomain: 'Family, Friends & Support', itemType: 'P' },
    { id: 55, text: "I feel no one fully understands how much pressure I feel.", responseType: 'always-never', domain: 2, subdomain: 'Family, Friends & Support', itemType: 'P' },
    { id: 56, text: "I wish I had someone neutral (like a counselor) to talk to.", responseType: 'always-never', domain: 2, subdomain: 'Family, Friends & Support', itemType: 'P' },
    { id: 57, text: "I feel strong pressure from family for certain careers (like doctor/CA).", responseType: 'always-never', domain: 2, subdomain: 'Family, Friends & Support', itemType: 'P' },
    { id: 58, text: "Tension or fights at home disturb my study.", responseType: 'always-never', domain: 2, subdomain: 'Family, Friends & Support', itemType: 'P' },
    { id: 59, text: "I feel better when someone just listens without judging me.", responseType: 'always-never', domain: 2, subdomain: 'Family, Friends & Support', itemType: 'S' },
    { id: 60, text: "I am ready to learn simple ways to manage stress and emotions.", responseType: 'always-never', domain: 2, subdomain: 'Family, Friends & Support', itemType: 'S' },

    // Domain 3: Career Clarity & Path (30 questions)
    // Stream & Subjects (61-70)
    { id: 61, text: "I clearly know why I chose my present stream.", responseType: 'always-never', domain: 3, subdomain: 'Stream & Subjects', itemType: 'S' },
    { id: 62, text: "I feel my main subjects match my strengths and interests.", responseType: 'always-never', domain: 3, subdomain: 'Stream & Subjects', itemType: 'S' },
    { id: 63, text: "I feel stuck in subjects I do not like but must study.", responseType: 'always-never', domain: 3, subdomain: 'Stream & Subjects', itemType: 'P' },
    { id: 64, text: "I often think another stream might suit me better.", responseType: 'always-never', domain: 3, subdomain: 'Stream & Subjects', itemType: 'P' },
    { id: 65, text: "I know which subjects I enjoy, even if marks are not very high.", responseType: 'always-never', domain: 3, subdomain: 'Stream & Subjects', itemType: 'S' },
    { id: 66, text: "I chose my stream mainly because others told me to.", responseType: 'always-never', domain: 3, subdomain: 'Stream & Subjects', itemType: 'P' },
    { id: 67, text: "I feel scared to change course or stream even if I am unhappy.", responseType: 'always-never', domain: 3, subdomain: 'Stream & Subjects', itemType: 'P' },
    { id: 68, text: "I can clearly say what I like and dislike in each subject.", responseType: 'always-never', domain: 3, subdomain: 'Stream & Subjects', itemType: 'S' },
    { id: 69, text: "I see how my subjects connect to some future jobs.", responseType: 'always-never', domain: 3, subdomain: 'Stream & Subjects', itemType: 'S' },
    { id: 70, text: "I feel my marks do not show my real talent.", responseType: 'always-never', domain: 3, subdomain: 'Stream & Subjects', itemType: 'P' },

    // Career Awareness & Decisions (71-80)
    { id: 71, text: "I know at least a few career options after 12th for my stream.", responseType: 'always-never', domain: 3, subdomain: 'Career Awareness & Decisions', itemType: 'S' },
    { id: 72, text: "I feel confused between many different career options.", responseType: 'always-never', domain: 3, subdomain: 'Career Awareness & Decisions', itemType: 'P' },
    { id: 73, text: "I feel I do not get clear, correct information about careers.", responseType: 'always-never', domain: 3, subdomain: 'Career Awareness & Decisions', itemType: 'P' },
    { id: 74, text: "I mostly depend on friends or social media for career ideas.", responseType: 'always-never', domain: 3, subdomain: 'Career Awareness & Decisions', itemType: 'P' },
    { id: 75, text: "I know some careers beyond doctor / engineer / CA / government job.", responseType: 'always-never', domain: 3, subdomain: 'Career Awareness & Decisions', itemType: 'S' },
    { id: 76, text: "Entrance exams and cut-offs confuse me a lot.", responseType: 'always-never', domain: 3, subdomain: 'Career Awareness & Decisions', itemType: 'P' },
    { id: 77, text: "I am not sure which entrance exams match my interests.", responseType: 'always-never', domain: 3, subdomain: 'Career Awareness & Decisions', itemType: 'P' },
    { id: 78, text: "I feel I am late in thinking about my career.", responseType: 'always-never', domain: 3, subdomain: 'Career Awareness & Decisions', itemType: 'P' },
    { id: 79, text: "I feel pushed to \"safe\" careers more than my own interest.", responseType: 'always-never', domain: 3, subdomain: 'Career Awareness & Decisions', itemType: 'P' },
    { id: 80, text: "I wish someone would show me clear paths after 12th based on my strengths.", responseType: 'always-never', domain: 3, subdomain: 'Career Awareness & Decisions', itemType: 'P' },

    // Values, Dreams & Practical Issues (81-90)
    { id: 81, text: "I know what kind of life I want (for example: helping, creative, stable, high earning).", responseType: 'always-never', domain: 3, subdomain: 'Values, Dreams & Practical Issues', itemType: 'S' },
    { id: 82, text: "My family's dreams and my dreams are very different.", responseType: 'always-never', domain: 3, subdomain: 'Values, Dreams & Practical Issues', itemType: 'P' },
    { id: 83, text: "Money limits at home affect my course or college choices.", responseType: 'always-never', domain: 3, subdomain: 'Values, Dreams & Practical Issues', itemType: 'P' },
    { id: 84, text: "I worry if my family can manage fees for my dream course.", responseType: 'always-never', domain: 3, subdomain: 'Values, Dreams & Practical Issues', itemType: 'P' },
    { id: 85, text: "I want a career that fits both my interest and my family situation.", responseType: 'always-never', domain: 3, subdomain: 'Values, Dreams & Practical Issues', itemType: 'S' },
    { id: 86, text: "I feel scared of making a \"wrong\" career choice.", responseType: 'always-never', domain: 3, subdomain: 'Values, Dreams & Practical Issues', itemType: 'P' },
    { id: 87, text: "I am open to options like diploma, skill course or distance learning if needed.", responseType: 'always-never', domain: 3, subdomain: 'Values, Dreams & Practical Issues', itemType: 'S' },
    { id: 88, text: "I know at least a few good colleges or courses in Maharashtra for my area.", responseType: 'always-never', domain: 3, subdomain: 'Values, Dreams & Practical Issues', itemType: 'S' },
    { id: 89, text: "I feel hopeful that with right guidance I can find my path.", responseType: 'always-never', domain: 3, subdomain: 'Values, Dreams & Practical Issues', itemType: 'S' },
    { id: 90, text: "I want my counselor to give me clear, practical options after 12th.", responseType: 'always-never', domain: 3, subdomain: 'Values, Dreams & Practical Issues', itemType: 'S' },
];

// Hindi Version
export const seniorCareerCounsellingQuestionsHi: SeniorQuestion[] = [
    // Domain 1: पढ़ाई का बोझ और परीक्षा का दबाव (30 प्रश्न)
    // कक्षा और कोचिंग (1-10)
    { id: 1, text: "लंबी कक्षाओं या कोचिंग में मेरा दिमाग बहुत जल्दी थक जाता है।", responseType: 'always-never', domain: 1, subdomain: 'कक्षा और कोचिंग', itemType: 'P' },
    { id: 2, text: "कक्षा में शांति से बैठने पर भी मेरे विचार कहीं और चले जाते हैं।", responseType: 'always-never', domain: 1, subdomain: 'कक्षा और कोचिंग', itemType: 'P' },
    { id: 3, text: "जब कई पीरियड एक के बाद एक आते हैं, तो मैं ध्यान नहीं दे पाता।", responseType: 'always-never', domain: 1, subdomain: 'कक्षा और कोचिंग', itemType: 'P' },
    { id: 4, text: "महत्वपूर्ण कक्षाओं में मुझे नींद या सुस्ती महसूस होती है।", responseType: 'always-never', domain: 1, subdomain: 'कक्षा और कोचिंग', itemType: 'P' },
    { id: 5, text: "स्कूल और कोचिंग मिलकर मेरे लिए \"बहुत ज्यादा\" लगते हैं।", responseType: 'always-never', domain: 1, subdomain: 'कक्षा और कोचिंग', itemType: 'P' },
    { id: 6, text: "मुझे शिक्षकों से संदेह पूछने में डर या शर्म महसूस होती है।", responseType: 'always-never', domain: 1, subdomain: 'कक्षा और कोचिंग', itemType: 'P' },
    { id: 7, text: "शिक्षक इतनी तेजी से पढ़ाते हैं कि मैं महत्वपूर्ण बिंदु चूक जाता हूं।", responseType: 'always-never', domain: 1, subdomain: 'कक्षा और कोचिंग', itemType: 'P' },
    { id: 8, text: "अलग-अलग शिक्षकों और नोट्स से मुझे भ्रम होता है।", responseType: 'always-never', domain: 1, subdomain: 'कक्षा और कोचिंग', itemType: 'P' },
    { id: 9, text: "मैं ज्यादातर अपने नोट्स की जगह दोस्तों के नोट्स पर निर्भर रहता हूं।", responseType: 'always-never', domain: 1, subdomain: 'कक्षा और कोचिंग', itemType: 'P' },
    { id: 10, text: "जब शिक्षक अचानक मुझसे सवाल पूछते हैं तो मैं बहुत घबरा जाता हूं।", responseType: 'always-never', domain: 1, subdomain: 'कक्षा और कोचिंग', itemType: 'P' },

    // स्व-अध्ययन और समय (11-20)
    { id: 11, text: "मैं पढ़ाई को टालता रहता हूं और बहुत देर से शुरू करता हूं।", responseType: 'always-never', domain: 1, subdomain: 'स्व-अध्ययन और समय', itemType: 'P' },
    { id: 12, text: "मुझे निश्चित दैनिक समय-सारणी का पालन करना कठिन लगता है।", responseType: 'always-never', domain: 1, subdomain: 'स्व-अध्ययन और समय', itemType: 'P' },
    { id: 13, text: "फोन / सोशल मीडिया आसानी से मेरी पढ़ाई का मूड तोड़ देते हैं।", responseType: 'always-never', domain: 1, subdomain: 'स्व-अध्ययन और समय', itemType: 'P' },
    { id: 14, text: "मैं किताबों के साथ बैठता हूं, लेकिन मेरा दिमाग कहीं और होता है।", responseType: 'always-never', domain: 1, subdomain: 'स्व-अध्ययन और समय', itemType: 'P' },
    { id: 15, text: "मैं गंभीरता से तभी पढ़ता हूं जब परीक्षाएं बहुत नजदीक हों।", responseType: 'always-never', domain: 1, subdomain: 'स्व-अध्ययन और समय', itemType: 'P' },
    { id: 16, text: "समय बर्बाद करने के बाद मुझे अपराधबोध होता है, लेकिन फिर भी दोहराता हूं।", responseType: 'always-never', domain: 1, subdomain: 'स्व-अध्ययन और समय', itemType: 'P' },
    { id: 17, text: "मैं एक अध्याय शुरू करता हूं और फिर पूरा किए बिना दूसरे पर कूद जाता हूं।", responseType: 'always-never', domain: 1, subdomain: 'स्व-अध्ययन और समय', itemType: 'P' },
    { id: 18, text: "मुझे नहीं पता कि मैं रोज कितने घंटे वास्तविक, केंद्रित अध्ययन करता हूं।", responseType: 'always-never', domain: 1, subdomain: 'स्व-अध्ययन और समय', itemType: 'P' },
    { id: 19, text: "मैं शायद ही उसी दिन दोहराता हूं जो कक्षा में सीखा।", responseType: 'always-never', domain: 1, subdomain: 'स्व-अध्ययन और समय', itemType: 'P' },
    { id: 20, text: "मैं चाहता हूं कि कोई मुझे पढ़ाई के लिए कदम-दर-कदम मार्गदर्शन दे।", responseType: 'always-never', domain: 1, subdomain: 'स्व-अध्ययन और समय', itemType: 'P' },

    // परीक्षा और अंक (21-30)
    { id: 21, text: "परीक्षा से पहले मेरा तनाव बहुत बढ़ जाता है।", responseType: 'always-never', domain: 1, subdomain: 'परीक्षा और अंक', itemType: 'P' },
    { id: 22, text: "परीक्षा में मैं वे चीजें भूल जाता हूं जो घर पर याद थीं।", responseType: 'always-never', domain: 1, subdomain: 'परीक्षा और अंक', itemType: 'P' },
    { id: 23, text: "मेरे अंक मेरी मेहनत से मेल नहीं खाते।", responseType: 'always-never', domain: 1, subdomain: 'परीक्षा और अंक', itemType: 'P' },
    { id: 24, text: "एक खराब पेपर बाकी सभी पेपरों के लिए मेरा मूड खराब कर देता है।", responseType: 'always-never', domain: 1, subdomain: 'परीक्षा और अंक', itemType: 'P' },
    { id: 25, text: "मुझे लगता है कि बोर्ड परीक्षा का परिणाम मेरे लिए कई दरवाजे बंद कर देगा।", responseType: 'always-never', domain: 1, subdomain: 'परीक्षा और अंक', itemType: 'P' },
    { id: 26, text: "मैं लगातार अपने अंकों की तुलना टॉपर्स से करता रहता हूं।", responseType: 'always-never', domain: 1, subdomain: 'परीक्षा और अंक', itemType: 'P' },
    { id: 27, text: "कभी-कभी मुझे लगता है \"चाहे मैं कुछ भी करूं, मैं अच्छे अंक नहीं ला सकता।\"", responseType: 'always-never', domain: 1, subdomain: 'परीक्षा और अंक', itemType: 'P' },
    { id: 28, text: "मुझे कई टेस्ट सीरीज और अतिरिक्त परीक्षाओं में शामिल होने का दबाव महसूस होता है।", responseType: 'always-never', domain: 1, subdomain: 'परीक्षा और अंक', itemType: 'P' },
    { id: 29, text: "मुझे भ्रम रहता है कि किन किताबों या टेस्ट सीरीज पर ध्यान दूं।", responseType: 'always-never', domain: 1, subdomain: 'परीक्षा और अंक', itemType: 'P' },
    { id: 30, text: "मुझे लगता है कि मुझे अपनी पढ़ाई को स्मार्ट तरीके से योजना बनाने में मदद चाहिए।", responseType: 'always-never', domain: 1, subdomain: 'परीक्षा और अंक', itemType: 'P' },

    // Domain 2: भावनाएं, स्वास्थ्य और सहायता (30 प्रश्न)
    // भावनाएं और प्रेरणा (31-40)
    { id: 31, text: "मैं कई दिनों अपने भविष्य को लेकर चिंतित महसूस करता हूं।", responseType: 'always-never', domain: 2, subdomain: 'भावनाएं और प्रेरणा', itemType: 'P' },
    { id: 32, text: "कई दिन मैं बिना किसी स्पष्ट कारण के उदास या \"खाली\" महसूस करता हूं।", responseType: 'always-never', domain: 2, subdomain: 'भावनाएं और प्रेरणा', itemType: 'P' },
    { id: 33, text: "पढ़ाई में छोटी गलतियां मेरा पूरा दिन खराब कर सकती हैं।", responseType: 'always-never', domain: 2, subdomain: 'भावनाएं और प्रेरणा', itemType: 'P' },
    { id: 34, text: "मुझे लगता है कि मैं दूसरों की तुलना में काफी अच्छा नहीं हूं।", responseType: 'always-never', domain: 2, subdomain: 'भावनाएं और प्रेरणा', itemType: 'P' },
    { id: 35, text: "कभी-कभी मुझे पढ़ाई छोड़ देने का मन करता है।", responseType: 'always-never', domain: 2, subdomain: 'भावनाएं और प्रेरणा', itemType: 'P' },
    { id: 36, text: "मैं अपने शौक पहले से कम आनंद लेता हूं।", responseType: 'always-never', domain: 2, subdomain: 'भावनाएं और प्रेरणा', itemType: 'P' },
    { id: 37, text: "पढ़ाई के दबाव के कारण मैं घर पर जल्दी गुस्सा हो जाता हूं।", responseType: 'always-never', domain: 2, subdomain: 'भावनाएं और प्रेरणा', itemType: 'P' },
    { id: 38, text: "जब मैं दूसरों को बेहतर करते देखता हूं तो मेरा आत्मविश्वास कम हो जाता है।", responseType: 'always-never', domain: 2, subdomain: 'भावनाएं और प्रेरणा', itemType: 'P' },
    { id: 39, text: "मुझे लगता है कि मुझे हर चीज में \"परफेक्ट\" होना चाहिए।", responseType: 'always-never', domain: 2, subdomain: 'भावनाएं और प्रेरणा', itemType: 'P' },
    { id: 40, text: "खाली समय में भी मेरा दिमाग पूरी तरह आराम नहीं करता।", responseType: 'always-never', domain: 2, subdomain: 'भावनाएं और प्रेरणा', itemType: 'P' },

    // नींद, शरीर और ऊर्जा (41-50)
    { id: 41, text: "मैं फोन या पढ़ाई के कारण देर से सोता हूं।", responseType: 'always-never', domain: 2, subdomain: 'नींद, शरीर और ऊर्जा', itemType: 'P' },
    { id: 42, text: "मुझे कक्षा या कोचिंग में बहुत नींद आती है।", responseType: 'always-never', domain: 2, subdomain: 'नींद, शरीर और ऊर्जा', itemType: 'P' },
    { id: 43, text: "जब मैं तनावग्रस्त होता हूं, तो मुझे सिरदर्द या शरीर में दर्द होता है।", responseType: 'always-never', domain: 2, subdomain: 'नींद, शरीर और ऊर्जा', itemType: 'P' },
    { id: 44, text: "मैं कक्षाओं के कारण भोजन छोड़ देता हूं या जल्दबाजी में खाता हूं।", responseType: 'always-never', domain: 2, subdomain: 'नींद, शरीर और ऊर्जा', itemType: 'P' },
    { id: 45, text: "मैं छोटी सैर के लिए भी बहुत थका हुआ महसूस करता हूं।", responseType: 'always-never', domain: 2, subdomain: 'नींद, शरीर और ऊर्जा', itemType: 'P' },
    { id: 46, text: "मुझे शायद ही कभी ठीक से आराम करने के लिए पूरा दिन मिलता है।", responseType: 'always-never', domain: 2, subdomain: 'नींद, शरीर और ऊर्जा', itemType: 'P' },
    { id: 47, text: "पढ़ाई या परीक्षा के दौरान मेरी ऊर्जा अचानक गिर जाती है।", responseType: 'always-never', domain: 2, subdomain: 'नींद, शरीर और ऊर्जा', itemType: 'P' },
    { id: 48, text: "कई दिन मैं पूरी तरह \"थका हुआ\" या बर्नआउट महसूस करता हूं।", responseType: 'always-never', domain: 2, subdomain: 'नींद, शरीर और ऊर्जा', itemType: 'P' },
    { id: 49, text: "मैं मुख्य रूप से तनाव से बचने के लिए फोन / OTT का उपयोग करता हूं।", responseType: 'always-never', domain: 2, subdomain: 'नींद, शरीर और ऊर्जा', itemType: 'P' },
    { id: 50, text: "देर रात फोन इस्तेमाल करने के बाद, अगला दिन बहुत धीमा चलता है।", responseType: 'always-never', domain: 2, subdomain: 'नींद, शरीर और ऊर्जा', itemType: 'P' },

    // परिवार, दोस्त और सहायता (51-60)
    { id: 51, text: "मेरे लिए माता-पिता के साथ अपनी वास्तविक चिंताएं साझा करना कठिन है।", responseType: 'always-never', domain: 2, subdomain: 'परिवार, दोस्त और सहायता', itemType: 'P' },
    { id: 52, text: "मुझे लगता है कि मेरा परिवार मेरी भावनाओं से ज्यादा अंकों को देखता है।", responseType: 'always-never', domain: 2, subdomain: 'परिवार, दोस्त और सहायता', itemType: 'P' },
    { id: 53, text: "जब रिश्तेदार अंकों या स्ट्रीम के बारे में पूछते हैं तो मुझे असहज महसूस होता है।", responseType: 'always-never', domain: 2, subdomain: 'परिवार, दोस्त और सहायता', itemType: 'P' },
    { id: 54, text: "मैं अपने संघर्षों को दोस्तों से छुपाता हूं।", responseType: 'always-never', domain: 2, subdomain: 'परिवार, दोस्त और सहायता', itemType: 'P' },
    { id: 55, text: "मुझे लगता है कि कोई भी पूरी तरह से नहीं समझता कि मुझे कितना दबाव महसूस होता है।", responseType: 'always-never', domain: 2, subdomain: 'परिवार, दोस्त और सहायता', itemType: 'P' },
    { id: 56, text: "मैं चाहता हूं कि मेरे पास बात करने के लिए कोई तटस्थ व्यक्ति (जैसे काउंसलर) हो।", responseType: 'always-never', domain: 2, subdomain: 'परिवार, दोस्त और सहायता', itemType: 'P' },
    { id: 57, text: "मुझे परिवार से कुछ करियर (जैसे डॉक्टर/CA) के लिए मजबूत दबाव महसूस होता है।", responseType: 'always-never', domain: 2, subdomain: 'परिवार, दोस्त और सहायता', itemType: 'P' },
    { id: 58, text: "घर पर तनाव या झगड़े मेरी पढ़ाई में बाधा डालते हैं।", responseType: 'always-never', domain: 2, subdomain: 'परिवार, दोस्त और सहायता', itemType: 'P' },
    { id: 59, text: "जब कोई बिना निर्णय के सिर्फ सुनता है तो मुझे बेहतर महसूस होता है।", responseType: 'always-never', domain: 2, subdomain: 'परिवार, दोस्त और सहायता', itemType: 'S' },
    { id: 60, text: "मैं तनाव और भावनाओं को प्रबंधित करने के सरल तरीके सीखने के लिए तैयार हूं।", responseType: 'always-never', domain: 2, subdomain: 'परिवार, दोस्त और सहायता', itemType: 'S' },

    // Domain 3: करियर स्पष्टता और पथ (30 प्रश्न)
    // स्ट्रीम और विषय (61-70)
    { id: 61, text: "मुझे स्पष्ट रूप से पता है कि मैंने अपनी वर्तमान स्ट्रीम क्यों चुनी।", responseType: 'always-never', domain: 3, subdomain: 'स्ट्रीम और विषय', itemType: 'S' },
    { id: 62, text: "मुझे लगता है कि मेरे मुख्य विषय मेरी ताकत और रुचियों से मेल खाते हैं।", responseType: 'always-never', domain: 3, subdomain: 'स्ट्रीम और विषय', itemType: 'S' },
    { id: 63, text: "मैं उन विषयों में फंसा हुआ महसूस करता हूं जो मुझे पसंद नहीं हैं लेकिन पढ़ने होते हैं।", responseType: 'always-never', domain: 3, subdomain: 'स्ट्रीम और विषय', itemType: 'P' },
    { id: 64, text: "मैं अक्सर सोचता हूं कि कोई दूसरी स्ट्रीम मेरे लिए बेहतर हो सकती थी।", responseType: 'always-never', domain: 3, subdomain: 'स्ट्रीम और विषय', itemType: 'P' },
    { id: 65, text: "मुझे पता है कि मुझे कौन से विषय पसंद हैं, भले ही अंक बहुत अच्छे न हों।", responseType: 'always-never', domain: 3, subdomain: 'स्ट्रीम और विषय', itemType: 'S' },
    { id: 66, text: "मैंने अपनी स्ट्रीम मुख्य रूप से इसलिए चुनी क्योंकि दूसरों ने मुझे कहा था।", responseType: 'always-never', domain: 3, subdomain: 'स्ट्रीम और विषय', itemType: 'P' },
    { id: 67, text: "मुझे कोर्स या स्ट्रीम बदलने से डर लगता है भले ही मैं खुश नहीं हूं।", responseType: 'always-never', domain: 3, subdomain: 'स्ट्रीम और विषय', itemType: 'P' },
    { id: 68, text: "मैं स्पष्ट रूप से कह सकता हूं कि मुझे प्रत्येक विषय में क्या पसंद और नापसंद है।", responseType: 'always-never', domain: 3, subdomain: 'स्ट्रीम और विषय', itemType: 'S' },
    { id: 69, text: "मैं देखता हूं कि मेरे विषय कुछ भविष्य की नौकरियों से कैसे जुड़ते हैं।", responseType: 'always-never', domain: 3, subdomain: 'स्ट्रीम और विषय', itemType: 'S' },
    { id: 70, text: "मुझे लगता है कि मेरे अंक मेरी वास्तविक प्रतिभा नहीं दिखाते।", responseType: 'always-never', domain: 3, subdomain: 'स्ट्रीम और विषय', itemType: 'P' },

    // करियर जागरूकता और निर्णय (71-80)
    { id: 71, text: "मुझे अपनी स्ट्रीम के लिए 12वीं के बाद कम से कम कुछ करियर विकल्प पता हैं।", responseType: 'always-never', domain: 3, subdomain: 'करियर जागरूकता और निर्णय', itemType: 'S' },
    { id: 72, text: "मैं कई अलग-अलग करियर विकल्पों के बीच भ्रमित महसूस करता हूं।", responseType: 'always-never', domain: 3, subdomain: 'करियर जागरूकता और निर्णय', itemType: 'P' },
    { id: 73, text: "मुझे लगता है कि मुझे करियर के बारे में स्पष्ट, सही जानकारी नहीं मिलती।", responseType: 'always-never', domain: 3, subdomain: 'करियर जागरूकता और निर्णय', itemType: 'P' },
    { id: 74, text: "मैं करियर विचारों के लिए ज्यादातर दोस्तों या सोशल मीडिया पर निर्भर रहता हूं।", responseType: 'always-never', domain: 3, subdomain: 'करियर जागरूकता और निर्णय', itemType: 'P' },
    { id: 75, text: "मुझे डॉक्टर / इंजीनियर / CA / सरकारी नौकरी से परे कुछ करियर पता हैं।", responseType: 'always-never', domain: 3, subdomain: 'करियर जागरूकता और निर्णय', itemType: 'S' },
    { id: 76, text: "प्रवेश परीक्षाएं और कट-ऑफ मुझे बहुत भ्रमित करते हैं।", responseType: 'always-never', domain: 3, subdomain: 'करियर जागरूकता और निर्णय', itemType: 'P' },
    { id: 77, text: "मुझे यकीन नहीं है कि कौन सी प्रवेश परीक्षाएं मेरी रुचियों से मेल खाती हैं।", responseType: 'always-never', domain: 3, subdomain: 'करियर जागरूकता और निर्णय', itemType: 'P' },
    { id: 78, text: "मुझे लगता है कि मैं अपने करियर के बारे में सोचने में देर कर रहा हूं।", responseType: 'always-never', domain: 3, subdomain: 'करियर जागरूकता और निर्णय', itemType: 'P' },
    { id: 79, text: "मुझे लगता है कि मुझे अपनी रुचि से ज्यादा \"सुरक्षित\" करियर के लिए धकेला जाता है।", responseType: 'always-never', domain: 3, subdomain: 'करियर जागरूकता और निर्णय', itemType: 'P' },
    { id: 80, text: "मैं चाहता हूं कि कोई मुझे मेरी ताकत के आधार पर 12वीं के बाद स्पष्ट रास्ते दिखाए।", responseType: 'always-never', domain: 3, subdomain: 'करियर जागरूकता और निर्णय', itemType: 'P' },

    // मूल्य, सपने और व्यावहारिक मुद्दे (81-90)
    { id: 81, text: "मुझे पता है कि मैं किस तरह की जिंदगी चाहता हूं (उदाहरण: मदद करना, रचनात्मक, स्थिर, उच्च कमाई)।", responseType: 'always-never', domain: 3, subdomain: 'मूल्य, सपने और व्यावहारिक मुद्दे', itemType: 'S' },
    { id: 82, text: "मेरे परिवार के सपने और मेरे सपने बहुत अलग हैं।", responseType: 'always-never', domain: 3, subdomain: 'मूल्य, सपने और व्यावहारिक मुद्दे', itemType: 'P' },
    { id: 83, text: "घर पर पैसे की सीमाएं मेरे कोर्स या कॉलेज की पसंद को प्रभावित करती हैं।", responseType: 'always-never', domain: 3, subdomain: 'मूल्य, सपने और व्यावहारिक मुद्दे', itemType: 'P' },
    { id: 84, text: "मुझे चिंता है कि मेरा परिवार मेरे सपनों के कोर्स की फीस संभाल सकता है या नहीं।", responseType: 'always-never', domain: 3, subdomain: 'मूल्य, सपने और व्यावहारिक मुद्दे', itemType: 'P' },
    { id: 85, text: "मैं एक ऐसा करियर चाहता हूं जो मेरी रुचि और मेरे परिवार की स्थिति दोनों के अनुकूल हो।", responseType: 'always-never', domain: 3, subdomain: 'मूल्य, सपने और व्यावहारिक मुद्दे', itemType: 'S' },
    { id: 86, text: "मुझे \"गलत\" करियर चुनाव करने का डर लगता है।", responseType: 'always-never', domain: 3, subdomain: 'मूल्य, सपने और व्यावहारिक मुद्दे', itemType: 'P' },
    { id: 87, text: "मैं जरूरत पड़ने पर डिप्लोमा, कौशल कोर्स या दूरस्थ शिक्षा जैसे विकल्पों के लिए खुला हूं।", responseType: 'always-never', domain: 3, subdomain: 'मूल्य, सपने और व्यावहारिक मुद्दे', itemType: 'S' },
    { id: 88, text: "मुझे अपने क्षेत्र के लिए महाराष्ट्र में कम से कम कुछ अच्छे कॉलेज या कोर्स पता हैं।", responseType: 'always-never', domain: 3, subdomain: 'मूल्य, सपने और व्यावहारिक मुद्दे', itemType: 'S' },
    { id: 89, text: "मुझे उम्मीद है कि सही मार्गदर्शन से मैं अपना रास्ता खोज सकता हूं।", responseType: 'always-never', domain: 3, subdomain: 'मूल्य, सपने और व्यावहारिक मुद्दे', itemType: 'S' },
    { id: 90, text: "मैं चाहता हूं कि मेरा काउंसलर मुझे 12वीं के बाद स्पष्ट, व्यावहारिक विकल्प दे।", responseType: 'always-never', domain: 3, subdomain: 'मूल्य, सपने और व्यावहारिक मुद्दे', itemType: 'S' },
];

export const seniorCareerCounsellingQuestions: SeniorCareerCounsellingQuestions = {
    en: seniorCareerCounsellingQuestionsEn,
    hi: seniorCareerCounsellingQuestionsHi
};

// Scoring helper functions with P/S logic
export const calculateSeniorScore = (answer: string, itemType: 'P' | 'S'): number => {
    // Problem items (P): Always = 3, Sometimes = 2, Never = 1
    // Strength items (S, reverse-scored): Always = 1, Sometimes = 2, Never = 3

    if (itemType === 'P') {
        switch (answer) {
            case 'always': return 3;
            case 'sometimes': return 2;
            case 'never': return 1;
            default: return 0;
        }
    } else { // itemType === 'S'
        switch (answer) {
            case 'always': return 1;
            case 'sometimes': return 2;
            case 'never': return 3;
            default: return 0;
        }
    }
};

export const calculateSeniorDomainScore = (answers: { [key: number]: string }): {
    domain1: number;
    domain2: number;
    domain3: number;
    domain1Percentage: number;
    domain2Percentage: number;
    domain3Percentage: number;
} => {
    let domain1Total = 0;
    let domain2Total = 0;
    let domain3Total = 0;

    // Calculate totals for each domain
    seniorCareerCounsellingQuestionsEn.forEach(question => {
        const answer = answers[question.id];
        if (answer) {
            const score = calculateSeniorScore(answer, question.itemType);
            if (question.domain === 1) domain1Total += score;
            else if (question.domain === 2) domain2Total += score;
            else if (question.domain === 3) domain3Total += score;
        }
    });

    // Convert to percentage (max per domain is 90 points: 30 questions × 3 points)
    const domain1Percentage = Math.round((domain1Total / 90) * 100);
    const domain2Percentage = Math.round((domain2Total / 90) * 100);
    const domain3Percentage = Math.round((domain3Total / 90) * 100);

    return {
        domain1: domain1Total,
        domain2: domain2Total,
        domain3: domain3Total,
        domain1Percentage,
        domain2Percentage,
        domain3Percentage
    };
};

export const getSeniorBand = (percentage: number): { band: string; color: string; action: string } => {
    if (percentage <= 33) {
        return {
            band: 'Low Concern',
            color: '🟢 Green',
            action: 'Normal range, routine check-in'
        };
    } else if (percentage <= 66) {
        return {
            band: 'Moderate Concern',
            color: '🟡 Yellow',
            action: 'Needs targeted 1:1 session'
        };
    } else {
        return {
            band: 'High Concern',
            color: '🔴 Red',
            action: 'Priority counselling + parent call'
        };
    }
};
