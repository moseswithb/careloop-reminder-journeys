import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  HeartPulse,
  ArrowRight,
  ArrowUpRight,
  Globe,
  Smartphone,
  Info,
  ShieldCheck,
  Layers,
  RotateCcw,
  LockKeyhole,
  Bell,
  GitBranch,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PhonePrototype } from "@/features/appointment/phone";
import { Detection } from "@/features/appointment/detection";
import {
  languages,
  deviceLanguage,
  translations,
  type Language,
} from "@/features/appointment/translations";
import type { Mode, Screen } from "@/features/appointment/model";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Appointment Check | A patient-first NHS App concept" },
      {
        name: "description",
        content:
          "Explore a clickable, multilingual concept for confirming, rescheduling and following up on hospital appointments.",
      },
      { property: "og:title", content: "Appointment Check — Every appointment matters" },
      {
        property: "og:description",
        content: "Three patient-first prototypes to help hospitals make every appointment count.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
const aStates: { label: string; screen: Screen }[] = [
  { label: "Appointment reminder", screen: "reminder" },
  { label: "Attendance confirmed", screen: "confirmed" },
  { label: "Choose a new time", screen: "change" },
  { label: "Cancel appointment", screen: "cancel" },
  { label: "Missed appointment", screen: "missed" },
  { label: "Phone unlocked", screen: "home" },
];
const bStates: { label: string; screen: Screen; platform?: "ios" | "android"; inUse?: boolean }[] =
  [
    { label: "iOS lock screen", screen: "reminder", platform: "ios" },
    { label: "Attendance confirmed", screen: "confirmed", platform: "ios" },
    { label: "Phone in use · Dynamic Island", screen: "reminder", platform: "ios", inUse: true },
    { label: "Android notification", screen: "reminder", platform: "android" },
    { label: "On the day · lock screen", screen: "todayLive", platform: "ios" },
    { label: "On the day · Dynamic Island", screen: "todayLive", platform: "ios", inUse: true },
    { label: "On the day · in app", screen: "today" },
    { label: "Missed · lock screen", screen: "missedLive", platform: "ios" },
    { label: "Missed · Dynamic Island", screen: "missedLive", platform: "ios", inUse: true },
    { label: "Missed · in app", screen: "missed" },
    { label: "Follow-up & rebooking", screen: "followup" },
  ];
function Index() {
  const [mode, setMode] = useState<Mode>("A");
  const [screen, setScreen] = useState<Screen>("reminder");
  const [language, setLanguage] = useState<Language>("en");
  const [platform, setPlatform] = useState<"ios" | "android">("ios");
  const [inUse, setInUse] = useState(false);
  const [shakeTrigger, setShakeTrigger] = useState(0);
  useEffect(() => setLanguage(deviceLanguage(navigator.language)), []);
  const switchMode = (m: Mode) => {
    setMode(m);
    setScreen("reminder");
    setPlatform("ios");
    setInUse(false);
  };
  const states: typeof bStates = mode === "A" ? aStates : bStates;
  const selected = (s: (typeof bStates)[number]) =>
    s.screen === screen &&
    (s.platform === undefined || s.platform === platform) &&
    Boolean(s.inUse) === inUse;
  return (
    <div className="workspace">
      <header className="site-header">
        <div className="brand">
          <div className="brand-mark">
            <HeartPulse size={25} />
          </div>
          <div>
            <div className="brand-name">
              Appointment Check<span className="text-primary">.</span>
            </div>
            <div className="brand-meta">A patient-first concept for the NHS App</div>
          </div>
        </div>
        <div className="prototype-label">
          <span className="mini-dot" /> INTERACTIVE PROTOTYPE{" "}
          <span className="ml-3 opacity-60">v1.0</span>
        </div>
      </header>
      <nav className="top-nav" aria-label="Prototype views">
        {[
          { mode: "A" as const, label: "Lock screen", icon: LockKeyhole },
          { mode: "B" as const, label: "Live notification", icon: Bell },
          { mode: "C" as const, label: "Attendance detection", icon: GitBranch },
        ].map((n) => (
          <Button
            key={n.mode}
            variant="ghost"
            className={mode === n.mode ? "active" : ""}
            aria-pressed={mode === n.mode}
            onClick={() => switchMode(n.mode)}
          >
            <span className="nav-letter">{n.mode}</span>
            <span>{n.label}</span>
          </Button>
        ))}
      </nav>
      {mode === "C" ? (
        <Detection
          onMissed={() => {
            setMode("A");
            setScreen("missed");
          }}
        />
      ) : (
        <main className="main-grid">
          <aside className="control-column">
            <div className="section-eyebrow">
              <span className="mini-dot" /> PROTOTYPE {mode} ·{" "}
              {mode === "A" ? "PAUSE & REPLY" : "STAY CONNECTED"}
            </div>
            <h1>
              {mode === "A" ? (
                <>
                  A little nudge.
                  <br />A big difference.
                </>
              ) : (
                <>
                  One notification.
                  <br />A better connection.
                </>
              )}
            </h1>
            <p className="intro">
              {mode === "A"
                ? "Help patients confirm, change or cancel their hospital appointment — so every slot can make a difference."
                : "A reminder that stays close, without getting in the way. Reply from the lock screen, and keep your day moving."}
            </p>
            <div className="concept-note">
              <Info />
              <span>
                {mode === "A" ? (
                  <>
                    <strong>A concept, not a phone restriction.</strong>
                    <br />
                    Real apps cannot pause your phone. This explores the idea; prototype B shows the
                    practical approach.
                  </>
                ) : (
                  <>
                    <strong>Private until you sign in.</strong>
                    <br />
                    Only the appointment date and time appear on the lock screen. Change and Cancel
                    ask for Face ID.
                  </>
                )}
              </span>
            </div>
            <h2 className="control-heading">EXPLORE THE JOURNEY</h2>
            <div className="state-list">
              {states.map((s, i) => (
                <Button
                  variant="ghost"
                  key={s.label}
                  className={selected(s) ? "selected" : ""}
                  aria-pressed={selected(s)}
                  onClick={() => {
                    setScreen(s.screen);
                    setPlatform("platform" in s && s.platform ? s.platform : "ios");
                    setInUse("inUse" in s ? Boolean(s.inUse) : false);
                  }}
                >
                  <span className="state-number">{String(i + 1).padStart(2, "0")}</span>
                  {s.label}
                  {selected(s) ? (
                    <ArrowRight className="state-end size-4" />
                  ) : (
                    <span className="state-end text-xs">›</span>
                  )}
                </Button>
              ))}
            </div>
            <div className="controls-divider" />
            <div className="language-row">
              <label htmlFor="language" className="language-title">
                <Globe size={15} />
                Pop-up language
              </label>
              <select
                id="language"
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
              >
                {languages.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.label}
                  </option>
                ))}
              </select>
            </div>
            <p className="translation-note">{translations[language].draft}</p>
            <Button
              variant="outline"
              className="switch-button"
              onClick={() =>
                mode === "A" ? setShakeTrigger((n) => n + 1) : (setScreen("home"), setInUse(false))
              }
            >
              <Layers size={14} />
              {mode === "A" ? "Try to switch apps" : "Go to home screen"}
              <ArrowUpRight size={13} className="ml-auto" />
            </Button>
            <section className="feasibility">
              <h3>
                <Smartphone size={14} /> What’s possible on a real phone?
              </h3>
              <details>
                <summary>iOS · Live Activities & reminders</summary>
                <p>
                  Apps cannot lock the phone. Live Activities can include lock-screen buttons and
                  last up to 8 hours, so restart daily. Time Sensitive notifications offer a
                  reminder fallback.
                </p>
              </details>
              <details>
                <summary>Android · Ongoing notifications</summary>
                <p>
                  Full-screen reminders are possible, but blocking other apps needs kiosk “lock
                  task” mode, unavailable to normal apps. Ongoing notifications stay pinned while
                  locked; Android 14+ allows dismissal once unlocked, so the app posts them again.
                </p>
              </details>
              <details>
                <summary>Messages · An accessible fallback</summary>
                <p>
                  RCS business messages can include Attend, Reschedule and Cancel reply buttons.
                </p>
              </details>
            </section>
          </aside>
          <section className="phone-stage" aria-label="Interactive phone prototype">
            <div className="phone-meta">
              <span>
                <Smartphone size={12} />
                {platform === "ios" ? "iPhone" : "Android"} ·{" "}
                {mode === "A"
                  ? "Lock screen concept"
                  : inUse
                    ? "Dynamic Island"
                    : "Live notification"}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="size-6"
                aria-label="Reset prototype"
                onClick={() => {
                  setScreen("reminder");
                  setInUse(false);
                  setPlatform("ios");
                }}
              >
                <RotateCcw size={12} />
              </Button>
            </div>
            <PhonePrototype
              mode={mode}
              screen={screen}
              setScreen={setScreen}
              language={language}
              setLanguage={setLanguage}
              platform={platform}
              inUse={inUse}
              shakeTrigger={shakeTrigger}
            />
            <p className="phone-caption">
              <ShieldCheck />
              {mode === "A"
                ? "Phone, emergency calls and settings stay available."
                : "Your phone stays usable. Your health details stay private."}
            </p>
          </section>
        </main>
      )}
      <footer className="site-footer">
        <div className="footer-left">
          <Info />
          <span>
            Concept prototype – not an official NHS product. All patient and hospital details are
            fictional.
          </span>
        </div>
        <span className="footer-right">Better systems. Not blame.</span>
      </footer>
    </div>
  );
}
