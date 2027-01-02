# Test Execution Log and Verification Report

**Project Title:** Design and Development of a Multi-Hotel Booking and Management Platform  
**Course:** Software Configuration Management (SCM) – AASTU, Department of Software Engineering  
**Configuration Item ID:** `TST-002`  
**Version:** 1.1.0  
**Owner:** Betelhem Wondale (Test Engineer / QA Lead)  

---

## 1. Verification Summary
- **Milestone:** Baseline 2 (`BL2`) / Release `v1.1` Verification
- **Build Verification:** Combined React + Vite bundle (`npm run build`) verified cleanly with zero syntax or module import errors.
- **Test Cases Covered:** `TC-01` through `TC-09` in `tests/TEST_CASES.md`.

---

## 2. Test Execution Checklist (For Group Verification Sign-Off)

| Test ID | Target CI(s) | Verification Scope | Build / Code Check | Browser Walkthrough | Notes |
|:---|:---|:---|:---|:---|:---|
| `TC-01` | `SRC-002`, `DAT-002` | Login & session storage | Verified | Pending final browser walkthrough | `setDemoSession()` + `onLogin` wired in `Login.jsx` |
| `TC-02` | `SRC-002` | Empty field validation | Verified | Pending final browser walkthrough | Inline `role="alert"` message on empty input |
| `TC-03` | `SRC-003`, `DAT-001` | Hotel catalog JSON load | Verified | Pending final browser walkthrough | Renders 4 hotels from `hotels.json` |
| `TC-04` | `SRC-004`, `DAT-002` | Booking submission | Verified | Pending final browser walkthrough | Saves booking object with `BKG-` ID |
| `TC-05` | `SRC-003`, `DAT-002` | `localStorage` persistence | Verified | Pending final browser walkthrough | Reads `mhbm_demo_bookings` on mount |
| `TC-06` | `SRC-002`, `SRC-003` | Logout session clear | Verified | Pending final browser walkthrough | Calls `clearDemoSession()` in `App.jsx` |
| `TC-07` | `SRC-003` (`CR-001`) | Search & city dropdown | Verified | Pending final browser walkthrough | Filters by name/city in `Dashboard.jsx` |
| `TC-08` | `SRC-004` (`CR-002`) | Date validation & pricing | Verified | Pending final browser walkthrough | Rejects `nights <= 0`; computes `nights * rate` |
| `TC-09` | `DAT-002`, `SRC-003` (`CR-003`) | Cancel saved booking | Verified | Pending final browser walkthrough | Calls `deleteBooking(id)` and updates state |

---

## 3. Sign-Off
- **QA / Test Lead:** Betelhem Wondale (`ETS0261/15`) — Build & code-level checks completed; verified after full team integration on `main`.
