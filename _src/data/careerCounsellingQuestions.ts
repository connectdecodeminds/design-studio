// Career Counselling Assessment for 9th and 10th Standard Students
// 90 Total Questions: 30 per domain
// Domain 1: Study Challenges (30 questions)
// Domain 2: Worry and Feelings (30 questions)
// Domain 3: Life and Dream Problems (30 questions)

export type ResponseType = 'always-never' | 'yes-no';

export interface Question {
    id: number;
    text: string;
    responseType: ResponseType;
    domain: 1 | 2 | 3;
    subdomain?: string;
}

export interface CareerCounsellingQuestions {
    en: Question[];
    hi: Question[];
}

// English Version
export const careerCounsellingQuestionsEn: Question[] = [
    // Domain 1: Study Challenges (30 questions)
    // Class Focus Problems (1-6)
    { id: 1, text: "I feel my mind jumps around a lot during class.", responseType: 'always-never', domain: 1, subdomain: 'Class Focus Problems' },
    { id: 2, text: "Sometimes my thoughts take me away from what the teacher says.", responseType: 'yes-no', domain: 1, subdomain: 'Class Focus Problems' },
    { id: 3, text: "I often read the same page many times to get it.", responseType: 'always-never', domain: 1, subdomain: 'Class Focus Problems' },
    { id: 4, text: "Sometimes I stop studying quickly because I need breaks.", responseType: 'yes-no', domain: 1, subdomain: 'Class Focus Problems' },
    { id: 5, text: "Noises around me make it hard for me to keep listening.", responseType: 'always-never', domain: 1, subdomain: 'Class Focus Problems' },
    { id: 6, text: "Hard topics make me feel bored or lost in class.", responseType: 'yes-no', domain: 1, subdomain: 'Class Focus Problems' },

    // Homework Struggles (7-12)
    { id: 7, text: "I feel like homework piles up too much for me.", responseType: 'always-never', domain: 1, subdomain: 'Homework Struggles' },
    { id: 8, text: "Sometimes I skip writing or updating my notebook.", responseType: 'yes-no', domain: 1, subdomain: 'Homework Struggles' },
    { id: 9, text: "I often start my homework very late at night.", responseType: 'always-never', domain: 1, subdomain: 'Homework Struggles' },
    { id: 10, text: "By evening, I forget what we learned in school.", responseType: 'yes-no', domain: 1, subdomain: 'Homework Struggles' },
    { id: 11, text: "Not having a fixed study time makes me feel lost.", responseType: 'always-never', domain: 1, subdomain: 'Homework Struggles' },
    { id: 12, text: "I worry a lot about missing homework deadlines.", responseType: 'yes-no', domain: 1, subdomain: 'Homework Struggles' },

    // Test Worries (13-18)
    { id: 13, text: "Tests come too fast before I feel ready for them.", responseType: 'always-never', domain: 1, subdomain: 'Test Worries' },
    { id: 14, text: "My lessons are not finished before the test starts.", responseType: 'yes-no', domain: 1, subdomain: 'Test Worries' },
    { id: 15, text: "During tests, I forget what I studied before.", responseType: 'always-never', domain: 1, subdomain: 'Test Worries' },
    { id: 16, text: "I never have enough time to study before tests.", responseType: 'yes-no', domain: 1, subdomain: 'Test Worries' },
    { id: 17, text: "I often forget to make notes for my studies.", responseType: 'always-never', domain: 1, subdomain: 'Test Worries' },
    { id: 18, text: "My plans for tests get mixed up easily.", responseType: 'yes-no', domain: 1, subdomain: 'Test Worries' },

    // Hard Lessons (19-24)
    { id: 19, text: "Maths and Science topics do not make sense to me.", responseType: 'always-never', domain: 1, subdomain: 'Hard Lessons' },
    { id: 20, text: "I try hard but some lessons still do not work.", responseType: 'yes-no', domain: 1, subdomain: 'Hard Lessons' },
    { id: 21, text: "Reading books alone confuses me a lot.", responseType: 'always-never', domain: 1, subdomain: 'Hard Lessons' },
    { id: 22, text: "Even easy things need extra help from others.", responseType: 'yes-no', domain: 1, subdomain: 'Hard Lessons' },
    { id: 23, text: "I cannot explain what I know in my own words.", responseType: 'always-never', domain: 1, subdomain: 'Hard Lessons' },
    { id: 24, text: "Bad marks do not show me the real problem.", responseType: 'yes-no', domain: 1, subdomain: 'Hard Lessons' },

    // Phone and Time Issues (25-30)
    { id: 25, text: "My phone stops me from opening my books.", responseType: 'always-never', domain: 1, subdomain: 'Phone and Time Issues' },
    { id: 26, text: "I wait a long time before I start studying.", responseType: 'yes-no', domain: 1, subdomain: 'Phone and Time Issues' },
    { id: 27, text: "My day feels too full with no good balance.", responseType: 'always-never', domain: 1, subdomain: 'Phone and Time Issues' },
    { id: 28, text: "I spend more time playing than studying.", responseType: 'yes-no', domain: 1, subdomain: 'Phone and Time Issues' },
    { id: 29, text: "A messy place stops me from working well.", responseType: 'always-never', domain: 1, subdomain: 'Phone and Time Issues' },
    { id: 30, text: "I cannot control my own study time each day.", responseType: 'yes-no', domain: 1, subdomain: 'Phone and Time Issues' },

    // Domain 2: Worry and Feelings (30 questions)
    // Marks and Pressure (31-40)
    { id: 31, text: "Thinking about marks worries me a lot.", responseType: 'always-never', domain: 2, subdomain: 'Marks and Pressure' },
    { id: 32, text: "Bad marks ruin my whole day for me.", responseType: 'yes-no', domain: 2, subdomain: 'Marks and Pressure' },
    { id: 33, text: "School plus extra classes feel too much for me.", responseType: 'always-never', domain: 2, subdomain: 'Marks and Pressure' },
    { id: 34, text: "My friends' good marks make me feel bad.", responseType: 'yes-no', domain: 2, subdomain: 'Marks and Pressure' },
    { id: 35, text: "My family wants me to be number one always.", responseType: 'always-never', domain: 2, subdomain: 'Marks and Pressure' },
    { id: 36, text: "The big race for the future scares me.", responseType: 'yes-no', domain: 2, subdomain: 'Marks and Pressure' },
    { id: 37, text: "One bad test stays in my mind for long.", responseType: 'always-never', domain: 2, subdomain: 'Marks and Pressure' },
    { id: 38, text: "I push myself too much just for marks.", responseType: 'yes-no', domain: 2, subdomain: 'Marks and Pressure' },
    { id: 39, text: "Worry gives me pain in my head or tummy.", responseType: 'always-never', domain: 2, subdomain: 'Marks and Pressure' },
    { id: 40, text: "Always studying makes me feel very tired.", responseType: 'yes-no', domain: 2, subdomain: 'Marks and Pressure' },

    // Sleep Problems (41-50)
    { id: 41, text: "Late nights mean I do not sleep well.", responseType: 'always-never', domain: 2, subdomain: 'Sleep Problems' },
    { id: 42, text: "In the morning, I feel sleepy and slow.", responseType: 'yes-no', domain: 2, subdomain: 'Sleep Problems' },
    { id: 43, text: "Worries at night do not let me sleep.", responseType: 'always-never', domain: 2, subdomain: 'Sleep Problems' },
    { id: 44, text: "I feel sleepy a lot during class time.", responseType: 'yes-no', domain: 2, subdomain: 'Sleep Problems' },
    { id: 45, text: "There is no rest time between my classes.", responseType: 'always-never', domain: 2, subdomain: 'Sleep Problems' },
    { id: 46, text: "Using phone before bed feels bad for sleep.", responseType: 'yes-no', domain: 2, subdomain: 'Sleep Problems' },
    { id: 47, text: "My busy day leaves me with no energy.", responseType: 'always-never', domain: 2, subdomain: 'Sleep Problems' },
    { id: 48, text: "I do not get time to chill and relax.", responseType: 'yes-no', domain: 2, subdomain: 'Sleep Problems' },
    { id: 49, text: "Bad sleep makes my class time worse.", responseType: 'always-never', domain: 2, subdomain: 'Sleep Problems' },
    { id: 50, text: "My energy goes away while studying.", responseType: 'yes-no', domain: 2, subdomain: 'Sleep Problems' },

    // Happy Mood Issues (51-60)
    { id: 51, text: "I feel sad sometimes with no clear reason.", responseType: 'always-never', domain: 2, subdomain: 'Happy Mood Issues' },
    { id: 52, text: "When I worry, I stay quiet all day.", responseType: 'yes-no', domain: 2, subdomain: 'Happy Mood Issues' },
    { id: 53, text: "It is hard to tell my family about worries.", responseType: 'always-never', domain: 2, subdomain: 'Happy Mood Issues' },
    { id: 54, text: "I have fewer fun days than before.", responseType: 'yes-no', domain: 2, subdomain: 'Happy Mood Issues' },
    { id: 55, text: "Thinking too much takes away my confidence.", responseType: 'always-never', domain: 2, subdomain: 'Happy Mood Issues' },
    { id: 56, text: "No one sees when I am worried.", responseType: 'yes-no', domain: 2, subdomain: 'Happy Mood Issues' },
    { id: 57, text: "I get angry quickly at home because of pressure.", responseType: 'always-never', domain: 2, subdomain: 'Happy Mood Issues' },
    { id: 58, text: "Making plans does not help my worries.", responseType: 'yes-no', domain: 2, subdomain: 'Happy Mood Issues' },
    { id: 59, text: "My happy mood goes away very fast.", responseType: 'always-never', domain: 2, subdomain: 'Happy Mood Issues' },
    { id: 60, text: "A bad day stays with me for too long.", responseType: 'yes-no', domain: 2, subdomain: 'Happy Mood Issues' },

    // Domain 3: Life and Dream Problems (30 questions)
    // Going to School Issues (61-70)
    { id: 61, text: "The road to school tires me out every day.", responseType: 'always-never', domain: 3, subdomain: 'Going to School Issues' },
    { id: 62, text: "Long travel means no time left for study.", responseType: 'yes-no', domain: 3, subdomain: 'Going to School Issues' },
    { id: 63, text: "I worry that the road is not safe for me.", responseType: 'always-never', domain: 3, subdomain: 'Going to School Issues' },
    { id: 64, text: "Classes go one after another with no stop.", responseType: 'yes-no', domain: 3, subdomain: 'Going to School Issues' },
    { id: 65, text: "Weekend classes fill up my whole day.", responseType: 'always-never', domain: 3, subdomain: 'Going to School Issues' },
    { id: 66, text: "Traffic jams stop my time and plans.", responseType: 'yes-no', domain: 3, subdomain: 'Going to School Issues' },
    { id: 67, text: "Handling road travel plus study is hard.", responseType: 'always-never', domain: 3, subdomain: 'Going to School Issues' },
    { id: 68, text: "Road worries stay with me in class.", responseType: 'yes-no', domain: 3, subdomain: 'Going to School Issues' },
    { id: 69, text: "Night classes mean no time at home.", responseType: 'always-never', domain: 3, subdomain: 'Going to School Issues' },
    { id: 70, text: "No time is left for my own fun.", responseType: 'yes-no', domain: 3, subdomain: 'Going to School Issues' },

    // Friends and Phone Pressures (71-80)
    { id: 71, text: "My friends do better and I feel small.", responseType: 'always-never', domain: 3, subdomain: 'Friends and Phone Pressures' },
    { id: 72, text: "Chat groups stop my quiet study time.", responseType: 'yes-no', domain: 3, subdomain: 'Friends and Phone Pressures' },
    { id: 73, text: "Phone shows lives that look better than mine.", responseType: 'always-never', domain: 3, subdomain: 'Friends and Phone Pressures' },
    { id: 74, text: "Friends push me to make bad choices.", responseType: 'yes-no', domain: 3, subdomain: 'Friends and Phone Pressures' },
    { id: 75, text: "My friends do not understand me well.", responseType: 'always-never', domain: 3, subdomain: 'Friends and Phone Pressures' },
    { id: 76, text: "Online things take away my real focus.", responseType: 'yes-no', domain: 3, subdomain: 'Friends and Phone Pressures' },
    { id: 77, text: "Laughs about my scores hurt me a lot.", responseType: 'always-never', domain: 3, subdomain: 'Friends and Phone Pressures' },
    { id: 78, text: "It is hard to stop using my phone.", responseType: 'yes-no', domain: 3, subdomain: 'Friends and Phone Pressures' },
    { id: 79, text: "Friend groups do not help my studies.", responseType: 'always-never', domain: 3, subdomain: 'Friends and Phone Pressures' },
    { id: 80, text: "No one to share my fears with.", responseType: 'yes-no', domain: 3, subdomain: 'Friends and Phone Pressures' },

    // Dream Path Confusions (81-90)
    { id: 81, text: "Paths like Science or Arts are not clear to me.", responseType: 'always-never', domain: 3, subdomain: 'Dream Path Confusions' },
    { id: 82, text: "My family chooses my path for me.", responseType: 'yes-no', domain: 3, subdomain: 'Dream Path Confusions' },
    { id: 83, text: "Many paths mix up everything in my head.", responseType: 'always-never', domain: 3, subdomain: 'Dream Path Confusions' },
    { id: 84, text: "My skills do not match any training paths.", responseType: 'yes-no', domain: 3, subdomain: 'Dream Path Confusions' },
    { id: 85, text: "Diploma or tech roads feel foggy to me.", responseType: 'always-never', domain: 3, subdomain: 'Dream Path Confusions' },
    { id: 86, text: "They push me to IT, art, or job paths.", responseType: 'yes-no', domain: 3, subdomain: 'Dream Path Confusions' },
    { id: 87, text: "What I like does not match my path pick.", responseType: 'always-never', domain: 3, subdomain: 'Dream Path Confusions' },
    { id: 88, text: "Tips about jobs come to me too late.", responseType: 'yes-no', domain: 3, subdomain: 'Dream Path Confusions' },
    { id: 89, text: "Computer or business options make no sense.", responseType: 'always-never', domain: 3, subdomain: 'Dream Path Confusions' },
    { id: 90, text: "My dream talks stay locked inside me.", responseType: 'yes-no', domain: 3, subdomain: 'Dream Path Confusions' },
];

