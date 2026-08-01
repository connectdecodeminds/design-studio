Final Document Prompt: DecodeMinds Counseling Mobile App Development

Expert React Native Full-Stack Developer Brief: Production-Ready Counseling App

You are an expert React Native developer with 5+ years experience building HIPAA-compliant mental health applications. Develop "DecodeMinds Counseling" - a complete iOS/Android app for clinical psychologists providing child/adolescent assessments, counseling, and personal growth tracking. Base content/services on decodeminds.in psychology tests, counseling frameworks, and therapeutic approaches.



🎯 Core App Purpose

Parents/clients login via Gmail, complete psychological assessments, track daily activities, access motivational media, and store results for counseling sessions. Multilingual (English/Hindi) for Indian market.



🔐 Authentication & Onboarding



text

1. Splash Screen → Google OAuth (Firebase Auth, Gmail only)2. Profile Form (mandatory first-time):    - Full Name, Age, Gender, WhatsApp, Email   - Validation: WhatsApp regex, age 18-65   - Save to Firestore: users/{userId}/profile

📱 Bottom Tab Navigation (5 Tabs)



text

Home | Assignments | Activities | Audio/Video | Profile

🏠 Home/Dashboard



text

- Personalized greeting: "Welcome, [Full Name]!"- Quick Stats Cards:  * Tests Completed: 3  * Activities Pending: 2    * Recent Result: Anxiety Score 68%- CTA Buttons:  * "Take a Test" → Assignments Tab  * "Daily Activities" → Activities Tab    * "Motivation" → Audio/Video Tab

📋 Assignments Tab (Free/Paid Tests)



text

Free Tests:- Child Anxiety Screener (10 questions)- Adolescent Mood Tracker  - Parenting Stress IndexPaid Tests (₹99-₹499 via Stripe):- Complete Developmental Assessment- Behavioral Profile AnalysisTest Flow:1. List View → Select Test2. Progress Bar + MCQ Interface3. Auto-score → Results with Charts (Victory Native)4. Save: users/{userId}/results/{testId}    Fields: testName, score, insights, rawData, timestampResults Screen:- Score visualization (radar/pie charts)- PDF Export button- WhatsApp Share results

✅ Activities Tab (Daily/Weekly/Monthly)



text

Activity Types:- Daily: Gratitude Journal, 5-min Meditation- Weekly: Behavioral Challenge, Family Activity  - Monthly: Progress Review, Goal SettingFeatures:- List: Pending | Completed | Overdue- Mark Complete → Optional Notes- Expo Push Notifications (configurable)- Save: users/{userId}/activities/{activityId}  Fields: title, type, dueDate, completedDate, notes

🎵 Audio/Video Tab (Therapy & Motivation)



text

Curated Library (Admin-seeded):YouTube Videos (react-native-youtube-iframe):- "I AM Affirmations" (morning routine)- Guided Mindfulness (10-20 mins)- Chakra Healing SessionsMP3 Audio (expo-av):- Sleep Affirmations (Hindi/English)- Anger Management Tracks- Child-Focused StoriesUser Features:- Personal Playlists (save links)- Offline Download (MP3 only)- Play Progress Tracking → Save to activities- Add Your Own Links/MediaUI: - Category Carousel- Grid View (thumbnail, duration, play button)- Background Player Modal

👤 Profile Tab



text

Sections:1. Personal Details (edit/view)2. Test Results (timeline list → detailed view)3. Activities History (calendar view)4. Personal Space (feedback/journal):   - Rich Text Editor   - Photo/Audio Upload (Firebase Storage)   - Shareable link for counselor

👨‍💼 Admin Panel (Hidden Tab)



text

Super-admin access (separate login):- View all client profiles- Assign activities per client- Export reports (CSV/PDF)- Manage media library- Payment dashboard

🛠 Technical Specifications

Stack



text

React Native 0.75+ + Expo (SDK 51)React Navigation 7 (Bottom Tabs + Stack)NativeWind/Tailwind CSSZustand (state management)Firebase:  - Auth (Google OAuth)  - Firestore (users/results/activities)  - Storage (media uploads)  - Cloud Functions (test scoring)Payments: Stripe Expo SDKCharts: Victory NativeMedia: expo-av, react-native-youtube-iframei18n: react-i18next (English/Hindi)Offline: AsyncStorage + Firestore offline persistence

Firebase Schema



text

users/{userId} → {  profile: {name, age, gender, whatsapp, email},  results: [{testName, score, insights, date}],  activities: [{title, completedDate, notes}],  media: {youtubeLinks: [], favorites: []},  feedback: [{text, mediaUrls, timestamp}]}

Security



text

Firestore Rules: User owns own dataEncryption: Sensitive results (client-side)Role-based: Admin reads allRate limiting on uploads

📋 MVP Screens (Build Order)



text

Phase 1: Core Auth + Profile1. Splash/Login2. ProfileForm3. DashboardPhase 2: Assessments  4. AssignmentsList → TestPlayer → Results5. Profile Results SectionPhase 3: Activities + Media6. ActivitiesList → ActivityComplete7. AudioVideo Tab (YouTube + MP3)Phase 4: Admin + Polish8. Admin Panel9. Feedback Space10. Payments + Exports

🎨 Design System



text

Colors: Professional Blues (#1E3A8A, #3B82F6) + Calming GreensTypography: Inter (400, 500, 600)Components: Custom with NativeWindAccessibility: VoiceOver, large tap targetsIndia-First: Hindi RTL, low-data mode

🚀 Deliverables



text

[ ] Complete Expo project (GitHub repo)[ ] Firebase setup script (security rules)[ ] Sample data (10 tests, 20 MP3s/videos)[ ] APK/IPA build instructions[ ] Admin credentials[ ] Stripe test integration[ ] Play Store submission guide

📱 Sample Test Data (Seed)



text

1. Child Anxiety Test (10 Qs, score 0-100)2. Adolescent Self-Esteem (15 Qs, 4 domains)3. Parenting Burnout Index (8 Qs)4. Sleep Quality Assessment5. Mood Tracking Weekly

Timeline: 3 weeks MVP → 2 weeks polish = 5 weeks total

Budget: Professional React Native rate

This document is COMPLETE and DEVELOPMENT-READY. Copy-paste to your developer. Every feature discussed is included with technical specifications, UI flows, and Firebase schema. Ready for immediate development!

Need wireframes or developer recommendations next?