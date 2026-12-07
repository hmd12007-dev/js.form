# Interactive Form (HTML5, CSS3 & Modern JavaScript)

A modern, responsive, and accessible interactive form built with pure HTML, CSS, and Vanilla JavaScript.

## Features Included

- **Comprehensive Validation**:
  - Full Name: Minimum length and character restrictions.
  - Email: Regular expression validation for proper format.
  - Optional Phone: Format checking if entered.
  - Dropdown Selection: Required account role selection.
  - Password & Confirm: Real-time strength meter (Weak, Fair, Good, Strong) based on length, cases, digits, and symbols, plus confirmation match check.
  - Bio: Live character counter (`0 / 200`).
  - Terms & Conditions: Custom-styled accessible checkbox.
- **Modern User Experience**:
  - Live feedback upon blurring or typing.
  - Password visibility toggle (Show/Hide with SVG icons).
  - Form shake animation if submitted with invalid inputs.
  - Auto-draft saving via `localStorage` (automatically restores draft if the browser refreshes).
  - Button loading spinner simulation on submit.
  - Success modal with submission summary breakdown.
  - Clean reset handler.
- **Aesthetic UI**:
  - Glassmorphic card design with backdrop blur and radial background gradients.
  - Custom focus rings and accessible outlines.
  - Fully responsive layout for smartphones, tablets, and desktops.

## How to Run

1. Open `index.html` directly in any modern web browser (Double-click `index.html` or right-click -> "Open with" -> Chrome / Edge / Firefox).
2. Alternatively, if using a local server (like VS Code Live Server or Python):
   ```bash
   python -m http.server 8000
   ```
   and navigate to `http://localhost:8000`.
