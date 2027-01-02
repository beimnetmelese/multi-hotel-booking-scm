# Functional Test Cases Specification

**Project Title:** Design and Development of a Multi-Hotel Booking and Management Platform  
**Course:** Software Configuration Management (SCM) – AASTU, Department of Software Engineering  
**Configuration Item ID:** `TST-001`  
**Version:** 1.1.0  
**Owner:** Betelhem Wondale (Test Engineer / QA Lead)  

---

## 1. Test Cases (Core Prototype & CR Verification)

| Test ID | Feature / Req / CR | Test Scenario | Preconditions | Test Steps | Expected Outcome |
|:---|:---|:---|:---|:---|:---|
| **TC-01** | Login (`FR-01`, `FR-02`) | Valid demonstration login | App opened at Login page | 1. Click **Fill Demo Credentials** (or enter email & password).<br>2. Click **Sign In**. | Demo session stored in `localStorage` and Dashboard renders. |
| **TC-02** | Login (`FR-01`) | Empty credential validation | App opened at Login page | 1. Leave email or password blank.<br>2. Click **Sign In**. | Inline validation error displays; user stays on Login page. |
| **TC-03** | Dashboard (`FR-03`) | Display hotel catalog from JSON | User is signed in | 1. Load Hotel Dashboard.<br>2. Inspect rendered hotel cards. | All 4 hotels from `src/data/hotels.json` render with city, rating, amenities, and rates. |
| **TC-04** | Booking (`FR-05`, `FR-06`) | Select room and submit valid booking | User is on Dashboard | 1. Click **Book Room**.<br>2. Enter guest name, select room type, valid dates.<br>3. Click **Confirm Booking**. | Booking saves to `localStorage`, modal closes, confirmation banner appears. |
| **TC-05** | Persistence (`FR-07`) | Verify `localStorage` persistence | At least 1 booking saved | 1. Refresh the browser page.<br>2. Check **My Saved Bookings**. | Saved booking persists across page reload. |
| **TC-06** | Logout (`FR-08`) | Sign out of demo session | User is on Dashboard | 1. Click **Logout**. | `mhbm_demo_user` cleared from `localStorage`; Login page renders. |
| **TC-07** | `CR-001` (`FR-04`) | Search & city filter on Dashboard | User is on Dashboard | 1. Type `"Skylight"` in search box or choose `"Bishoftu"` in city dropdown. | Hotel list filters dynamically to matching hotels only. |
| **TC-08** | `CR-002` | Invalid date validation & live total | BookingModal is open | 1. Set check-out earlier than or equal to check-in.<br>2. Click **Confirm Booking**.<br>3. Correct dates to 2 nights. | Error blocks invalid dates; valid dates compute `2 × nightlyRate` live. |
| **TC-09** | `CR-003` | Cancel saved booking | At least 1 saved booking visible | 1. Click **Cancel Booking** on a saved booking.<br>2. Refresh page. | Booking is removed from UI and `mhbm_demo_bookings` in `localStorage`. |
