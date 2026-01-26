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

  return (
    <section id="app" className="py-20 md:py-28 app-showcase">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            The Decode Minds App
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Your personal growth companion. Take assessments, track mood, and get guidance - all in one place.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
          {/* Screen Selection */}
          <div className="flex lg:flex-col gap-3 sm:gap-4 flex-wrap justify-center">
            {[
              { id: "login" as Screen, label: "Login" },
              { id: "home" as Screen, label: "Dashboard" },
              { id: "assessment" as Screen, label: "Assessment" },
              { id: "reports" as Screen, label: "Reports" },
              { id: "personal" as Screen, label: "Personal Space" },
            ].map((screen) => (
              <button
                key={screen.id}
                onClick={() => setActiveScreen(screen.id)}
                className={`px - 5 sm: px - 6 py - 2.5 sm: py - 3 rounded - full text - sm font - semibold transition - all ${activeScreen === screen.id
                  ? "bg-primary text-primary-foreground shadow-button hover:shadow-elevated"
                  : "bg-white border-2 border-border text-foreground hover:border-primary/50 hover:text-primary"
                  } `}
              >
                {screen.label}
              </button>
            ))}
          </div>

          {/* Phone Mockup with Navigation Buttons */}
          <div className="relative flex items-center gap-4 sm:gap-6">
            {/* Previous Button */}
            <button
              onClick={() => {
                const screens: Screen[] = ["login", "home", "assessment", "reports", "personal"];
                const currentIndex = screens.indexOf(activeScreen);
                const prevIndex = currentIndex > 0 ? currentIndex - 1 : screens.length - 1;
                setActiveScreen(screens[prevIndex]);
              }}
              className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-white border-2 border-border hover:border-primary hover:bg-primary hover:text-primary-foreground transition-all shadow-sm hover:shadow-md group"
              aria-label="Previous screen"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Phone Mockup */}
            <div className="relative w-[280px] sm:w-[320px] h-[560px] sm:h-[640px] bg-accent rounded-[2.5rem] sm:rounded-[3rem] p-3 sm:p-4 shadow-elevated">
              <div className="w-full h-full bg-background rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden relative">
                {/* Status Bar */}
                <div className="absolute top-0 left-0 right-0 h-6 bg-background flex items-center justify-between px-6 text-xs z-10">
                  <span className="font-medium">9:41</span>
                  <div className="flex gap-1">
                    <div className="w-4 h-3 border border-foreground rounded-sm" />
                  </div>
                </div>

                {/* Screen Content */}
                <div className="h-full pt-6 pb-16 overflow-y-auto">
                  {activeScreen === "login" && <LoginScreen />}
                  {activeScreen === "home" && <HomeScreen />}
                  {activeScreen === "assessment" && <AssessmentScreen />}
                  {activeScreen === "reports" && <ReportsScreen />}
                  {activeScreen === "personal" && <PersonalScreen />}
                </div>

                {/* Bottom Navigation */}
                {activeScreen !== "login" && (
                  <div className="absolute bottom-0 left-0 right-0 bg-background border-t border-border py-2 px-4">
                    <div className="flex justify-around">
                      {[
                        { icon: Home, label: "Home", screen: "home" as Screen },
                        { icon: BarChart3, label: "Reports", screen: "reports" as Screen },
                        { icon: Sparkles, label: "Personal", screen: "personal" as Screen },
                        { icon: User, label: "Profile", screen: "home" as Screen },
                      ].map((item) => (
                        <button
                          key={item.label}
                          onClick={() => setActiveScreen(item.screen)}
                          className={`flex flex - col items - center gap - 1 p - 2 transition - colors ${activeScreen === item.screen ? "text-primary" : "text-muted-foreground hover:text-primary"
                            } `}
                        >
                          <item.icon className="w-5 h-5" />
                          <span className="text-[10px] font-medium">{item.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Next Button */}
            <button
              onClick={() => {
                const screens: Screen[] = ["login", "home", "assessment", "reports", "personal"];
                const currentIndex = screens.indexOf(activeScreen);
                const nextIndex = currentIndex < screens.length - 1 ? currentIndex + 1 : 0;
                setActiveScreen(screens[nextIndex]);
              }}
              className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-white border-2 border-border hover:border-primary hover:bg-primary hover:text-primary-foreground transition-all shadow-sm hover:shadow-md group"
              aria-label="Next screen"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Features List */}
          <div className="space-y-4 max-w-sm">
            {[
              "Take psychometric assessments anytime",
              "Track your mood and habits daily",
              "View detailed reports with charts",
              "Get personalized action plans",
              "Access counseling session notes",
            ].map((feature, index) => (
              <div
                key={feature}
                className="flex items-center gap-3 animate-fade-in"
                style={{ animationDelay: `${index * 0.1} s` }}
              >
                <div className="w-8 h-8 rounded-full bg-soft-teal flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                </div>
                <span className="text-foreground">{feature}</span>
              </div>
            ))}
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
          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm"
        />
      </div>

      <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full w-full py-5 mb-3 font-semibold">Log In</Button>
      <button className="text-primary text-sm mb-6 font-medium">Forgot Password?</button>

      <p className="text-sm text-muted-foreground">
        Don't have an account? <button className="text-primary font-medium">Sign Up</button>
      </p>
    </div>
  );
}

function HomeScreen() {
  return (
    <div className="p-4 pb-20">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <img src={logo} alt="" className="h-8 w-auto object-contain" />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Hello, Priya!</span>
          <div className="w-8 h-8 rounded-full bg-secondary" />
        </div>
      </div>

      <div className="space-y-4">
        <div className="card-elevated p-4">
          <h4 className="font-semibold text-sm mb-2">Assigned Tests</h4>
          <div className="flex justify-between text-xs text-muted-foreground mb-2">
            <span>Progress</span>
            <span>0% Complete</span>
          </div>
          <div className="w-full h-1 bg-muted rounded-full mb-3">
            <div className="w-0 h-full bg-primary rounded-full" />
          </div>
          <p className="text-sm font-medium mb-3">Holland Codes Assessment</p>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full w-full text-sm py-2 font-semibold">Start Now</Button>
        </div>

        <div>
          <h4 className="font-semibold text-sm mb-3">Free Resources</h4>
          <div className="grid grid-cols-2 gap-3">
            {[
              { title: "Basic Stress Check", emoji: "💆" },
              { title: "Daily Mood Log", emoji: "📊" },
            ].map((resource) => (
              <div key={resource.title} className="card-elevated p-3 text-center">
                <div className="text-2xl mb-2">{resource.emoji}</div>
                <p className="text-xs font-medium mb-2">{resource.title}</p>
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full text-xs px-4 font-semibold">Start</Button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-sm mb-3">Locked Assessments</h4>
          <div className="grid grid-cols-2 gap-3">
            {["Aptitude Test", "Exam Anxiety Scale"].map((test) => (
              <div key={test} className="card-elevated p-3 text-center opacity-60">
                <Lock className="w-6 h-6 mx-auto mb-2 text-muted-foreground" />
                <p className="text-xs font-medium mb-1">{test}</p>
                <p className="text-[10px] text-muted-foreground">Contact to Unlock</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AssessmentScreen() {
  return (
    <div className="p-4 pb-20">
      <div className="flex items-center justify-between mb-6">
        <button className="p-2 -ml-2">
          <ChevronRight className="w-5 h-5 rotate-180" />
        </button>
        <div className="flex items-center gap-2">
          <div className="h-1 bg-primary rounded-full w-20" />
          <span className="text-xs text-muted-foreground">00:10</span>
        </div>
      </div>

      <h3 className="font-serif text-xl font-bold text-accent mb-8 leading-relaxed">
        I often feel overwhelmed by making decisions about my future.
      </h3>

      <div className="space-y-3">
        {[
          { label: "Strongly Agree", color: "bg-primary text-primary-foreground" },
          { label: "Agree", color: "bg-primary/80 text-primary-foreground" },
          { label: "Neutral", color: "bg-amber-400 text-amber-950 font-semibold" },
          { label: "Disagree", color: "bg-secondary/80 text-secondary-foreground" },
          { label: "Strongly Disagree", color: "bg-secondary text-secondary-foreground" },
        ].map((option) => (
          <button
            key={option.label}
            className={`w - full py - 3 rounded - full ${option.color} font - medium text - sm transition - transform hover: scale - [1.02] shadow - sm hover: shadow - md`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full w-full mt-6 font-semibold">
        Next <ChevronRight className="w-4 h-4 ml-1" />
      </Button>
    </div>
  );
}

function ReportsScreen() {
  return (
    <div className="p-4 pb-20">
      <h3 className="font-serif text-lg font-bold text-accent mb-4">My Reports</h3>

      <div className="space-y-3 mb-6">
        {[
          { title: "Holland Codes Assessment", date: "10/02/24" },
          { title: "Aptitude Test", date: "05/01/24" },
        ].map((report) => (
          <div key={report.title} className="card-elevated p-4 flex items-center justify-between">
            <div>
              <p className="font-medium text-sm">{report.title}</p>
              <p className="text-xs text-muted-foreground">Completed on {report.date}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
        ))}
      </div>

      {/* Radar Chart Placeholder */}
      <div className="card-elevated p-4 mb-4">
        <div className="flex justify-between items-center mb-4">
          <ChevronRight className="w-5 h-5 rotate-180" />
          <Download className="w-5 h-5" />
        </div>
        <div className="aspect-square max-w-[200px] mx-auto relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-full rounded-full border-2 border-muted" />
            <div className="absolute w-3/4 h-3/4 rounded-full border-2 border-muted" />
            <div className="absolute w-1/2 h-1/2 rounded-full border-2 border-muted" />
            <div
              className="absolute w-3/4 h-3/4"
              style={{
                background: "rgba(42, 157, 143, 0.2)",
                clipPath: "polygon(50% 10%, 90% 35%, 80% 80%, 20% 80%, 10% 35%)",
              }}
            />
          </div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 text-xs font-medium">Artistic</div>
          <div className="absolute top-1/4 right-0 text-xs font-medium">Artistic</div>
          <div className="absolute bottom-1/4 right-0 text-xs font-medium">Conventional</div>
          <div className="absolute bottom-1/4 left-0 text-xs font-medium">Conventional</div>
          <div className="absolute top-1/4 left-0 text-xs font-medium">Mons</div>
        </div>
      </div>

      <div className="card-elevated p-4">
        <h4 className="font-semibold mb-2">Summary</h4>
        <p className="text-xs text-muted-foreground mb-4">
          Your results indicate a strong inclination towards artistic and creative fields...
        </p>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full w-full font-semibold">Download PDF</Button>
      </div>
    </div>
  );
}

function PersonalScreen() {
  return (
    <div className="p-4 pb-20">
      <h3 className="font-serif text-lg font-bold text-accent mb-4">Personal Space</h3>

      <div className="card-elevated p-4 mb-4">
        <h4 className="font-semibold text-sm mb-3">My Growth Plan</h4>
        <p className="text-xs text-muted-foreground mb-3">My Action Plan (Set by Atul)</p>
        <div className="space-y-2">
          {[
            { label: "Research 3 Design Colleges", checked: true },
            { label: "Practice \"4-7-8 Breathing\"", checked: false },
            { label: "Practice \"4-7-8 Breathing\"", checked: false },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className={`w - 5 h - 5 rounded border ${item.checked ? "bg-primary border-primary" : "border-border"} flex items - center justify - center`}>
                {item.checked && <CheckCircle2 className="w-4 h-4 text-primary-foreground" />}
              </div>
              <span className="text-sm">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card-elevated p-4 mb-4">
        <h4 className="font-semibold text-sm mb-3">Mood & Habit Tracker</h4>
        <div className="grid grid-cols-6 gap-2 text-center text-xs">
          {["Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
            <div key={day} className="text-muted-foreground">{day}</div>
          ))}
          {[16, 17, 18, 19, 20, 21].map((date) => (
            <div key={date} className="text-muted-foreground">{date}</div>
          ))}
          {[Smile, Smile, Smile, Smile, Smile, Smile].map((Icon, i) => (
            <Icon key={`m1 - ${i} `} className="w-6 h-6 mx-auto text-primary" />
          ))}
          {[Frown, Frown, Meh, Meh, Meh, Meh].map((Icon, i) => (
            <Icon key={`m2 - ${i} `} className={`w - 6 h - 6 mx - auto ${Icon === Frown ? "text-destructive" : "text-secondary"} `} />
          ))}
        </div>
      </div>

      <div className="card-elevated p-4">
        <h4 className="font-semibold text-sm mb-2">Session Notes</h4>
        <p className="text-xs text-muted-foreground">
          Summary: My last counseling session focused on managing exam stress
          and developing better study habits...
        </p>
      </div>
    </div>
  );
}
