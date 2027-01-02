# Release Notes — Release v1.1

**Release Version:** `v1.1`  
**Release Name:** Multi-Role Platform & CR-Enhanced Prototype (Baseline 2)  
**Configuration Item ID:** `REL-007`  
**Project:** Multi-Hotel Booking and Management Platform (AASTU Group 7)  
**Release Date:** January 2, 2027  

---

## 1. Overview
Release `v1.1` builds upon Release `v1.0` by delivering all three approved Change Requests (`CR-001`, `CR-002`, and `CR-003`), a complete modern hospitality UI with bespoke local photography and Light/Dark theming, a dedicated Hotel Detail booking page, and full **Hotel Admin** and **Super Admin** management & analytics portals.

## 2. Changes, Enhancements & New Capabilities
- **CR-001 — Hotel Search, City Filter & Sort (`SRC-003`, `SRC-005`):** Added real-time keyword search (hotel name, city, or amenity), quick city filter pills/dropdown, and price/rating sorting on `Dashboard.jsx`.
- **CR-002 — Booking Date Validation & Live Pricing (`SRC-004`, `SRC-006`):** Enforces check-out > check-in date validation and displays live itemized `nights × nightlyRate` calculations prior to confirmation.
- **CR-003 — Booking Cancellation & `localStorage` Sync (`DAT-002`, `SRC-003`):** Added `deleteBooking()`, `updateBookingStatus()`, `updateHotel()`, and `addHotel()` helpers in `src/utils/storage.js` with full UI controls.
- **Dedicated Hotel Detail Page (`SRC-006`):** Clicking any hotel card opens `src/pages/HotelDetail.jsx` with full property overview, amenities, selectable room tiers, and direct reservation form.
- **Fastest 1-Click Multi-Role Login (`SRC-002`):** Added 1-click instant role buttons for **Guest Explorer**, **Hotel Admin**, and **Super Admin** alongside standard email/password authentication.
- **Hotel Admin Portal (`SRC-007`, `SRC-009`):** Assigned hotel revenue KPI pads, 6-month revenue bar chart, room-tier donut chart, bookings management table, and live hotel & room pricing editor.
- **Super Admin Control Center (`SRC-008`, `SRC-009`):** Platform-wide KPIs (revenue, hotels, users, ratings), Revenue-by-Hotel and City distribution charts, "Who Booked Where" directory filterable by hotel, and **+ Register Hotel** workflow.
- **Hospitality Visual Design & Theme (`SRC-005`, `SRC-010`):** Five custom hotel/lobby photographs in `public/images/`, adaptive Light/Dark mode (`ThemeToggle.jsx`), and responsive mobile-friendly tables.

## 3. Verification Status
- Functional test cases `TC-01` through `TC-12` documented in `tests/TEST_CASES.md` and `tests/TEST_REPORT.md`.
- Production build (`npm run build`) verified cleanly (**41 modules transformed in 774 ms**).
- Physical and Functional Configuration Audits documented in `docs/CONFIGURATION_AUDIT_REPORT.md`.
