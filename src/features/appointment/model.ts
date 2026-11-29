export type Mode = "A" | "B" | "C";
export type Screen =
  | "reminder"
  | "confirmed"
  | "change"
  | "cancel"
  | "moved"
  | "cancelled"
  | "home"
  | "phone"
  | "settings"
  | "emergency"
  | "missed"
  | "followup"
  | "resolved"
  | "auth"
  | "today"
  | "arrived"
  | "directions"
  | "todayLive"
  | "missedLive";
export const slots = [
  "2026-12-02T14:00:00",
  "2026-12-03T11:00:00",
  "2026-12-04T15:30:00",
  "2026-12-07T09:00:00",
];
export function requiresAuthentication(mode: Mode, action: "attend" | "change" | "cancel") {
  return mode === "B" && action !== "attend";
}
export function attendanceOutcome(
  hospital: boolean | null,
  selfCheckIn: boolean,
  optInArrival: boolean,
) {
  return hospital ?? (selfCheckIn || optInArrival);
}
export const attendanceCheckDelayHours = 2;
export const appointment = {
  date: "2026-12-01",
  time: "10:30",
  clinic: "Cardiology clinic",
  hospital: "Riverside General Hospital",
  location: "Outpatients B Level 2",
  clinician: "Dr A. Okafor",
};
