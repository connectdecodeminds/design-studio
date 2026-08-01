
export type QuestionType = 'frequency' | 'binary';
export type Domain = 'study' | 'worry' | 'life';

export interface AssessmentQuestion {
    id: number;
    text: string;
    domain: Domain;
    type: QuestionType;
}

export const questionsClass9_10 = {
    en: [
        // Domain 1: Study Challenges (30 items)
        // Class Focus Problems
        { id: 1, text: "I feel my mind jumps around a lot during class.", domain: "study", type: "frequency" },
        { id: 2, text: "Sometimes my thoughts take me away from what the teacher says.", domain: "study", type: "binary" },
        { id: 3, text: "I often read the same page many times to get it.", domain: "study", type: "frequency" },
        { id: 4, text: "Sometimes I stop studying quickly because I need breaks.", domain: "study", type: "binary" },
        { id: 5, text: "Noises around me make it hard for me to keep listening.", domain: "study", type: "frequency" },
        { id: 6, text: "Hard topics make me feel bored or lost in class.", domain: "study", type: "binary" },

        // Homework Struggles
        { id: 7, text: "I feel like homework piles up too much for me.", domain: "study", type: "frequency" },
        { id: 8, text: "Sometimes I skip writing or updating my notebook.", domain: "study", type: "binary" },
        { id: 9, text: "I often start my homework very late at night.", domain: "study", type: "frequency" },
        { id: 10, text: "By evening, I forget what we learned in school.", domain: "study", type: "binary" },
        { id: 11, text: "Not having a fixed study time makes me feel lost.", domain: "study", type: "frequency" },
        { id: 12, text: "I worry a lot about missing homework deadlines.", domain: "study", type: "binary" },

        // Test Worries
        { id: 13, text: "Tests come too fast before I feel ready for them.", domain: "study", type: "frequency" },
        { id: 14, text: "My lessons are not finished before the test starts.", domain: "study", type: "binary" },
        { id: 15, text: "During tests, I forget what I studied before.", domain: "study", type: "frequency" },
        { id: 16, text: "I never have enough time to study before tests.", domain: "study", type: "binary" },
        { id: 17, text: "I often forget to make notes for my studies.", domain: "study", type: "frequency" },
        { id: 18, text: "My plans for tests get mixed up easily.", domain: "study", type: "binary" },

        // Hard Lessons
        { id: 19, text: "Maths and Science topics do not make sense to me.", domain: "study", type: "frequency" },
        { id: 20, text: "I try hard but some lessons still do not work.", domain: "study", type: "binary" },
        { id: 21, text: "Reading books alone confuses me a lot.", domain: "study", type: "frequency" },
        { id: 22, text: "Even easy things need extra help from others.", domain: "study", type: "binary" },
        { id: 23, text: "I cannot explain what I know in my own words.", domain: "study", type: "frequency" },
        { id: 24, text: "Bad marks do not show me the real problem.", domain: "study", type: "binary" },

        // Phone and Time Issues
        { id: 25, text: "My phone stops me from opening my books.", domain: "study", type: "frequency" },
        { id: 26, text: "I wait a long time before I start studying.", domain: "study", type: "binary" },
        { id: 27, text: "My day feels too full with no good balance.", domain: "study", type: "frequency" },
        { id: 28, text: "I spend more time playing than studying.", domain: "study", type: "binary" },
        { id: 29, text: "A messy place stops me from working well.", domain: "study", type: "frequency" },
        { id: 30, text: "I cannot control my own study time each day.", domain: "study", type: "binary" },

        // Domain 2: Worry and Feelings (30 items)
        // Marks and Pressure
        { id: 31, text: "Thinking about marks worries me a lot.", domain: "worry", type: "frequency" },
        { id: 32, text: "Bad marks ruin my whole day for me.", domain: "worry", type: "binary" },
        { id: 33, text: "School plus extra classes feel too much for me.", domain: "worry", type: "frequency" },
        { id: 34, text: "My friends' good marks make me feel bad.", domain: "worry", type: "binary" },
        { id: 35, text: "My family wants me to be number one always.", domain: "worry", type: "frequency" },
        { id: 36, text: "The big race for the future scares me.", domain: "worry", type: "binary" },
        { id: 37, text: "One bad test stays in my mind for long.", domain: "worry", type: "frequency" },
        { id: 38, text: "I push myself too much just for marks.", domain: "worry", type: "binary" },
        { id: 39, text: "Worry gives me pain in my head or tummy.", domain: "worry", type: "frequency" },
        { id: 40, text: "Always studying makes me feel very tired.", domain: "worry", type: "binary" },

        // Sleep Problems
        { id: 41, text: "Late nights mean I do not sleep well.", domain: "worry", type: "frequency" },
        { id: 42, text: "In the morning, I feel sleepy and slow.", domain: "worry", type: "binary" },
        { id: 43, text: "Worries at night do not let me sleep.", domain: "worry", type: "frequency" },
        { id: 44, text: "I feel sleepy a lot during class time.", domain: "worry", type: "binary" },
        { id: 45, text: "There is no rest time between my classes.", domain: "worry", type: "frequency" },
        { id: 46, text: "Using phone before bed feels bad for sleep.", domain: "worry", type: "binary" },
        { id: 47, text: "My busy day leaves me with no energy.", domain: "worry", type: "frequency" },
        { id: 48, text: "I do not get time to chill and relax.", domain: "worry", type: "binary" },
        { id: 49, text: "Bad sleep makes my class time worse.", domain: "worry", type: "frequency" },
        { id: 50, text: "My energy goes away while studying.", domain: "worry", type: "binary" },

        // Happy Mood Issues
        { id: 51, text: "I feel sad sometimes with no clear reason.", domain: "worry", type: "frequency" },
        { id: 52, text: "When I worry, I stay quiet all day.", domain: "worry", type: "binary" },
        { id: 53, text: "It is hard to tell my family about worries. ", domain: "worry", type: "frequency" },
        { id: 54, text: "I have fewer fun days than before.", domain: "worry", type: "binary" },
        { id: 55, text: "Thinking too much takes away my confidence.", domain: "worry", type: "frequency" },
        { id: 56, text: "No one sees when I am worried.", domain: "worry", type: "binary" },
        { id: 57, text: "I get angry quickly at home because of pressure.", domain: "worry", type: "frequency" },
        { id: 58, text: "Making plans does not help my worries.", domain: "worry", type: "binary" },
        { id: 59, text: "My happy mood goes away very fast.", domain: "worry", type: "frequency" },
        { id: 60, text: "A bad day stays with me for too long.", domain: "worry", type: "binary" },

        // Domain 3: Life and Dream Problems (30 items)
        // Going to School Issues
        { id: 61, text: "The road to school tires me out every day.", domain: "life", type: "frequency" },
        { id: 62, text: "Long travel means no time left for study.", domain: "life", type: "binary" },
        { id: 63, text: "I worry that the road is not safe for me.", domain: "life", type: "frequency" },
        { id: 64, text: "Classes go one after another with no stop.", domain: "life", type: "binary" },
        { id: 65, text: "Weekend classes fill up my whole day.", domain: "life", type: "frequency" },
        { id: 66, text: "Traffic jams stop my time and plans.", domain: "life", type: "binary" },
        { id: 67, text: "Handling road travel plus study is hard.", domain: "life", type: "frequency" },
        { id: 68, text: "Road worries stay with me in class.", domain: "life", type: "binary" },
        { id: 69, text: "Night classes mean no time at home.", domain: "life", type: "frequency" },
        { id: 70, text: "No time is left for my own fun.", domain: "life", type: "binary" },

        // Friends and Phone Pressures
        { id: 71, text: "My friends do better and I feel small.", domain: "life", type: "frequency" },
        { id: 72, text: "Chat groups stop my quiet study time.", domain: "life", type: "binary" },
        { id: 73, text: "Phone shows lives that look better than mine.", domain: "life", type: "frequency" },
        { id: 74, text: "Friends push me to make bad choices.", domain: "life", type: "binary" },
        { id: 75, text: "My friends do not understand me well.", domain: "life", type: "frequency" },
        { id: 76, text: "Online things take away my real focus.", domain: "life", type: "binary" },
        { id: 77, text: "Laughs about my scores hurt me a lot.", domain: "life", type: "frequency" },
        { id: 78, text: "It is hard to stop using my phone.", domain: "life", type: "binary" },
        { id: 79, text: "Friend groups do not help my studies.", domain: "life", type: "frequency" },
        { id: 80, text: "No one to share my fears with.", domain: "life", type: "binary" },

        // Dream Path Confusions
        { id: 81, text: "Paths like Science or Arts are not clear to me.", domain: "life", type: "frequency" },
        { id: 82, text: "My family chooses my path for me.", domain: "life", type: "binary" },
        { id: 83, text: "Many paths mix up everything in my head.", domain: "life", type: "frequency" },
        { id: 84, text: "My skills do not match any training paths.", domain: "life", type: "binary" },
        { id: 85, text: "Diploma or tech roads feel foggy to me.", domain: "life", type: "frequency" },
        { id: 86, text: "They push me to IT, art, or job paths.", domain: "life", type: "binary" },
        { id: 87, text: "What I like does not match my path pick.", domain: "life", type: "frequency" },
        { id: 88, text: "Tips about jobs come to me too late.", domain: "life", type: "binary" },
        { id: 89, text: "Computer or business options make no sense.", domain: "life", type: "frequency" },
        { id: 90, text: "My dream talks stay locked inside me.", domain: "life", type: "binary" }
    ],
    // For now, allow Hindi to fall back to English if keys are accessed, or duplicate.
    // Ideally this should be translated. Since I cannot translate 90 items accurately without user input, I will use English.
    hi: []
};

// Fill Hindi with English as placeholder to prevent crashes if language is switched
questionsClass9_10.hi = [...questionsClass9_10.en];
