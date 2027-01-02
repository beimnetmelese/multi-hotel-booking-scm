# Functional Test Cases Specification

**Project Title:** Design and Development of a Multi-Hotel Booking and Management Platform  
**Course:** Software Configuration Management (SCM) – AASTU, Department of Software Engineering  
**Configuration Item ID:** `TST-001`  
**Version:** 1.2.0  
**Owner:** Betelhem Wondale (Test Engineer / QA Lead)  

---

## 1. Test Cases (Core Prototype, CRs, & Multi-Role Portals)

| Test ID | Feature / Req / CR | Test Scenario | Preconditions | Test Steps | Expected Outcome |
|:---|:---|:---|:---|:---|:---|
| **TC-01** | Login (`FR-01`, `FR-02`) | Fastest 1-click & standard login | App opened at Login page | 1. Click **Guest Explorer** (or fill credentials & click **Sign In**). | Demo session stored in `localStorage` and Guest Dashboard renders. |
| **TC-02** | Login (`FR-01`) | Empty credential validation | App opened at Login page | 1. Leave email or password blank.<br>2. Click **Sign In**. | Inline validation error displays; user stays on Login page. |
| **TC-03** | Dashboard (`FR-03`) | Display hotel catalog | Signed in as Guest | 1. Inspect rendered hotel cards. | Hotels from `localStorage` / `hotels.json` render with photos, ratings, amenities, and starting rate. |
| **TC-04** | Hotel Detail (`FR-05`, `FR-06`) | Click hotel card & submit booking | Signed in as Guest | 1. Click any hotel card.<br>2. Choose room tier, enter guest name & valid dates.<br>3. Click **Confirm & Book Room**. | Hotel Detail opens; booking saves to `localStorage` and navigates to **My Bookings**. |
| **TC-05** | Persistence (`FR-07`) | Verify `localStorage` persistence | At least 1 booking saved | 1. Refresh browser (`F5`).<br>2. Open **My Bookings**. | Saved bookings persist across page reload. |
| **TC-06** | Logout (`FR-08`) | Sign out of active portal | Signed in to any role | 1. Click **Logout**. | `mhbm_demo_user` cleared from `localStorage`; Login page renders. |
| **TC-07** | `CR-001` (`FR-04`) | Search, city filter & sort | Signed in as Guest | 1. Type `"Skylight"` or click `"Bishoftu"` city pill.<br>2. Change Sort selector. | Hotel list filters and sorts dynamically. |
| **TC-08** | `CR-002` | Invalid date validation & live total | On Hotel Detail booking form | 1. Set check-out ≤ check-in and submit.<br>2. Correct dates to 3 nights. | Error blocks invalid dates; valid dates compute `3 × nightlyRate` live. |
| **TC-09** | `CR-003` | Cancel saved booking | On **My Bookings** tab | 1. Click **Cancel Booking**.<br>2. Refresh page. | Booking is removed from UI and `mhbm_demo_bookings`. |
| **TC-10** | Hotel Admin (`FR-09`) | Revenue charts, booking status & hotel edit | 1-click **Hotel Admin** login | 1. Inspect Revenue & Stats charts.<br>2. Check in a booking.<br>3. Edit hotel room price & save. | Charts reflect live revenue; status & price updates persist across portals. |
| **TC-11** | Super Admin (`FR-10`) | Platform analytics & filter "who booked where" | 1-click **Super Admin** login | 1. Inspect platform KPIs & charts.<br>2. Open **Hotels & Bookings**.<br>3. Filter bookings by hotel. | Platform totals & charts display; table filters accurately to selected hotel. |
| **TC-12** | Super Admin (`FR-10`) | Register a new hotel property | Signed in as Super Admin | 1. Open **+ Register Hotel**.<br>2. Fill hotel details, rooms & submit.<br>3. Switch to Guest Explorer. | New hotel appears in Super Admin directory, analytics, and Guest search. |
