import { useState } from "react";
import {
  Home,
  BarChart3,
  Sparkles,
  User,
  Lock,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Download,
  Smile,
  Meh,
  Frown
} from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/decode-minds-logo.png";

type Screen = "login" | "home" | "assessment" | "reports" | "personal";

export function MobileAppShowcase() {
  const [activeScreen, setActiveScreen] = useState<Screen>("home");

  const screens = [
    { id: "login" as Screen, label: "Login" },
    { id: "home" as Screen, label: "Dashboard" },
    { id: "assessment" as Screen, label: "Assessment" },
    { id: "reports" as Screen, label: "Reports" },
    { id: "personal" as Screen, label: "Personal Space" },
  ];

  const handleNext = () => {
    const currentIndex = screens.findIndex(s => s.id === activeScreen);
    const nextIndex = (currentIndex + 1) % screens.length;
    setActiveScreen(screens[nextIndex].id);
  };

  const handlePrev = () => {
    const currentIndex = screens.findIndex(s => s.id === activeScreen);
    const prevIndex = (currentIndex - 1 + screens.length) % screens.length;
    setActiveScreen(screens[prevIndex].id);
  };

  return (
    <section id="app" className="py-20 md:py-28 app-showcase relative z-10 transition-colors duration-500">
      {/* Decorative background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-primary/5 via-transparent to-secondary/5 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-block p-1 rounded-full bg-accent mb-4">
            <span className="px-3 py-1 text-xs font-semibold text-accent-foreground uppercase tracking-wider">Interactive Demo</span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Experience the App
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore the features that will help you decode your potential.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20">

          {/* Left Side: Tabs / Navigation */}
          <div className="w-full lg:w-1/3 flex flex-col gap-6 order-2 lg:order-1">
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-bold mb-2 hidden lg:block">Explore Screens</h3>
              <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 scrollbar-hide snap-x">
                {screens.map((screen) => (
                  <button
                    key={screen.id}
                    onClick={() => setActiveScreen(screen.id)}
                    className={`
                            relative flex items-center gap-4 px-6 py-4 rounded-2xl text-left transition-all duration-300 snap-center min-w-[160px] lg:min-w-0
                            ${activeScreen === screen.id
                        ? "bg-white shadow-elevated scale-100 lg:scale-105 border-primary/20 border"
                        : "bg-transparent hover:bg-white/50 text-muted-foreground border border-transparent"
                      }
                        `}
                  >
                    {/* Active Indicator Line */}
                    <div className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-r-full transition-opacity duration-300 ${activeScreen === screen.id ? 'opacity-100' : 'opacity-0'}`} />

                    <div>
                      <span className={`block font-semibold ${activeScreen === screen.id ? 'text-primary' : 'text-foreground'}`}>
                        {screen.label}
                      </span>
                    </div>

                    {activeScreen === screen.id && (
                      <ChevronRight className="w-5 h-5 ml-auto text-primary hidden lg:block animate-in fade-in slide-in-from-left-2" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Features List for Desktop */}
            <div className="hidden lg:block mt-8 bg-white/50 rounded-2xl p-6 border border-white/60 backdrop-blur-sm">
              <h4 className="font-bold mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-secondary" />
                Key Highlights
              </h4>
              <ul className="space-y-3">
                {[
                  "AI-powered mood tracking",
                  "Secure & Private",
                  "Personalized Reports"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-foreground/80">
                    <CheckCircle2 className="w-4 h-4 text-primary" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Center: Phone Mockup */}
          <div className="relative order-1 lg:order-2 flex-shrink-0">
            {/* Navigation Arrows for Mobile/Tablet */}
            <button
              onClick={handlePrev}
              className="lg:hidden absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full z-20 p-2 text-foreground/50 hover:text-primary transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            <button
              onClick={handleNext}
              className="lg:hidden absolute right-0 top-1/2 -translate-y-1/2 translate-x-full z-20 p-2 text-foreground/50 hover:text-primary transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-8 h-8" />
            </button>


            {/* Phone Body */}
            <div className="relative w-[300px] sm:w-[320px] h-[600px] sm:h-[650px] bg-gray-950 rounded-[3rem] p-3 shadow-2xl ring-1 ring-white/10 select-none transform transition-transform duration-500 hover:scale-[1.01]">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-[24px] bg-gray-950 rounded-b-2xl z-20" />

              <div className="w-full h-full bg-background rounded-[2.5rem] overflow-hidden relative border border-gray-800 flex flex-col">
                {/* Status Bar */}
                <div className="h-10 bg-background flex items-end justify-between px-6 pb-2 text-[10px] font-medium z-10">
                  <span className="translate-y-[2px]">9:41</span>
                  <div className="flex gap-1.5 opacity-80">
                    <div className="w-4 h-2.5 bg-foreground rounded-[2px]" />
                    <div className="w-0.5 h-2.5 bg-foreground rounded-[1px]" />
                  </div>
                </div>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto scrollbar-hide relative bg-gray-50/50">
                  <div className="min-h-full pb-20"> {/* pb-20 for bottom nav clearance */}
                    {activeScreen === "login" && <LoginScreen />}
                    {activeScreen === "home" && <HomeScreen />}
                    {activeScreen === "assessment" && <AssessmentScreen />}
                    {activeScreen === "reports" && <ReportsScreen />}
                    {activeScreen === "personal" && <PersonalScreen />}
                  </div>
                </div>

                {/* Bottom Navigation */}
                {activeScreen !== "login" && (
                  <div className="absolute bottom-0 left-0 right-0 bg-background/90 backdrop-blur-xl border-t border-black/5 py-2 px-6 pb-6 rounded-b-[2.5rem]">
                    <div className="flex justify-between items-center relative z-10">
                      {[
                        { icon: Home, label: "Home", screen: "home" as Screen },
                        { icon: BarChart3, label: "Reports", screen: "reports" as Screen },
                        { icon: Sparkles, label: "Personal", screen: "personal" as Screen },
                        { icon: User, label: "Profile", screen: "home" as Screen },
                      ].map((item) => (
                        <button
                          key={item.label}
                          onClick={() => setActiveScreen(item.screen)}
                          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300 group ${activeScreen === item.screen
                            ? "text-primary"
                            : "text-muted-foreground hover:text-foreground hover:bg-black/5"
                            }`}
                        >
                          <item.icon className={`w-6 h-6 transition-transform duration-300 ${activeScreen === item.screen ? "-translate-y-1 fill-primary/20" : "group-hover:scale-110"}`} />
                          <span className="text-[10px] font-medium">{item.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Home Indicator */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-black/20 rounded-full z-20" />
              </div>
            </div>

            {/* Shadow / Reflection */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[80%] h-4 bg-black/20 blur-xl rounded-full" />
          </div>

        </div>
      </div>
    </section>
  );
}

function LoginScreen() {
  return (
    <div className="p-6 flex flex-col items-center justify-center h-full">
      <img src={logo} alt="Decode Minds" className="h-24 w-auto object-contain mb-4" />
      <h3 className="font-serif text-xl font-bold text-accent mb-1">Decode Minds</h3>
      <p className="text-xs text-muted-foreground mb-6">Revealing your true potential</p>

      <div className="w-full space-y-3 mb-4">
        <input
          type="email"
          placeholder="Email"
          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full w-full py-6 mb-3 font-bold shadow-lg shadow-primary/20">Log In</Button>
      <button className="text-primary text-sm mb-6 font-medium hover:underline">Forgot Password?</button>

      <p className="text-sm text-muted-foreground">
        Don't have an account? <button className="text-primary font-bold hover:underline">Sign Up</button>
      </p>
    </div>
  );
}

function HomeScreen() {
  return (
    <div className="p-5 space-y-6 pt-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground font-bold border-2 border-white shadow-sm">P</div>
          <div>
            <p className="text-xs text-muted-foreground font-medium">Good Morning,</p>
            <h3 className="text-lg font-bold text-foreground leading-none">Priya!</h3>
          </div>
        </div>
        <button className="w-8 h-8 rounded-full bg-white border flex items-center justify-center shadow-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
        </button>
      </div>

      <div className="space-y-4">
        <div className="card-elevated p-5 bg-white border-none shadow-lg shadow-black/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <BarChart3 className="w-24 h-24" />
          </div>
          <h4 className="font-bold text-sm mb-1 z-10 relative">Daily Goal</h4>
          <p className="text-xs text-muted-foreground mb-4 z-10 relative">Complete your Holland Code assessment</p>

          <div className="w-full h-2 bg-muted rounded-full mb-2 overflow-hidden">
            <div className="w-[30%] h-full bg-gradient-to-r from-primary to-primary/60 rounded-full" />
          </div>
          <div className="flex justify-between text-[10px] font-medium text-muted-foreground z-10 relative">
            <span>30% Complete</span>
            <span>20m left</span>
          </div>

          <Button className="bg-primary text-primary-foreground rounded-full w-full text-xs h-8 mt-4 font-semibold shadow-md z-10 relative">Continue</Button>
        </div>

        <div>
          <h4 className="font-bold text-sm mb-3 px-1">Quick Actions</h4>
          <div className="grid grid-cols-2 gap-3">
            {[
              { title: "Stress Check", emoji: "💆‍♀️", color: "bg-blue-50 text-blue-600" },
              { title: "Mood Log", emoji: "📝", color: "bg-purple-50 text-purple-600" },
            ].map((resource) => (
              <button key={resource.title} className="card-elevated p-3 text-left hover:scale-[1.02] transition-transform flex items-center gap-3 bg-white border-none shadow-sm">
                <div className={`w-10 h-10 rounded-xl ${resource.color} flex items-center justify-center text-lg shadow-inner`}>{resource.emoji}</div>
                <div>
                  <p className="text-xs font-bold">{resource.title}</p>
                  <p className="text-[10px] text-muted-foreground">Start now</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-gradient-to-br from-secondary/20 to-secondary/5 border border-secondary/20">
          <div className="flex gap-3">
            <div className="py-1"><Sparkles className="w-5 h-5 text-secondary-foreground" /></div>
            <div>
              <h4 className="font-bold text-sm text-secondary-foreground mb-1">Weekly Insight</h4>
              <p className="text-xs text-secondary-foreground/80 leading-relaxed">
                You've shown great consistency in your mood logs. Keep it up!
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

function AssessmentScreen() {
  return (
    <div className="p-5 pt-8 h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <button className="w-8 h-8 rounded-full border bg-white flex items-center justify-center hover:bg-gray-50">
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div className="flex-1 px-4">
          <div className="h-1.5 bg-muted rounded-full w-full overflow-hidden">
            <div className="h-full bg-primary w-1/3 rounded-full" />
          </div>
        </div>
        <span className="text-xs font-bold text-muted-foreground">1/10</span>
      </div>

      <div className="flex-1 flex flex-col justify-center">
        <span className="text-xs font-bold text-primary mb-2 uppercase tracking-wide">Question 1</span>
        <h3 className="font-serif text-2xl font-bold text-foreground mb-8 leading-snug">
          I often feel overwhelmed when making decisions about my future career path.
        </h3>

        <div className="space-y-3">
          {[
            { label: "Strongly Agree", color: "border-primary bg-primary/5 text-primary" },
            { label: "Agree", color: "border-border bg-white" },
            { label: "Neutral", color: "border-border bg-white" },
            { label: "Disagree", color: "border-border bg-white" },
            { label: "Strongly Disagree", color: "border-border bg-white" },
          ].map((option) => (
            <button
              key={option.label}
              className={`w-full py-4 px-6 rounded-2xl border ${option.color} font-semibold text-sm text-left transition-all hover:scale-[1.02] shadow-sm flex items-center justify-between group`}
            >
              {option.label}
              {option.label === "Strongly Agree" && <div className="w-4 h-4 bg-primary rounded-full" />}
              {option.label !== "Strongly Agree" && <div className="w-4 h-4 border-2 border-muted rounded-full group-hover:border-primary" />}
            </button>
          ))}
        </div>
      </div>

      <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full w-full py-6 font-bold shadow-lg shadow-primary/20 mt-auto">
        Next Question
      </Button>
    </div>
  );
}

function ReportsScreen() {
  return (
    <div className="p-5 pt-8">
      <h3 className="font-serif text-2xl font-bold text-foreground mb-6">Your Insights</h3>

      <div className="flex gap-3 mb-6 overflow-x-auto pb-2 scrollbar-hide">
        {["All", "Career", "Personality", "Wellness"].map((tag, i) => (
          <button key={tag} className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${i === 0 ? 'bg-primary text-primary-foreground' : 'bg-white border text-muted-foreground'}`}>
            {tag}
          </button>
        ))}
      </div>

      <div className="space-y-4 mb-6">
        {[
          { title: "Holland Codes", date: "10 Oct, 2024", type: "Career", score: "High Artistic" },
          { title: "Aptitude Test", date: "05 Jan, 2024", type: "Skills", score: "Analytical" },
        ].map((report) => (
          <div key={report.title} className="card-elevated p-0 overflow-hidden bg-white border-none shadow-sm">
            <div className="p-4 flex items-center justify-between border-b border-gray-50">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold bg-secondary/20 text-secondary-foreground px-2 py-0.5 rounded-sm uppercase tracking-wide">{report.type}</span>
                  <span className="text-[10px] text-muted-foreground">{report.date}</span>
                </div>
                <p className="font-bold text-sm text-foreground">{report.title}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center">
                <Download className="w-4 h-4 text-muted-foreground" />
              </div>
            </div>
            <div className="bg-gray-50/50 p-3 px-4 flex justify-between items-center">
              <span className="text-xs font-medium text-muted-foreground">Result: <span className="text-foreground font-bold">{report.score}</span></span>
              <span className="text-xs text-primary font-semibold flex items-center gap-1">View Full <ChevronRight className="w-3 h-3" /></span>
            </div>
          </div>
        ))}
      </div>

      {/* Radar Chart Visual */}
      <div className="card-elevated p-6 bg-gradient-to-br from-white to-gray-50 border-none shadow-sm text-center">
        <h4 className="font-bold text-sm mb-6">Personality Profile</h4>
        <div className="relative w-40 h-40 mx-auto">
          <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
            <polygon points="50,10 90,35 80,80 20,80 10,35" fill="none" stroke="#e2e8f0" strokeWidth="1" />
            <polygon points="50,20 80,40 70,70 30,70 20,40" fill="rgba(42, 157, 143, 0.2)" stroke="#2A9D8F" strokeWidth="2" />
            <circle cx="50" cy="10" r="2" fill="#2A9D8F" />
            <circle cx="90" cy="35" r="2" fill="#2A9D8F" />
            <circle cx="80" cy="80" r="2" fill="#2A9D8F" />
            <circle cx="20" cy="80" r="2" fill="#2A9D8F" />
            <circle cx="10" cy="35" r="2" fill="#2A9D8F" />
          </svg>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 text-[10px] font-bold">Openness</div>
          <div className="absolute bottom-0 right-0 translate-y-4 text-[10px] font-bold">Agreeable</div>
          <div className="absolute bottom-0 left-0 translate-y-4 text-[10px] font-bold">Neuroticism</div>
        </div>
      </div>
    </div>
  );
}

function PersonalScreen() {
  return (
    <div className="p-5 pt-8">
      <h3 className="font-serif text-2xl font-bold text-foreground mb-6">Personal Space</h3>

      <div className="card-elevated p-5 mb-5 bg-white border-none shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h4 className="font-bold text-sm">Action Plan</h4>
          <span className="text-[10px] bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded-full">Active</span>
        </div>
        <p className="text-xs text-muted-foreground mb-4">Assigned by <span className="text-foreground font-semibold">Decode Minds Expert</span></p>
        <div className="space-y-3">
          {[
            { label: "Research 3 Design Colleges", checked: true },
            { label: "Practice \"4-7-8 Breathing\"", checked: false },
          ].map((item, i) => (
            <label key={i} className="flex items-start gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
              <div className={`mt-0.5 w-5 h-5 rounded border ${item.checked ? "bg-primary border-primary" : "border-border"} flex items-center justify-center transition-colors`}>
                {item.checked && <CheckCircle2 className="w-3.5 h-3.5 text-primary-foreground" />}
              </div>
              <span className={`text-sm ${item.checked ? "text-muted-foreground line-through" : "text-foreground font-medium"}`}>{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="card-elevated p-5 mb-5 bg-white border-none shadow-sm">
        <h4 className="font-bold text-sm mb-4">Mood Tracker</h4>
        <div className="flex justify-between items-end h-24 gap-2">
          {[40, 60, 30, 80, 50, 70, 65].map((h, i) => (
            <div key={i} className="flex-1 flex flex-col justify-end gap-2 group">
              <div
                className={`w-full bg-secondary/50 rounded-t-sm transition-all duration-300 group-hover:bg-secondary ${i === 3 ? 'bg-primary' : ''}`}
                style={{ height: `${h}%` }}
              />
              <span className="text-[10px] text-center text-muted-foreground font-medium block">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
