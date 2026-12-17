# Appointment Check

**A patient-first concept for cutting missed hospital appointments in the NHS.**

[**Live demo →**](https://careloop-reminder-journeys.lovable.app)

Built in a weekend by Team 8 (5 people) at the **University of Southampton MedEntrepreneurs
Healthcare Hackathon 2026** (28–29 November 2026), for the brief *"Missed hospital appointments"*.
We pitched it to the judging panel at the end of the event.

> This is a clickable **concept prototype**, not a medical device or a production system.
> It uses no real patient data; the hospital and appointments are fictional.

---

## The problem

- **8.1 million** of 146.1 million outpatient appointments in England were missed in 2024–25
  (5.6%, about 1 in 18; NHS Digital).
- Each missed appointment costs the NHS roughly **£120–160** in lost clinic time.
- Forgetting is one of the most common reasons. Paper letters arrive weeks early and get lost,
  and standard reminders are usually a single English-only text with no easy way to reply.
- The people most affected include shift workers, carers, older adults, and patients with limited
  English or no smartphone.

## What the prototype shows

An interactive phone, inside a desktop walkthrough, that you can switch between journeys:

- **Live notification (B):** a reminder pinned to the lock screen, like live sports scores or Maps
  navigation, that stays until the patient taps **Attend**, **Change** or **Cancel**. The phone
  stays fully usable. Screens cover the iOS lock screen, attendance confirmed, phone in use, the
  morning of the appointment, a missed appointment, and follow-up with rebooking.
- **Attendance detection (C):** how the hospital side could tell whether the patient arrived and
  follow up when they did not.
- **4 languages:** English, Polish, Romanian and Urdu, including a right-to-left layout for Urdu.
  The translations are drafts and would need checking by native speakers.
- **Privacy by design:** the lock screen only shows "Hospital appointment", the date and the time.
  It never shows the clinic, specialty, condition or clinician.

## What we learned

- **Test the riskiest assumption first.** Our first idea was an "appointment lock" that pauses the
  phone until the patient replies. iPhone apps cannot lock the phone, so we redesigned around a
  live notification instead and removed the lock-screen takeover.
- **Design for systems, not individuals.** A missed appointment prompts "What happened?", not blame.
- **Feedback made it simpler.** The first version was cluttered; the second can be read at a glance.

## Cost case

Our proposed reminder service (SMS or automated voice call, in the patient's language, with an
optional family carer) costs about **3–6p per patient**, against **£120–160** lost per missed
appointment. We proposed a 12-week trial in one or two outpatient clinics with high missed-appointment
rates, compared against standard NHS texts.

## My role

I built the prototype: the patient journeys, the multilingual screens (including right-to-left Urdu)
and the redesign from the phone lock to the live notification. The wider concept, research and
business case were team work.

## How it was built

Built with [Lovable](https://lovable.dev), an AI app builder, by describing and refining the
screens; Lovable generated the code. Stack: React 19, TypeScript, TanStack Start and Router,
Tailwind CSS and Radix UI, with Vitest tests for the appointment rules.

### Run it locally

The project uses [Bun](https://bun.sh):

```sh
git clone https://github.com/moseswithb/careloop-reminder-journeys.git
cd careloop-reminder-journeys
bun install
bun run dev      # start the dev server
bun run test     # run the tests
```

## Credits

Team 8, University of Southampton MedEntrepreneurs Healthcare Hackathon 2026.
