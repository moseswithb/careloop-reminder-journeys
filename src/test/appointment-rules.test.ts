import { describe, it, expect } from "vitest";
import {
  appointment,
  requiresAuthentication,
  attendanceOutcome,
  attendanceCheckDelayHours,
  slots,
} from "@/features/appointment/model";
import { translations, deviceLanguage } from "@/features/appointment/translations";
describe("Appointment rules", () => {
  it("uses Tuesday 1 December at 10:30 with the fictional hospital details", () => {
    expect(appointment).toEqual({
      date: "2026-12-01",
      time: "10:30",
      clinic: "Cardiology clinic",
      hospital: "Riverside General Hospital",
      location: "Outpatients B Level 2",
      clinician: "Dr A. Okafor",
    });
    expect(new Date("2026-12-01T12:00:00Z").getUTCDay()).toBe(2);
  });
  it("requires Face ID or PIN for live-notification change", () =>
    expect(requiresAuthentication("B", "change")).toBe(true));
  it("requires Face ID or PIN for live-notification cancellation", () =>
    expect(requiresAuthentication("B", "cancel")).toBe(true));
  it("allows attending without unlocking", () =>
    expect(requiresAuthentication("B", "attend")).toBe(false));
  it("checks attendance two hours after the slot ends", () =>
    expect(attendanceCheckDelayHours).toBe(2));
  it("lets the hospital record win over disagreeing backup signals", () => {
    expect(attendanceOutcome(false, true, true)).toBe(false);
    expect(attendanceOutcome(true, false, false)).toBe(true);
  });
  it("uses check-in as backup without a hospital record", () =>
    expect(attendanceOutcome(null, true, false)).toBe(true));
  it("uses opted-in arrival as backup without a hospital record", () =>
    expect(attendanceOutcome(null, false, true)).toBe(true));
  it("flags no arrival signal as missed", () =>
    expect(attendanceOutcome(null, false, false)).toBe(false));
  it("offers four replacement slots", () => {
    expect(slots).toHaveLength(4);
    expect(slots[3]).toBe("2026-12-07T09:00:00");
  });
  it("supports all four languages and defaults unrecognised phone languages to English", () => {
    expect(Object.keys(translations)).toEqual(["en", "pl", "ro", "ur"]);
    expect(deviceLanguage("ur-PK")).toBe("ur");
    expect(deviceLanguage("fr-FR")).toBe("en");
  });
});
