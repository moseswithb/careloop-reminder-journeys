import { useState, useEffect, useRef } from "react";
import {
  Check,
  X,
  RotateCw,
  Globe,
  MapPin,
  Phone,
  Settings,
  ShieldAlert,
  LockKeyhole,
  BatteryFull,
  Wifi,
  Signal,
  CalendarPlus,
  Navigation,
  ArrowLeft,
  ArrowRight,
  Clock3,
  Bus,
  HeartPulse,
  CircleHelp,
  Smile,
  ScanFace,
  Mail,
  Camera,
  Calendar,
  MessageCircle,
  Bell,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import wallpaper from "@/assets/phone-wallpaper.jpg";
import { translations, languages, type Language } from "./translations";
import { requiresAuthentication, type Mode, type Screen } from "./model";
export function PhonePrototype({
  mode,
  screen,
  setScreen,
  language,
  setLanguage,
  platform,
  inUse,
  shakeTrigger,
}: {
  mode: Mode;
  screen: Screen;
  setScreen: (s: Screen) => void;
  language: Language;
  setLanguage: (l: Language) => void;
  platform: "ios" | "android";
  inUse: boolean;
  shakeTrigger: number;
}) {
  const touchStart = useRef(0);
  const lastShakeTrigger = useRef(shakeTrigger);
  const t = translations[language];
  const [slot, setSlot] = useState(0);
  const [reason, setReason] = useState("");
  const [need, setNeed] = useState("next");
  const [pending, setPending] = useState<"change" | "cancel">("change");
  const [toast, setToast] = useState("");
  const [shake, setShake] = useState(false);
  const [choice, setChoice] = useState("attend");
  const [number, setNumber] = useState("");
  const [usePin, setUsePin] = useState(false);
  const [pin, setPin] = useState("");
  const [previous, setPrevious] = useState<Screen>("confirmed");
  const notify = (text: string) => {
    setToast(text);
  };
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 3500);
    return () => clearTimeout(timer);
  }, [toast]);
  useEffect(() => {
    if (shakeTrigger === lastShakeTrigger.current) return;
    lastShakeTrigger.current = shakeTrigger;
    setShake(true);
    setToast(translations[language].blocked);
    const timer = setTimeout(() => setShake(false), 450);
    return () => clearTimeout(timer);
  }, [shakeTrigger, language]);
  useEffect(() => {
    setUsePin(false);
    setPin("");
    setToast("");
  }, [mode, screen]);
  const action = (a: "attend" | "change" | "cancel") => {
    if (requiresAuthentication(mode, a) && a !== "attend") {
      setPending(a);
      setScreen("auth");
      return;
    }
    if (a === "attend") {
      setChoice("attend");
      setScreen("confirmed");
    } else setScreen(a);
  };
  const finish = (kind: string, s: Screen) => {
    setChoice(kind);
    setScreen(s);
  };
  const unlock = () => setScreen("home");
  const cycleLanguage = () => {
    const next =
      languages[(languages.findIndex((l) => l.code === language) + 1) % languages.length];
    if (next) setLanguage(next.code);
  };
  const utility = ["phone", "settings", "emergency"].includes(screen);
  const onHome = screen === "home";
  const useWallpaper =
    (mode === "B" &&
      ["reminder", "confirmed", "todayLive", "missedLive"].includes(screen)) ||
    onHome;
  const blocked = mode === "A" && !onHome && !utility;
  const homeTap = () => {
    if (blocked) {
      setShake(true);
      notify(t.blocked);
      setTimeout(() => setShake(false), 450);
    } else if (utility && mode === "A") {
      setScreen("reminder");
    } else setScreen("home");
  };
  const topLine = (
    <div className="phone-topline">
      <div className="nhs-pill">
        <span className="nhs-word">NHS</span>
        <span>·</span>
        <span>{t.hospitalAppointment}</span>
      </div>
      <Button
        variant="ghost"
        className="phone-globe"
        aria-label={t.language}
        onClick={cycleLanguage}
      >
        <Globe />
      </Button>
    </div>
  );
  const detail = (
    <div className="summary-details">
      <strong>{t.clinic}</strong>
      <span>
        {choice === "moved" ? t.slots[slot] : choice === "next" ? t.nextDate : t.dateTime}
      </span>
      <span>{t.hospital}</span>
      <span>{t.where}</span>
      <span>{t.clinician}</span>
    </div>
  );
  const calendar = () => {
    const date =
      choice === "moved"
        ? ["20261202T140000", "20261203T110000", "20261204T153000", "20261207T090000"][slot]
        : choice === "next"
          ? "20261207T090000"
          : "20261201T103000";
    const event = `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nDTSTART:${date}\r\nSUMMARY:Hospital appointment\r\nLOCATION:Riverside General Hospital\r\nEND:VEVENT\r\nEND:VCALENDAR`;
    const url = URL.createObjectURL(new Blob([event], { type: "text/calendar" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "appointment.ics";
    a.click();
    URL.revokeObjectURL(url);
    notify(t.calendarDone);
  };
  const openDirections = () => {
    setPrevious(screen);
    setScreen("directions");
  };
  const liveActions = (
    <div className="live-buttons">
      <Button variant="success" onClick={() => action("attend")}>
        <Check />
        {t.attendShort}
      </Button>
      <Button variant="secondary" onClick={() => action("change")}>
        {t.changeShort}
      </Button>
      <Button variant="secondary" onClick={() => action("cancel")}>
        {t.cancel}
      </Button>
    </div>
  );
  const homeApps = (
    <div className="home-apps">
      {[
        { name: t.phone, icon: Phone, to: "phone" },
        { name: t.settings, icon: Settings, to: "settings" },
        { name: t.calendar, icon: Calendar, to: "calendar" },
        { name: t.notification, icon: HeartPulse, to: "appointment" },
        { name: t.messages, icon: MessageCircle, to: "demo" },
        { name: t.camera, icon: Camera, to: "demo" },
        { name: t.mail, icon: Mail, to: "demo" },
        { name: t.maps, icon: Navigation, to: "directions" },
      ].map((a) => (
        <div className="home-app" key={a.name}>
          <Button
            aria-label={a.name}
            onClick={() => {
              if (a.to === "phone" || a.to === "settings") setScreen(a.to);
              else if (a.to === "appointment") setScreen("reminder");
              else if (a.to === "calendar") calendar();
              else if (a.to === "directions") openDirections();
              else notify(t.demoOnly);
            }}
          >
            <a.icon />
          </Button>
          <span>{a.name}</span>
        </div>
      ))}
    </div>
  );
  return (
    <div className={`phone-shell ${shake ? "shake" : ""}`}>
      <div className={`phone-screen ${screen === "missed" ? "missed-theme" : ""}`}>
        {useWallpaper && (
          <img src={wallpaper} alt="" className="wallpaper" width={768} height={1536} />
        )}
        <div className="status-bar">
          <span>{mode === "B" && screen === "today" ? "9:50" : "9:41"}</span>
          <div className="island" />
          <div className="status-icons">
            <Signal />
            <Wifi />
            <BatteryFull />
          </div>
        </div>
        {utility && (
          <Button className="waiting-bar" onClick={() => setScreen("reminder")}>
            <Bell />
            {t.waiting}
          </Button>
        )}
        <div
          className="phone-content"
          dir={language === "ur" ? "rtl" : "ltr"}
          key={`${mode}-${screen}-${language}`}
        >
          {screen === "reminder" && mode === "A" && (
            <div className="screen-enter">
              {topLine}
              <div className="appointment-card">
                <span className="date-badge">
                  <Clock3 size={12} />
                  {t.inTwoDays}
                </span>
                <div className="date-day">{t.tuesday}</div>
                <div className="date-big">{t.dateTime}</div>
                <div className="date-place">
                  <MapPin />
                  {t.hospital}
                </div>
              </div>
              <h2 className="phone-question">{t.question}</h2>
              <div className="phone-actions">
                <Button variant="success" onClick={() => action("attend")}>
                  <Check />
                  {t.attend}
                </Button>
                <Button variant="phoneWhite" onClick={() => action("change")}>
                  <RotateCw />
                  {t.change}
                </Button>
                <Button variant="phoneOutline" onClick={() => action("cancel")}>
                  <X />
                  {t.cancel}
                </Button>
              </div>
              <p className="paused-note">
                <LockKeyhole />
                {t.paused}
              </p>
            </div>
          )}
          {(screen === "reminder" || screen === "confirmed") && mode === "B" && (
            <>
              {inUse ? (
                <>
                  <div className="expanded-island">
                    <div className="live-label">
                      <span className="nhs-word">NHS</span>
                      <span>{t.replyNeeded}</span>
                    </div>
                    <span>{t.hospitalAppointment}</span>
                    <div className="date-big">{t.dateTime}</div>
                    {screen === "confirmed" ? (
                      <p>
                        <Check size={14} /> {t.liveConfirmed}
                      </p>
                    ) : (
                      liveActions
                    )}
                  </div>
                  {homeApps}
                </>
              ) : (
                <div className="lock-clock">
                  <LockKeyhole className="lock-symbol" />
                  <small>{t.sunday}</small>
                  <strong>9:41</strong>
                </div>
              )}
              {!inUse && (
                <div
                  onTouchStart={(e) => {
                    touchStart.current = e.touches[0]?.clientX ?? 0;
                  }}
                  onTouchEnd={(e) => {
                    if (
                      screen === "confirmed" &&
                      Math.abs((e.changedTouches[0]?.clientX ?? 0) - touchStart.current) > 60
                    )
                      unlock();
                  }}
                  className={`live-card ${platform === "android" ? "android-card" : ""}`}
                >
                  <div className="live-label">
                    <span className="nhs-word">NHS</span>
                    <span>{t.hospitalAppointment}</span>
                    <span>· {t.inTwoDays}</span>
                    {platform === "android" && <span>{t.pinned}</span>}
                  </div>
                  {screen === "confirmed" ? (
                    <>
                      <div className="confirmed-line">
                        <Check />
                        {t.liveConfirmed}
                      </div>
                      <p>{t.confirmedCopy}</p>
                      <Button variant="ghost" className="w-full mt-3" onClick={unlock}>
                        <X />
                        {t.dismiss}
                      </Button>
                    </>
                  ) : (
                    <>
                      <div className="date-big">
                        {t.tuesday} {t.dateTime}
                      </div>
                      {liveActions}
                      <div className="live-footer">{t.liveFooter}</div>
                    </>
                  )}
                </div>
              )}
            </>
          )}
          {screen === "auth" && (
            <div className="screen-enter">
              <Button variant="ghost" className="phone-back" onClick={() => setScreen("reminder")}>
                <ArrowLeft />
                {t.back}
              </Button>
              <div className="phone-summary">
                <h2>{t.faceId}</h2>
                <div className="face-scan">
                  <ScanFace />
                </div>
                {usePin ? (
                  <>
                    <label htmlFor="pin">{t.pinLabel}</label>
                    <input
                      id="pin"
                      className="pin-input"
                      type="password"
                      inputMode="numeric"
                      maxLength={4}
                      value={pin}
                      onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
                    />
                    <Button
                      className="w-full"
                      disabled={pin.length !== 4}
                      onClick={() => setScreen(pending)}
                    >
                      <ShieldCheck />
                      {t.continue}
                    </Button>
                  </>
                ) : (
                  <>
                    <Button className="w-full" onClick={() => setScreen(pending)}>
                      <ScanFace />
                      {t.authenticate}
                    </Button>
                    <Button variant="link" className="w-full mt-3" onClick={() => setUsePin(true)}>
                      {t.pin}
                    </Button>
                  </>
                )}
              </div>
            </div>
          )}
          {screen === "change" && (
            <div className="screen-enter">
              <Button variant="ghost" className="phone-back" onClick={() => setScreen("reminder")}>
                <ArrowLeft />
                {t.back}
              </Button>
              <div className="phone-form">
                <span className="section-eyebrow">{t.hospitalAppointment}</span>
                <h2>{t.chooseTime}</h2>
                <p>
                  {t.clinic} · {t.hospital}
                </p>
                <div className="radio-list" role="radiogroup" aria-label={t.chooseTime}>
                  {t.slots.map((s, i) => (
                    <label className="radio-option" key={s}>
                      <input
                        type="radio"
                        name="slot"
                        checked={slot === i}
                        onChange={() => setSlot(i)}
                      />
                      {s}
                    </label>
                  ))}
                </div>
                <Button
                  variant="link"
                  className="form-link"
                  onClick={() => finish("call", "resolved")}
                >
                  <Phone />
                  {t.callLink}
                </Button>
                <p className="mb-4">{t.release}</p>
                <Button className="w-full" onClick={() => finish("moved", "moved")}>
                  <Check />
                  {t.confirmTime}
                </Button>
              </div>
            </div>
          )}
          {screen === "cancel" && (
            <div className="screen-enter">
              <Button variant="ghost" className="phone-back" onClick={() => setScreen("reminder")}>
                <ArrowLeft />
                {t.back}
              </Button>
              <div className="phone-form">
                <h2>{t.cancelTitle}</h2>
                <p>
                  {t.clinic} · {t.dateTime}
                </p>
                <p className="mt-4">{t.optional}</p>
                <div className="radio-list">
                  {t.cancelReasons.map((r) => (
                    <label className="radio-option" key={r}>
                      <input
                        type="radio"
                        name="reason"
                        checked={reason === r}
                        onChange={() => setReason(r)}
                      />
                      {r}
                    </label>
                  ))}
                </div>
                <div className="warning">{t.warning}</div>
                <Button variant="link" className="w-full" onClick={() => setScreen("change")}>
                  <RotateCw />
                  {t.change}
                </Button>
                <Button
                  variant="destructive"
                  className="w-full mt-2"
                  onClick={() => finish("cancelled", "cancelled")}
                >
                  <X />
                  {t.cancelAppointment}
                </Button>
              </div>
            </div>
          )}
          {((screen === "confirmed" && mode === "A") ||
            screen === "moved" ||
            screen === "cancelled" ||
            screen === "resolved" ||
            screen === "arrived") && (
            <div className="screen-enter">
              {topLine}
              <div className="phone-summary">
                <div className="summary-icon">{screen === "cancelled" ? <X /> : <Check />}</div>
                <h2>
                  {screen === "confirmed"
                    ? t.confirmed
                    : screen === "moved"
                      ? t.moved
                      : screen === "cancelled"
                        ? t.cancelled
                        : screen === "arrived"
                          ? t.arrived
                          : choice === "call"
                            ? t.callRequested
                            : choice === "next"
                              ? t.booked
                              : t.noNeedDone}
                </h2>
                <p>
                  {screen === "cancelled"
                    ? t.cancelledCopy
                    : screen === "arrived"
                      ? t.arrivedCopy
                      : screen === "resolved"
                        ? t.thanks
                        : t.confirmedCopy}
                </p>
                {(screen === "confirmed" ||
                  screen === "moved" ||
                  (screen === "resolved" && choice === "next")) && (
                  <>
                    {detail}
                    <div className="summary-tools">
                      <Button variant="outline" onClick={calendar}>
                        <CalendarPlus />
                        {t.calendar}
                      </Button>
                      <Button variant="outline" onClick={openDirections}>
                        <Navigation />
                        {t.directions}
                      </Button>
                    </div>
                  </>
                )}
                <Button className="w-full mt-5" onClick={unlock}>
                  <LockKeyhole />
                  {mode === "A" ? t.unlock : t.done}
                </Button>
              </div>
            </div>
          )}
          {screen === "missed" && (
            <div className="screen-enter">
              {topLine}
              <span className="date-badge">{t.missedToday}</span>
              <h2 className="missed-title">{t.happened}</h2>
              <p className="missed-sub">{t.todayTime}</p>
              <div className="reason-grid">
                {t.reasons.map((r, i) => {
                  const Icon = [Clock3, Bus, HeartPulse, CircleHelp][i] ?? CircleHelp;
                  return (
                    <Button
                      key={r}
                      onClick={() => {
                        setReason(r);
                        setScreen("followup");
                      }}
                    >
                      <Icon />
                      {r}
                      {i === 1 && <small>{t.transportSub}</small>}
                    </Button>
                  );
                })}
              </div>
              <Button
                variant="ghost"
                className="did-attend"
                onClick={() => {
                  setReason("correction");
                  setScreen("followup");
                }}
              >
                {t.didAttend}
              </Button>
            </div>
          )}
          {screen === "followup" && (
            <div className="screen-enter">
              {topLine}
              <div className="phone-form">
                <div className="summary-icon">
                  <Smile />
                </div>
                <h2>{t.thanks}</h2>
                <p>{reason === "correction" ? t.correction : t.noTrouble}</p>
                <h3 className="text-lg font-semibold mt-5">
                  {mode === "B" ? t.newTime : t.stillNeed}
                </h3>
                {mode === "B" ? (
                  <>
                    <p className="mt-3 mb-5">{t.nextDate}</p>
                    <div className="phone-actions">
                      <Button variant="success" onClick={() => finish("next", "resolved")}>
                        <CalendarPlus />
                        {t.bookIt}
                      </Button>
                      <Button variant="outline" onClick={() => finish("call", "resolved")}>
                        <Phone />
                        {t.callMe}
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="radio-list">
                      {[
                        { v: "next", label: t.nextFree },
                        { v: "call", label: t.call },
                        { v: "none", label: t.noNeed },
                      ].map((n) => (
                        <label key={n.v} className="radio-option">
                          <input
                            type="radio"
                            name="need"
                            checked={need === n.v}
                            onChange={() => setNeed(n.v)}
                          />
                          {n.label}
                          {n.v === "next" && <small>{t.nextDate}</small>}
                        </label>
                      ))}
                    </div>
                    <p className="mb-5">{t.transport}</p>
                    <Button className="w-full" onClick={() => finish(need, "home")}>
                      <Check />
                      {t.confirmUnlock}
                    </Button>
                  </>
                )}
              </div>
            </div>
          )}
          {screen === "home" && (
            <div className="screen-enter">
              <div className="home-banner">
                <strong>
                  <span className="nhs-word">NHS</span> · {t.notification}
                </strong>
                <p>
                  {choice === "attend"
                    ? t.summaryAttend
                    : choice === "moved"
                      ? `${t.summaryMoved} · ${t.slots[slot]}`
                      : choice === "cancelled"
                        ? t.summaryCancelled
                        : choice === "call"
                          ? t.callRequested
                          : choice === "next"
                            ? `${t.booked} · ${t.nextDate}`
                            : t.noNeedDone}
                </p>
              </div>
              {homeApps}
            </div>
          )}
          {utility && (
            <div className="utility-content screen-enter">
              <h2>
                {screen === "phone"
                  ? t.phoneTitle
                  : screen === "settings"
                    ? t.settings
                    : t.emergencyTitle}
              </h2>
              {screen === "phone" ? (
                <>
                  <input
                    aria-label={t.keypress}
                    placeholder={t.keypress}
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}
                    inputMode="tel"
                  />
                  <div className="keypad">
                    {"123456789*0#".split("").map((n) => (
                      <Button variant="secondary" key={n} onClick={() => setNumber(number + n)}>
                        {n}
                      </Button>
                    ))}
                  </div>
                  <Button variant="success" className="w-full" onClick={() => notify(t.demoOnly)}>
                    <Phone />
                    {t.callButton}
                  </Button>
                </>
              ) : screen === "settings" ? (
                <>
                  <label className="language-row">
                    <span>{t.language}</span>
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value as Language)}
                    >
                      {languages.map((l) => (
                        <option key={l.code} value={l.code}>
                          {l.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <p className="mt-5">{t.draft}</p>
                </>
              ) : (
                <>
                  <p>{t.emergencyCopy}</p>
                  <Button
                    variant="destructive"
                    className="w-full"
                    onClick={() => notify(t.demoOnly)}
                  >
                    <Phone />
                    {t.demoCall}
                  </Button>
                </>
              )}
              <Button variant="link" className="w-full" onClick={() => setScreen("reminder")}>
                <ArrowLeft />
                {t.return}
              </Button>
            </div>
          )}
          {(screen === "todayLive" || screen === "missedLive") && mode === "B" && (() => {
            const missed = screen === "missedLive";
            const body = (
              <>
                <div className="live-label">
                  <span className="nhs-word">NHS</span>
                  <span>{t.hospitalAppointment}</span>
                  <span>· {missed ? t.missedToday : t.fortyMin}</span>
                  {platform === "android" && !inUse && <span>{t.pinned}</span>}
                </div>
                <div className="date-big">{missed ? t.happened : `${t.today} ${t.time}`}</div>
                {missed ? (
                  <div className="live-buttons">
                    <Button variant="secondary" onClick={() => setScreen("missed")}>
                      <CircleHelp />
                      {t.happened}
                    </Button>
                    <Button
                      variant="success"
                      onClick={() => {
                        setReason("correction");
                        setScreen("followup");
                      }}
                    >
                      <Check />
                      {t.didAttend}
                    </Button>
                  </div>
                ) : (
                  <div className="live-buttons">
                    <Button variant="secondary" onClick={openDirections}>
                      <Navigation />
                      {t.directions}
                    </Button>
                    <Button variant="success" onClick={() => finish("arrived", "arrived")}>
                      <MapPin />
                      {t.here}
                    </Button>
                  </div>
                )}
              </>
            );
            return inUse ? (
              <>
                <div className="expanded-island">{body}</div>
                {homeApps}
              </>
            ) : (
              <>
                <div className="lock-clock">
                  <LockKeyhole className="lock-symbol" />
                  <small>{t.tuesday}</small>
                  <strong>{missed ? "12:45" : "9:50"}</strong>
                </div>
                <div className={`live-card ${platform === "android" ? "android-card" : ""}`}>
                  {body}
                </div>
              </>
            );
          })()}
          {screen === "today" && (
            <div className="screen-enter">
              {topLine}
              <div className="phone-form">
                <span className="date-badge">{t.fortyMin}</span>
                <h2>{t.today}</h2>
                <div className="date-big">{t.time}</div>
                <p>{t.hospital}</p>
                <div className="summary-details">
                  <Bus />
                  <strong>{t.leave}</strong>
                </div>
                <div className="phone-actions">
                  <Button onClick={openDirections}>
                    <Navigation />
                    {t.directions}
                  </Button>
                  <Button variant="success" onClick={() => finish("arrived", "arrived")}>
                    <MapPin />
                    {t.here}
                  </Button>
                </div>
              </div>
            </div>
          )}
          {screen === "directions" && (
            <div className="screen-enter">
              {topLine}
              <div className="phone-form">
                <Navigation className="text-primary size-9 mb-4" />
                <h2>{t.directionsTitle}</h2>
                <div className="summary-details">
                  <strong>{t.hospital}</strong>
                  <span>{t.bus}</span>
                  <span>{t.route}</span>
                </div>
                <p>{t.where}</p>
                <Button className="w-full mt-5" onClick={() => setScreen(previous)}>
                  <ArrowLeft />
                  {t.done}
                </Button>
              </div>
            </div>
          )}
        </div>
        {mode === "A" && screen === "reminder" && (
          <div className="phone-dock" dir={language === "ur" ? "rtl" : "ltr"}>
            <Button variant="ghost" className="dock-item" onClick={() => setScreen("phone")}>
              <Phone />
              {t.phone}
            </Button>
            <Button
              variant="ghost"
              className="dock-item emergency-icon"
              onClick={() => setScreen("emergency")}
            >
              <ShieldAlert />
              {t.emergency}
            </Button>
            <Button variant="ghost" className="dock-item" onClick={() => setScreen("settings")}>
              <Settings />
              {t.settings}
            </Button>
          </div>
        )}
        {toast && (
          <div className="phone-toast" role="status">
            {toast}
          </div>
        )}
        <Button variant="ghost" aria-label={t.home} className="home-indicator" onClick={homeTap} />
      </div>
    </div>
  );
}
