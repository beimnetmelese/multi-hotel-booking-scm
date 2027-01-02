# Baseline 2 Record (`BL2`)

**Baseline ID:** `BL2`  
**Baseline Name:** Full Multi-Role React Prototype, Approved CR Fixes, Audit, and Final Report Baseline  
**Configuration Item ID:** `REL-005`  
**Version:** 1.1.0  
**Project:** Multi-Hotel Booking and Management Platform (AASTU Group 7)  
**Baseline Date:** January 2, 2027  
**Approved By:** Configuration Manager & QA / Audit Lead  

---

## 1. Purpose
**Baseline 2 (`BL2`)** freezes the integrated, production-verified multi-role React.js prototype (`Guest`, `Hotel Admin`, `Super Admin`) along with all three approved Change Requests (`CR-001`, `CR-002`, `CR-003`), updated test specifications (`TST-001`, `TST-002`), release documentation (`REL-006`, `REL-007`), PCA/FCA audit report (`DOC-013`), and final project report (`DOC-014`).

## 2. Repository & Tag Reference
- **GitHub Repository:** https://github.com/beimnetmelese/multi-hotel-booking-scm
- **Branch:** `main` (post-merge of all Group 7 PRs `#1`–`#5` and final integration)
- **Baseline 2 Tag:** `BL2`
- **Associated Release Tags:** `v1.0` (initial prototype), `v1.1` (full multi-role prototype + CR-001..CR-003)

## 3. Configuration Items Included in Baseline 2 (`BL2`)

| CI ID | Item Name | Location | Version | Owner |
|:---|:---|:---|:---|:---|
| `CFG-001`, `CFG-002`, `CFG-004` | Package manifest, lockfile & Vite config | `package.json`, `package-lock.json`, `vite.config.js` | 1.1.0 / 1.0.0 | Beimnet Melese Kebede |
| `SRC-001` | Root Multi-Role Router Shell | `src/App.jsx`, `src/main.jsx`, `index.html` | 1.2.0 | Beimnet Melese Kebede |
| `SRC-002`, `SRC-005` | Fastest 1-Click Login & CSS Design System | `src/pages/Login.jsx`, `src/styles/` | 1.1.0 | Basliel Mesfin Amare / CM |
| `SRC-003`, `DAT-001` | Guest Dashboard & Sample Hotels JSON | `src/pages/Dashboard.jsx`, `src/data/hotels.json` | 1.2.0 | Beamlak Dereje Mandefro / CM |
| `SRC-004`, `DAT-002` | Booking Modal & `localStorage` Store | `src/components/BookingModal.jsx`, `src/utils/storage.js` | 1.2.0 | Betelhem Wondale / CM |
| `SRC-006`–`SRC-010` | Hotel Detail, Hotel Admin, Super Admin, Charts, ThemeToggle & Hotel Images | `src/pages/HotelDetail.jsx`, `HotelAdminDashboard.jsx`, `SuperAdminDashboard.jsx`, `src/components/`, `public/images/` | 1.0.0 | Group 7 |
| `DES-001`, `DES-002`, `REQ-001` | Updated Requirements, UI Flow & Architecture | `docs/REQUIREMENTS.md`, `docs/design/` | 1.1.0 | Group 7 |
| `DOC-008`–`DOC-012` | CR Form, `CR-001`–`CR-003`, Change Log | `docs/CHANGE_REQUEST_FORM.md`, `docs/change-requests/`, `docs/CHANGE_LOG.md` | 1.0.0 | Group 7 |
| `TST-001`, `TST-002` | Test Cases (`TC-01`–`TC-12`) & Verification Report | `tests/TEST_CASES.md`, `tests/TEST_REPORT.md` | 1.2.0 | Betelhem Wondale |
| `REL-006`, `REL-007` | Release Notes `v1.0` and `v1.1` | `releases/RELEASE_NOTES_v1.0.md`, `releases/RELEASE_NOTES_v1.1.md` | 1.0.0 / 1.1.0 | Basliel / Beamlak / CM |
| `DOC-013`, `DOC-014` | PCA/FCA Audit Report & Final Project Report | `docs/CONFIGURATION_AUDIT_REPORT.md`, `docs/FINAL_PROJECT_REPORT.md` | 1.2.0 / 1.1.0 | Betelhem / Group 7 |

## 4. Sign-Off
- **Signed:** Configuration Manager & QA / Audit Lead — Baseline `BL2` Verified.
