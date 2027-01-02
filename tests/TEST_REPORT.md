# Test Execution Log and Verification Report

**Project Title:** Design and Development of a Multi-Hotel Booking and Management Platform  
**Course:** Software Configuration Management (SCM) – AASTU, Department of Software Engineering  
**Configuration Item ID:** `TST-002`  
**Version:** 1.2.0  
**Owner:** Betelhem Wondale (Test Engineer / QA Lead)  

---

## 1. Verification Summary
- **Milestone:** Final Baseline 2 (`BL2`) / Release `v1.1` Verification
- **Build Verification:** Full Vite + React production bundle (`npm run build`) passed cleanly on `main` (**41 modules transformed**, `dist/index.html` 1.11 kB, `dist/assets/index-*.css` 31.64 kB, `dist/assets/index-*.js` 199.66 kB, built in **774 ms**).
- **Test Cases Covered:** `TC-01` through `TC-12` in `tests/TEST_CASES.md`.

---

## 2. Verification Matrix

| Test ID | Target CI(s) | Verification Scope | Build / Code Check | Interactive Browser Check | Notes |
|:---|:---|:---|:---|:---|:---|
| `TC-01` | `SRC-002`, `DAT-002` | 1-click & form login | Verified | Ready for live demo (`npm run dev`) | `FAST_ROLES` & `setDemoSession()` verified |
| `TC-02` | `SRC-002` | Empty field validation | Verified | Ready for live demo | `:user-invalid` + `aria-invalid` error state |
| `TC-03` | `SRC-003`, `DAT-001`, `SRC-010` | Hotel catalog & local images | Verified | Ready for live demo | Loads seeded hotels & `public/images/*` |
| `TC-04` | `SRC-006`, `DAT-002` | Card click → Hotel Detail booking | Verified | Ready for live demo | Whole card clickable; saves to `localStorage` |
| `TC-05` | `SRC-003`, `DAT-002` | `localStorage` persistence | Verified | Ready for live demo | Reads `mhbm_demo_bookings` on mount |
| `TC-06` | `SRC-001`, `SRC-002` | Logout session clear | Verified | Ready for live demo | Clears `mhbm_demo_user` |
| `TC-07` | `SRC-003` (`CR-001`) | Search, city pills & sort | Verified | Ready for live demo | Filters by name/city/amenity & sorts |
| `TC-08` | `SRC-006`, `SRC-004` (`CR-002`) | Date validation & pricing | Verified | Ready for live demo | Rejects `nights <= 0`; computes `nights * rate` |
| `TC-09` | `DAT-002`, `SRC-003` (`CR-003`) | Cancel saved booking | Verified | Ready for live demo | Calls `deleteBooking(id)` |
| `TC-10` | `SRC-007`, `SRC-009` | Hotel Admin stats, bookings & edit | Verified | Ready for live demo | Scoped strictly to assigned hotel (`hotelId`) |
| `TC-11` | `SRC-008`, `SRC-009` | Super Admin charts & hotel filter | Verified | Ready for live demo | Filters "who booked where" by `hotelId` |
| `TC-12` | `SRC-008`, `DAT-002` | Super Admin register new hotel | Verified | Ready for live demo | `addHotel()` persists to `mhbm_hotels` |

---

## 3. Sign-Off
- **QA / Test Lead:** Betelhem Wondale (`ETS0261/15`) — Production Vite build & multi-role code integration verified cleanly.