// Hindi Version
export const careerCounsellingQuestionsHi: Question[] = [
    // Domain 1: पढ़ाई की परेशानियाँ (30 प्रश्न)
    // क्लास में एकाग्रता की समस्या (1-6)
    { id: 1, text: "क्लास के दौरान मेरा दिमाग बहुत इधर-उधर भटकता रहता है।", responseType: 'always-never', domain: 1, subdomain: 'क्लास में एकाग्रता की समस्या' },
    { id: 2, text: "शिक्षक पढ़ा रहे होते हैं तो मेरे विचार कहीं और चले जाते हैं।", responseType: 'yes-no', domain: 1, subdomain: 'क्लास में एकाग्रता की समस्या' },
    { id: 3, text: "एक ही पेज को समझने के लिए मुझे कई बार पढ़ना पड़ता है।", responseType: 'always-never', domain: 1, subdomain: 'क्लास में एकाग्रता की समस्या' },
    { id: 4, text: "पढ़ते-पढ़ते जल्दी ही ब्रेक लेने का मन करने लगता है।", responseType: 'yes-no', domain: 1, subdomain: 'क्लास में एकाग्रता की समस्या' },
    { id: 5, text: "आसपास की आवाज़ें मेरी एकाग्रता तोड़ देती हैं।", responseType: 'always-never', domain: 1, subdomain: 'क्लास में एकाग्रता की समस्या' },
    { id: 6, text: "मुश्किल टॉपिक्स पढ़ते समय मैं ऊब जाता हूँ या भटक जाता हूँ।", responseType: 'yes-no', domain: 1, subdomain: 'क्लास में एकाग्रता की समस्या' },

    // होमवर्क की परेशानी (7-12)
    { id: 7, text: "होमवर्क इतना ज्यादा इकट्ठा हो जाता है कि संभालना मुश्किल हो जाता है।", responseType: 'always-never', domain: 1, subdomain: 'होमवर्क की परेशानी' },
    { id: 8, text: "कभी-कभी नोटबुक में लिखना या अपडेट करना भूल जाता हूँ।", responseType: 'yes-no', domain: 1, subdomain: 'होमवर्क की परेशानी' },
    { id: 9, text: "रात को बहुत देर से होमवर्क करना शुरू करता हूँ।", responseType: 'always-never', domain: 1, subdomain: 'होमवर्क की परेशानी' },
    { id: 10, text: "शाम होने तक स्कूल में जो पढ़ाया, वो भूल जाता हूँ।", responseType: 'yes-no', domain: 1, subdomain: 'होमवर्क की परेशानी' },
    { id: 11, text: "पढ़ाई का निश्चित समय न होने से भटकाव महसूस होता है।", responseType: 'always-never', domain: 1, subdomain: 'होमवर्क की परेशानी' },
    { id: 12, text: "होमवर्क समय पर न देने की चिंता बहुत सताती है।", responseType: 'yes-no', domain: 1, subdomain: 'होमवर्क की परेशानी' },

    // परीक्षा की चिंता (13-18)
    { id: 13, text: "परीक्षाएँ आने से पहले पूरी तैयारी नहीं हो पाती।", responseType: 'always-never', domain: 1, subdomain: 'परीक्षा की चिंता' },
    { id: 14, text: "परीक्षा शुरू होने से पहले सिलेबस खत्म नहीं हो पाता।", responseType: 'yes-no', domain: 1, subdomain: 'परीक्षा की चिंता' },
    { id: 15, text: "परीक्षा के दौरान पहले पढ़ी हुई चीजें भूल जाती हैं।", responseType: 'always-never', domain: 1, subdomain: 'परीक्षा की चिंता' },
    { id: 16, text: "परीक्षा से पहले पढ़ने के लिए पर्याप्त समय नहीं मिलता।", responseType: 'yes-no', domain: 1, subdomain: 'परीक्षा की चिंता' },
    { id: 17, text: "पढ़ाई के लिए नोट्स बनाने का काम भूल जाता हूँ।", responseType: 'always-never', domain: 1, subdomain: 'परीक्षा की चिंता' },
    { id: 18, text: "परीक्षा की तैयारी के प्लान बिगड़ जाते हैं।", responseType: 'yes-no', domain: 1, subdomain: 'परीक्षा की चिंता' },

    // मुश्किल पाठ्यक्रम (19-24)
    { id: 19, text: "गणित और विज्ञान के विषय समझ में नहीं आते।", responseType: 'always-never', domain: 1, subdomain: 'मुश्किल पाठ्यक्रम' },
    { id: 20, text: "बहुत मेहनत करने के बाद भी कुछ टॉपिक्स कठिन लगते हैं।", responseType: 'yes-no', domain: 1, subdomain: 'मुश्किल पाठ्यक्रम' },
    { id: 21, text: "किताबें अकेले पढ़ने पर बहुत उलझन होती है।", responseType: 'always-never', domain: 1, subdomain: 'मुश्किल पाठ्यक्रम' },
    { id: 22, text: "आसान चीजों के लिए भी दूसरों की सहायता चाहिए।", responseType: 'yes-no', domain: 1, subdomain: 'मुश्किल पाठ्यक्रम' },
    { id: 23, text: "अपने शब्दों में जो जानता हूँ, वो समझा नहीं पाता।", responseType: 'always-never', domain: 1, subdomain: 'मुश्किल पाठ्यक्रम' },
    { id: 24, text: "खराब अंक वास्तविक समस्या नहीं दर्शाते।", responseType: 'yes-no', domain: 1, subdomain: 'मुश्किल पाठ्यक्रम' },

    // फोन और समय प्रबंधन (25-30)
    { id: 25, text: "फोन का इस्तेमाल करने से किताबें खोलना भूल जाता हूँ।", responseType: 'always-never', domain: 1, subdomain: 'फोन और समय प्रबंधन' },
    { id: 26, text: "पढ़ाई शुरू करने से पहले लंबा समय व्यतीत हो जाता है।", responseType: 'yes-no', domain: 1, subdomain: 'फोन और समय प्रबंधन' },
    { id: 27, text: "दिनचर्या इतनी व्यस्त रहती है कि संतुलन नहीं बन पाता।", responseType: 'always-never', domain: 1, subdomain: 'फोन और समय प्रबंधन' },
    { id: 28, text: "पढ़ाई से अधिक समय खेल-कूद में बिताता हूँ।", responseType: 'yes-no', domain: 1, subdomain: 'फोन और समय प्रबंधन' },
    { id: 29, text: "अव्यवस्थित स्थान पढ़ाई में बाधा डालता है।", responseType: 'always-never', domain: 1, subdomain: 'फोन और समय प्रबंधन' },
    { id: 30, text: "अपने पढ़ाई के समय पर मेरा नियंत्रण नहीं रहता।", responseType: 'yes-no', domain: 1, subdomain: 'फोन और समय प्रबंधन' },

    // Domain 2: तनाव और भावनाएँ (30 प्रश्न)
    // अंकों का तनाव (31-40)
    { id: 31, text: "अंकों के बारे में सोचने से बहुत तनाव महसूस होता है।", responseType: 'always-never', domain: 2, subdomain: 'अंकों का तनाव' },
    { id: 32, text: "खराब अंक मिलने पर पूरा दिन खराब हो जाता है।", responseType: 'yes-no', domain: 2, subdomain: 'अंकों का तनाव' },
    { id: 33, text: "स्कूल और अतिरिक्त कक्षाओं का बोझ बहुत अधिक लगता है।", responseType: 'always-never', domain: 2, subdomain: 'अंकों का तनाव' },
    { id: 34, text: "मित्रों के अच्छे अंक मुझे बुरा लगने लगते हैं।", responseType: 'yes-no', domain: 2, subdomain: 'अंकों का तनाव' },
    { id: 35, text: "परिवार हमेशा मुझे प्रथम स्थान पर लाने की अपेक्षा रखता है।", responseType: 'always-never', domain: 2, subdomain: 'अंकों का तनाव' },
    { id: 36, text: "भविष्य की प्रतिस्पर्धा डरावनी लगती है।", responseType: 'yes-no', domain: 2, subdomain: 'अंकों का तनाव' },
    { id: 37, text: "एक असफल परीक्षा परीक्षण लंबे समय तक याद रहता है।", responseType: 'always-never', domain: 2, subdomain: 'अंकों का तनाव' },
    { id: 38, text: "केवल अंकों के लिए स्वयं पर बहुत दबाव डालता हूँ।", responseType: 'yes-no', domain: 2, subdomain: 'अंकों का तनाव' },
    { id: 39, text: "तनाव के कारण सिरदर्द या पेट दर्द होता है।", responseType: 'always-never', domain: 2, subdomain: 'अंकों का तनाव' },
    { id: 40, text: "निरंतर पढ़ाई से बहुत थकान अनुभव करता हूँ।", responseType: 'yes-no', domain: 2, subdomain: 'अंकों का तनाव' },

    // नींद संबंधी समस्याएँ (41-50)
    { id: 41, text: "देर रात जागने से अच्छी नींद नहीं आ पाती।", responseType: 'always-never', domain: 2, subdomain: 'नींद संबंधी समस्याएँ' },
    { id: 42, text: "सुबह उठने पर सुस्ती और नींद महसूस होती है।", responseType: 'yes-no', domain: 2, subdomain: 'नींद संबंधी समस्याएँ' },
    { id: 43, text: "रात्रि में चिंताएँ नींद में बाधा डालती हैं।", responseType: 'always-never', domain: 2, subdomain: 'नींद संबंधी समस्याएँ' },
    { id: 44, text: "कक्षा के दौरान अक्सर नींद आ जाती है।", responseType: 'yes-no', domain: 2, subdomain: 'नींद संबंधी समस्याएँ' },
    { id: 45, text: "कक्षाओं के मध्य पर्याप्त विश्राम नहीं मिलता।", responseType: 'always-never', domain: 2, subdomain: 'नींद संबंधी समस्याएँ' },
    { id: 46, text: "सोने से पूर्व मोबाइल उपयोग नींद प्रभावित करता है।", responseType: 'yes-no', domain: 2, subdomain: 'नींद संबंधी समस्याएँ' },
    { id: 47, text: "व्यस्त दिनचर्या से ऊर्जा समाप्त हो जाती है।", responseType: 'always-never', domain: 2, subdomain: 'नींद संबंधी समस्याएँ' },
    { id: 48, text: "विश्राम करने का पर्याप्त समय नहीं मिलता।", responseType: 'yes-no', domain: 2, subdomain: 'नींद संबंधी समस्याएँ' },
    { id: 49, text: "अपर्याप्त नींद कक्षा प्रदर्शन प्रभावित करती है।", responseType: 'always-never', domain: 2, subdomain: 'नींद संबंधी समस्याएँ' },
    { id: 50, text: "अध्ययन के दौरान ऊर्जा क्षीण हो जाती है।", responseType: 'yes-no', domain: 2, subdomain: 'नींद संबंधी समस्याएँ' },

    // मूड संबंधी समस्याएँ (51-60)
    { id: 51, text: "बिना किसी स्पष्ट कारण के उदास महसूस होता है।", responseType: 'always-never', domain: 2, subdomain: 'मूड संबंधी समस्याएँ' },
    { id: 52, text: "चिंतित होने पर पूरे दिन मौन रह जाता हूँ।", responseType: 'yes-no', domain: 2, subdomain: 'मूड संबंधी समस्याएँ' },
    { id: 53, text: "परिवार को अपनी चिंताएँ बताना कठिन लगता है।", responseType: 'always-never', domain: 2, subdomain: 'मूड संबंधी समस्याएँ' },
    { id: 54, text: "पहले की अपेक्षा आनंददायक दिन कम हो गए हैं।", responseType: 'yes-no', domain: 2, subdomain: 'मूड संबंधी समस्याएँ' },
    { id: 55, text: "अत्यधिक चिंतन से आत्मविश्वास कम हो जाता है।", responseType: 'always-never', domain: 2, subdomain: 'मूड संबंधी समस्याएँ' },
    { id: 56, text: "मेरी चिंता को कोई ध्यान नहीं देता।", responseType: 'yes-no', domain: 2, subdomain: 'मूड संबंधी समस्याएँ' },
    { id: 57, text: "दबाव के कारण घर पर शीघ्र क्रोधित हो जाता हूँ।", responseType: 'always-never', domain: 2, subdomain: 'मूड संबंधी समस्याएँ' },
    { id: 58, text: "योजनाएँ मेरी चिंताओं को कम नहीं करतीं।", responseType: 'yes-no', domain: 2, subdomain: 'मूड संबंधी समस्याएँ' },
    { id: 59, text: "सकारात्मक मनोदशा शीघ्र ही समाप्त हो जाती है।", responseType: 'always-never', domain: 2, subdomain: 'मूड संबंधी समस्याएँ' },
    { id: 60, text: "दुष्कर्म दिवस लंबे समय तक स्मृति में रहता है।", responseType: 'yes-no', domain: 2, subdomain: 'मूड संबंधी समस्याएँ' },

    // Domain 3: जीवन और भविष्य की समस्याएँ (30 प्रश्न)
    // स्कूल आने-जाने की समस्या (61-70)
    { id: 61, text: "स्कूल आने-जाने का सफर मुझे प्रतिदिन थका देता है।", responseType: 'always-never', domain: 3, subdomain: 'स्कूल आने-जाने की समस्या' },
    { id: 62, text: "लंबा सफर पढ़ाई के समय को कम कर देता है।", responseType: 'yes-no', domain: 3, subdomain: 'स्कूल आने-जाने की समस्या' },
    { id: 63, text: "यात्रा मार्ग की सुरक्षा की चिंता बनी रहती है।", responseType: 'always-never', domain: 3, subdomain: 'स्कूल आने-जाने की समस्या' },
    { id: 64, text: "कक्षाएँ एक के बाद एक बिना विश्राम चलती रहती हैं।", responseType: 'yes-no', domain: 3, subdomain: 'स्कूल आने-जाने की समस्या' },
    { id: 65, text: "सप्ताहांत की कक्षाएँ सम्पूर्ण दिवस भर देती हैं।", responseType: 'always-never', domain: 3, subdomain: 'स्कूल आने-जाने की समस्या' },
    { id: 66, text: "यातायात जाम समय और योजनाओं को बाधित करते हैं।", responseType: 'yes-no', domain: 3, subdomain: 'स्कूल आने-जाने की समस्या' },
    { id: 67, text: "यात्रा और अध्ययन का संतुलन बनाना कठिन है।", responseType: 'always-never', domain: 3, subdomain: 'स्कूल आने-जाने की समस्या' },
    { id: 68, text: "यात्रा संबंधी चिंताएँ कक्षा में बनी रहती हैं।", responseType: 'yes-no', domain: 3, subdomain: 'स्कूल आने-जाने की समस्या' },
    { id: 69, text: "सायंकालीन कक्षाएँ पारिवारिक समय छीन लेती हैं।", responseType: 'always-never', domain: 3, subdomain: 'स्कूल आने-जाने की समस्या' },
    { id: 70, text: "निजी आनंद के लिए समय शेष नहीं बचता।", responseType: 'yes-no', domain: 3, subdomain: 'स्कूल आने-जाने की समस्या' },

    // मित्रों और सोशल मीडिया का दबाव (71-80)
    { id: 71, text: "मित्र बेहतर प्रदर्शन करते हैं तो मैं छोटा महसूस करता हूँ।", responseType: 'always-never', domain: 3, subdomain: 'मित्रों और सोशल मीडिया का दबाव' },
    { id: 72, text: "चैट समूह शांत अध्ययन समय भंग करते हैं।", responseType: 'yes-no', domain: 3, subdomain: 'मित्रों और सोशल मीडिया का दबाव' },
    { id: 73, text: "सोशल मीडिया पर अन्यों का बेहतर जीवन दिखाई देता है।", responseType: 'always-never', domain: 3, subdomain: 'मित्रों और सोशल मीडिया का दबाव' },
    { id: 74, text: "मित्र अनुपयुक्त निर्णय लेने के लिए प्रेरित करते हैं।", responseType: 'yes-no', domain: 3, subdomain: 'मित्रों और सोशल मीडिया का दबाव' },
    { id: 75, text: "मेरे मित्र मेरी समस्याओं को अच्छी तरह नहीं समझते।", responseType: 'always-never', domain: 3, subdomain: 'मित्रों और सोशल मीडिया का दबाव' },
    { id: 76, text: "ऑनलाइन सामग्री वास्तविक एकाग्रता भंग करती है।", responseType: 'yes-no', domain: 3, subdomain: 'मित्रों और सोशल मीडिया का दबाव' },
    { id: 77, text: "अंकों पर मित्रों की टिप्पणियाँ आहत करती हैं।", responseType: 'always-never', domain: 3, subdomain: 'मित्रों और सोशल मीडिया का दबाव' },
    { id: 78, text: "मोबाइल उपयोग बंद करना अत्यंत कठिन है।", responseType: 'yes-no', domain: 3, subdomain: 'मित्रों और सोशल मीडिया का दबाव' },
    { id: 79, text: "मित्र समूह अध्ययन में सहायक नहीं होते।", responseType: 'always-never', domain: 3, subdomain: 'मित्रों और सोशल मीडिया का दबाव' },
    { id: 80, text: "अपनी आशंकाएँ साझा करने वाला कोई नहीं है।", responseType: 'yes-no', domain: 3, subdomain: 'मित्रों और सोशल मीडिया का दबाव' },

    // करियर पथ संबंधी भ्रम (81-90)
    { id: 81, text: "विज्ञान, वाणिज्य या कला जैसे करियर पथ स्पष्ट नहीं हैं।", responseType: 'always-never', domain: 3, subdomain: 'करियर पथ संबंधी भ्रम' },
    { id: 82, text: "परिवार मेरे लिए करियर पथ का चयन करता है।", responseType: 'yes-no', domain: 3, subdomain: 'करियर पथ संबंधी भ्रम' },
    { id: 83, text: "अनेक विकल्पों से मानसिक भ्रम उत्पन्न होता है।", responseType: 'always-never', domain: 3, subdomain: 'करियर पथ संबंधी भ्रम' },
    { id: 84, text: "मेरी क्षमताएँ प्रशिक्षण पथों से मेल नहीं खातीं।", responseType: 'yes-no', domain: 3, subdomain: 'करियर पथ संबंधी भ्रम' },
    { id: 85, text: "डिप्लोमा या तकनीकी पाठ्यक्रम अस्पष्ट प्रतीत होते हैं।", responseType: 'always-never', domain: 3, subdomain: 'करियर पथ संबंधी भ्रम' },
    { id: 86, text: "आईटी, कला या सरकारी नौकरियों की ओर दबाव डाला जाता है।", responseType: 'yes-no', domain: 3, subdomain: 'करियर पथ संबंधी भ्रम' },
    { id: 87, text: "मेरी रुचियाँ चयनित पथ से मेल नहीं खातीं।", responseType: 'always-never', domain: 3, subdomain: 'करियर पथ संबंधी भ्रम' },
    { id: 88, text: "करियर सुझाव बहुत विलंब से प्राप्त होते हैं।", responseType: 'yes-no', domain: 3, subdomain: 'करियर पथ संबंधी भ्रम' },
    { id: 89, text: "कंप्यूटर या व्यवसाय संबंधी विकल्प अस्पष्ट हैं।", responseType: 'always-never', domain: 3, subdomain: 'करियर पथ संबंधी भ्रम' },
    { id: 90, text: "मेरे सपनों की चर्चा हृदय में ही दबी रहती है।", responseType: 'yes-no', domain: 3, subdomain: 'करियर पथ संबंधी भ्रम' },
];

export const careerCounsellingQuestions: CareerCounsellingQuestions = {
    en: careerCounsellingQuestionsEn,
    hi: careerCounsellingQuestionsHi
};

// Scoring helper functions
export const calculateScore = (answer: string, responseType: ResponseType): number => {
    if (responseType === 'always-never') {
        switch (answer) {
            case 'always': return 3;
            case 'sometimes': return 2;
            case 'never': return 1;
            default: return 0;
        }
    } else { // yes-no
        return answer === 'yes' ? 3 : 1;
    }
};

export const calculateDomainScore = (answers: { [key: number]: string }): {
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
    careerCounsellingQuestionsEn.forEach(question => {
        const answer = answers[question.id];
        if (answer) {
            const score = calculateScore(answer, question.responseType);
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

export const getBand = (percentage: number): { band: string; color: string; action: string } => {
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
