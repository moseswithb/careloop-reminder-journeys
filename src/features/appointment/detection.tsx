import { useState } from "react";
import {
  Building2,
  QrCode,
  MapPin,
  ArrowRight,
  Check,
  CircleHelp,
  ShieldCheck,
  Users,
  Clock3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { attendanceOutcome } from "./model";
export function Detection({ onMissed }: { onMissed: () => void }) {
  const [hospital, setHospital] = useState<boolean | null>(null);
  const [self, setSelf] = useState(false);
  const [arrival, setArrival] = useState(false);
  const [checked, setChecked] = useState(false);
  const arrived = attendanceOutcome(hospital, self, arrival);
  return (
    <section className="detection">
      <div className="section-eyebrow">
        <span className="mini-dot" /> Behind the reminder
      </div>
      <h2>Did the patient arrive?</h2>
      <p className="detection-intro">
        Hospital records lead. Patient check-in helps. Location is always optional.
      </p>
      <div className="detection-grid">
        <section>
          <div className="diagram-step">
            01 <span>Signals</span>
          </div>
          <div className="signal">
            <Building2 />
            <span className="signal-badge">MAIN SOURCE</span>
            <h3>Hospital record</h3>
            <p>
              Reception or the clinician marks the patient as arrived. The hospital system sends
              that status to the app.
            </p>
            <label>
              Hospital record
              <select
                aria-label="Hospital attendance record"
                value={hospital === null ? "none" : hospital ? "yes" : "no"}
                onChange={(e) => {
                  setHospital(e.target.value === "none" ? null : e.target.value === "yes");
                  setChecked(false);
                }}
              >
                <option value="none">No record yet</option>
                <option value="yes">Arrived</option>
                <option value="no">Did not arrive</option>
              </select>
            </label>
          </div>
          <div className="signal">
            <QrCode />
            <span className="signal-badge secondary-badge">BACKUP</span>
            <h3>Self check-in</h3>
            <p>The patient taps “I’m here” or scans a QR code at reception.</p>
            <label className="check-label">
              <input
                type="checkbox"
                checked={self}
                onChange={(e) => {
                  setSelf(e.target.checked);
                  setChecked(false);
                }}
              />
              Patient checked in
            </label>
          </div>
          <div className="signal">
            <MapPin />
            <span className="signal-badge secondary-badge">OPT-IN ONLY</span>
            <h3>Arrival detection</h3>
            <p>
              The geofence is checked on the phone. Only “arrived: yes/no” is shared. No location
              history.
            </p>
            <label className="check-label">
              <input
                type="checkbox"
                checked={arrival}
                onChange={(e) => {
                  setArrival(e.target.checked);
                  setChecked(false);
                }}
              />
              Arrival signal received
            </label>
          </div>
        </section>
        <ArrowRight className="diagram-arrow" />
        <section>
          <div className="diagram-step">
            02 <span>Check</span>
          </div>
          <div className="check-stage">
            <Clock3 />
            <span className="signal-badge">2 HOURS AFTER THE SLOT ENDS</span>
            <h3>Any signal that the patient arrived?</h3>
            <p>If signals disagree, the hospital record wins.</p>
            <Button onClick={() => setChecked(true)}>
              Run attendance check <ArrowRight />
            </Button>
          </div>
          <div className="privacy-note">
            <ShieldCheck />
            <p>Consent first. Minimum data. No tracking of where a patient goes.</p>
          </div>
        </section>
        <ArrowRight className="diagram-arrow" />
        <section>
          <div className="diagram-step">
            03 <span>Outcome</span>
          </div>
          <div className={`outcome ${checked && arrived ? "outcome-active" : ""}`}>
            <Check />
            <h3>Yes, they arrived</h3>
            <p>The notification closes. No more reminders.</p>
            {checked && arrived && <span className="result-label">Attendance confirmed</span>}
          </div>
          <div className={`outcome ${checked && !arrived ? "outcome-missed" : ""}`}>
            <CircleHelp />
            <h3>No arrival recorded</h3>
            <p>
              “What happened?” appears in both prototypes. Patients can rebook or correct a wrong
              flag with “I did attend”.
            </p>
            {checked && !arrived && (
              <Button variant="outline" onClick={onMissed}>
                Open missed appointment <ArrowRight />
              </Button>
            )}
          </div>
          <div className="privacy-note">
            <Users />
            <p>
              Reasons are pooled anonymously to improve transport, reminders and access — not to
              blame patients.
            </p>
          </div>
        </section>
      </div>
    </section>
  );
}
