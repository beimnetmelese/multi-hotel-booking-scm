# Functional Test Cases Specification

**Project Title:** Design and Development of a Multi-Hotel Booking and Management Platform  
**Course:** Software Configuration Management (SCM) – AASTU, Department of Software Engineering  
**Configuration Item ID:** `TST-001`  
**Version:** 1.0.0  
**Owner:** Test Engineer / QA Lead  

---

## 1. Test Cases

| Test ID | Feature / Req | Test Scenario | Preconditions | Test Steps | Expected Outcome | Status |
|:---|:---|:---|:---|:---|:---|:---|
| **TC-01** | Login (`FR-01`, `FR-02`) | Valid demonstration login | Application opened at Login page | 1. Enter non-empty email/username.<br>2. Enter non-empty password.<br>3. Click **Sign In**. | Demo session is stored and user is navigated to Hotel Dashboard. | Pending Execution |
| **TC-02** | Login (`FR-01`) | Empty credential validation | Application opened at Login page | 1. Leave email or password blank.<br>2. Click **Sign In**. | Validation message is shown; user remains on Login page. | Pending Execution |
| **TC-03** | Dashboard (`FR-03`) | Display hotel catalog from JSON | User is signed in | 1. Load Hotel Dashboard.<br>2. Inspect displayed hotel cards. | Hotels from `src/data/hotels.json` render with city, rating, room types, and price. | Pending Execution |
| **TC-04** | Booking (`FR-05`, `FR-06`) | Select room and submit booking | User is on Hotel Dashboard | 1. Click **Book Room** on a hotel.<br>2. Fill guest name, room type, check-in/out dates.<br>3. Click **Confirm Booking**. | Booking is saved to browser `localStorage` and confirmation appears. | Pending Execution |
| **TC-05** | Persistence (`FR-07`) | Verify `localStorage` persistence | At least one booking submitted | 1. Refresh the browser page.<br>2. Inspect Saved Bookings section and DevTools Application > Local Storage. | Saved booking remains visible after reload. | Pending Execution |
| **TC-06** | Logout (`FR-08`) | Sign out of demonstration session | User is on Hotel Dashboard | 1. Click **Logout**. | Demo session is cleared and user returns to Login page. | Pending Execution |
