# Date Time Checker (Web)

This project implements the Date Time Checker (DTC) described in the provided URD, using React + Vite as a web application.

Key features mapping to the URD:
- UI with logo at top-left, heading "Date Time Checker" in Arial 26px and blue.
- Left-aligned labels: Day, Month, Year; with three text inputs.
- Buttons: Clear and Check.
- "Close" (red X) at top-right prompts a confirmation dialog.
- Validation: numeric ranges Day (1–31), Month (1–12), Year (1000–3000).
- Gregorian calendar rules including leap years; shows result dialogs for valid/invalid dates.

Notes:
- The original URD targets a Windows .NET desktop app; this repo provides an equivalent web implementation. Window frame controls (maximize/minimize) don't apply on the web.

## Run locally

Requirements: Node.js 18+ recommended.

1. Install deps
2. Start dev server

PowerShell commands:

```
npm install
npm run dev
```

Then open the URL printed in the terminal (usually http://localhost:5173).

## Project structure
- `src/App.jsx`: Main UI and validation logic.
- `src/components/Modal.jsx`: Reusable modal for alerts/confirmation.
- `src/App.css`: Styles tuned to match the URD (fonts, alignment, colors).

## Validation logic
- Leap year: divisible by 4 and not by 100, unless divisible by 400.
- Days per month handled accordingly.

## Next steps (optional)
- Replace placeholder logo with FU logo (drop an image into `public/` and update `src/App.jsx`).
- Add unit tests for `isLeapYear` and `daysInMonth` if a test runner is added.
