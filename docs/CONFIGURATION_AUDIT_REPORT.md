# Configuration Audit Report (PCA & FCA)

**Project Title:** Design and Development of a Multi-Hotel Booking and Management Platform  
**University / Department:** Addis Ababa Science and Technology University (AASTU), Department of Software Engineering  
**Course:** Software Configuration Management (SCM)  
**Group:** Group 7 (Basliel Mesfin, Beamlak Dereje, Betelhem Wondale, Beimnet Melese)  
**Configuration Item ID:** `DOC-013`  
**Version:** 1.2.0  
**Audit Date:** January 2, 2027  
**Audit Team:** Betelhem Wondale (`ETS0261/15`, QA / Audit Lead) & Beimnet Melese Kebede (`ETS0219/15`, Configuration Manager)  
**Governing Standard:** IEEE Std 828-2012 / `docs/SCMP.md` (Section 10)  

---

## 1. Executive Summary

This Configuration Audit Report documents the formal **Physical Configuration Audit (PCA)** and **Functional Configuration Audit (FCA)** conducted for **Deliverable 7** on the **StayEthiopia Multi-Hotel Booking and Management Platform** academic prototype. The audit verifies that the final integrated `main` branch satisfies all configuration identification, version control, change management, baseline, release, and multi-role functional requirements defined in `docs/SCMP.md` and `docs/REQUIREMENTS.md`.

### Audit Outcome Summary

| Audit Dimension | Scope Evaluated | Result | Key Evidence |
|:---|:---|:---:|:---|
| **Physical Configuration Audit (PCA)** | Repository layout, CI inventory completeness, naming rules, version consistency, tag integrity | **PASS** | All 43 CIs registered in `docs/CI_INVENTORY.csv`; `/docs`, `/src`, `/tests`, `/releases`, and `/public/images` verified on `main`. |
| **Functional Configuration Audit (FCA)** | Core requirements (`FR-01`–`FR-10`), approved CRs (`CR-001`–`CR-003`), Vite/React build, test cases | **PASS** | `npm run build` (`vite build`) passed cleanly (41 modules, 774 ms); all 12 test cases (`TC-01`–`TC-12`) mapped. |

---

## 2. Audit Reference Baselines and Governing Artifacts

The audit evaluated the actual `main` repository state against the following controlled governance artifacts:

1. **Software Configuration Management Plan:** `docs/SCMP.md` (`DOC-003`, v1.1.0)
2. **Configuration Identification Document:** `docs/CONFIGURATION_IDENTIFICATION.md` (`DOC-004`, v1.3.0)
3. **Master Configuration Item Register:** `docs/CI_INVENTORY.csv` (`REL-002`, v1.4.0)
4. **Naming & Versioning Standards:** `docs/CI_NAMING_CONVENTIONS.md` (`DOC-005`, v1.0.0)
5. **Software Requirements Specification:** `docs/REQUIREMENTS.md` (`REQ-001`, v1.1.0)
6. **Change Control Records:** `docs/CHANGE_REQUEST_FORM.md` (`DOC-008`), `CR-001.md`–`CR-003.md`, `docs/CHANGE_LOG.md` (`DOC-012`)
7. **Baseline & Release Records:** `BASELINE_BL1_RECORD.md` (`REL-004`), `BASELINE_BL2_RECORD.md` (`REL-005`), `RELEASE_NOTES_v1.0.md` (`REL-006`), `RELEASE_NOTES_v1.1.md` (`REL-007`)

---

## 3. Physical Configuration Audit (PCA)

The Physical Configuration Audit inspects the physical repository contents on `main` to confirm that every expected deliverable exists in its designated location, follows agreed naming rules, carries consistent version numbers, and matches the CI Register.

### 3.1 Directory Structure Verification (Deliverable 3 Compliance)
| Required Folder | Purpose | Key Tracked Files Verified on `main` | PCA Status |
|:---|:---|:---|:---:|
| `/docs` | SCM plans, CI specs, requirements, design, CRs, baselines, audit, final report | `SCMP.md`, `CI_INVENTORY.csv`, `CONFIGURATION_IDENTIFICATION.md`, `CI_NAMING_CONVENTIONS.md`, `REQUIREMENTS.md`, `CHANGE_REQUEST_FORM.md`, `CHANGE_LOG.md`, `CONFIGURATION_AUDIT_REPORT.md`, `FINAL_PROJECT_REPORT.md`, `USER_GUIDE.md`, `SCM_SELECTED_TOOL.md`, `design/`, `change-requests/`, `baselines/` | **Pass** |
| `/src` | React.js multi-role prototype modules & data | `main.jsx`, `App.jsx`, `pages/Login.jsx`, `pages/Dashboard.jsx`, `pages/HotelDetail.jsx`, `pages/HotelAdminDashboard.jsx`, `pages/SuperAdminDashboard.jsx`, `components/BookingModal.jsx`, `components/AnalyticsCharts.jsx`, `components/ThemeToggle.jsx`, `data/hotels.json`, `styles/`, `utils/storage.js` | **Pass** |
| `/public/images` | Local hospitality photography assets | `hero-lobby.jpg`, `skylight-grand.jpg`, `kuriftu-resort.jpg`, `haile-hawassa.jpg`, `blue-nile-lodge.jpg` | **Pass** |
| `/tests` | Functional test specification and verification log | `TEST_CASES.md`, `TEST_REPORT.md` | **Pass** |
| `/releases` | Release directory guide and release notes | `README.md`, `RELEASE_NOTES_v1.0.md`, `RELEASE_NOTES_v1.1.md` | **Pass** |
| Root (`/`) | Repository entry, package manifest, lockfile, bundler config | `README.md`, `index.html`, `package.json`, `package-lock.json`, `vite.config.js`, `.gitignore` | **Pass** |

### 3.2 Naming Conventions Audit (`CI_NAMING_CONVENTIONS.md`)
- **CI Identifier Uniqueness:** Every entry in `docs/CI_INVENTORY.csv` uses the `CATEGORY-NUMBER` format (`REQ-001`, `DES-001`–`002`, `SRC-001`–`010`, `DB-001`, `DAT-001`–`002`, `TST-001`–`002`, `CFG-001`–`004`, `DOC-001`–`014`, `REL-001`–`007`) with **zero duplicate identifiers** (43 unique CI IDs).
- **Obsolete CI Handling:** `DOC-006` (`docs/SCM Selected Tool.pdf`) was formally retired and marked `Obsolete` when superseded by `DOC-007` (`docs/SCM_SELECTED_TOOL.md`), preserving identifier immutability without reuse.
- **Source File Naming:** React component and page files consistently follow `PascalCase.jsx` (`App.jsx`, `Login.jsx`, `Dashboard.jsx`, `HotelDetail.jsx`, `HotelAdminDashboard.jsx`, `SuperAdminDashboard.jsx`, `BookingModal.jsx`, `AnalyticsCharts.jsx`, `ThemeToggle.jsx`), while utilities and data files follow lowercase/camelCase (`storage.js`, `hotels.json`, `main.jsx`).
- **Documentation Naming:** Formal governance documents consistently use `UPPERCASE_SNAKE_CASE.md`.

### 3.3 Version Number & Git History Consistency
- `package.json` (`CFG-001`) and `package-lock.json` (`CFG-002`) specify version `1.1.0`, matching Release `v1.1` (`REL-007`) and `RELEASE_NOTES_v1.1.md`.
- Git history on `main` preserves **5 merged Pull Requests** (`#1` through `#5`), over 30 commits across branches, and annotated tags `ci-baseline-v1.0`, `BL1`, `v1.0`, `v1.1`, and `BL2`.
- Category `DB-001` (Relational Database Schemas and Migration Scripts) remains explicitly documented as `Not Applicable` because the prototype uses client-side `localStorage` and static JSON (`hotels.json`) with no database server.

### 3.4 PCA Remediation Observed During Integration
During post-merge verification of Pull Request `#3` (`feature/assigned-tasks`), the audit identified that four files (`src/components/BookingModal.jsx`, `src/utils/storage.js`, `tests/TEST_CASES.md`, `tests/TEST_REPORT.md`) had not been included in the PR branch update. Those four files were restored and committed (`8835470`, `040a96d`), and subsequent UI/multi-role upgrades were tracked through `CI_INVENTORY.csv` (`REL-002` v1.4.0) before finalizing `BL2` and `v1.1`.

---

## 4. Functional Configuration Audit (FCA)

The Functional Configuration Audit verifies that the implemented React prototype satisfies all baseline functional requirements (`FR-01`–`FR-10`) and all three approved Change Requests (`CR-001`–`CR-003`).

### 4.1 Requirements & Change Request Traceability Matrix
| Req / CR ID | Functional Capability | Implementing CI(s) | Test Case(s) | Verification Status |
|:---|:---|:---|:---|:---:|
| `FR-01`, `FR-02` | Fastest 1-click role login + standard form validation, session storage | `SRC-002` (`Login.jsx`), `SRC-001` (`App.jsx`), `DAT-002` (`storage.js`) | `TC-01`, `TC-02` | **Verified** |
| `FR-03` | Hotel catalog display with bespoke imagery, ratings, and amenities | `SRC-003` (`Dashboard.jsx`), `DAT-001` (`hotels.json`), `SRC-010` | `TC-03` | **Verified** |
| `FR-04` / `CR-001` | Real-time hotel search, city pills/dropdown, and sort controls | `SRC-003` (`Dashboard.jsx`), `SRC-005` (`App.css`) | `TC-07` | **Verified** |
| `FR-05`, `FR-06` | Clickable hotel cards → dedicated Hotel Detail page & room booking | `SRC-006` (`HotelDetail.jsx`), `DAT-002` (`storage.js`) | `TC-04`, `TC-05` | **Verified** |
| `CR-002` | Check-in/out date validation and live `nights × pricePerNight` total | `SRC-004` (`BookingModal.jsx`), `SRC-006` (`HotelDetail.jsx`) | `TC-08` | **Verified** |
| `FR-07`, `CR-003` | Saved bookings view on Dashboard with `deleteBooking()` cancellation | `DAT-002` (`storage.js`), `SRC-003` (`Dashboard.jsx`) | `TC-05`, `TC-09` | **Verified** |
| `FR-08` | Logout action clearing session and returning to Login page | `SRC-001` (`App.jsx`), `SRC-003`, `SRC-007`, `SRC-008` | `TC-06` | **Verified** |
| `FR-09` | Hotel Admin revenue charts, hotel-scoped bookings, and live hotel editor | `SRC-007` (`HotelAdminDashboard.jsx`), `SRC-009` | `TC-10` | **Verified** |
| `FR-10` | Super Admin platform analytics, "who booked where" hotel filter, and hotel registration | `SRC-008` (`SuperAdminDashboard.jsx`), `SRC-009` | `TC-11`, `TC-12` | **Verified** |

### 4.2 Production Build & Module Integration Evidence
- **Build Command Executed:** `npm run build` (`vite build`) on the integrated `main` source tree.
- **Observed Result:** Exit code `0`; `41 modules transformed`; output bundles produced cleanly (`dist/index.html` 1.11 kB, `dist/assets/index-*.css` 31.64 kB, `dist/assets/index-*.js` 199.66 kB) in `774 ms` with zero unresolved imports or syntax errors.

---

## 5. Findings, Action Items, and Audit Sign-Off

### 5.1 Open Administrative Action Item
1. **GitHub Releases Publication (Deliverable 6):** Git tags `v1.0` and `v1.1` and their release note files are pushed to GitHub; publishing the two entries in the GitHub Releases Web UI completes Deliverable 6.
2. **Interactive Browser Walkthrough:** Automated Vite bundling and code-level verification passed; a live browser walkthrough (`npm run dev`) across all three roles is ready for instructor demonstration.

### 5.2 Audit Sign-Off
Based on the physical and functional evidence inspected on `main`, the **Multi-Hotel Booking and Management Platform** passes both PCA and FCA checks for **Deliverable 7**.

- **QA / Audit Lead:** Betelhem Wondale (`ETS0261/15`) — January 2, 2027  
- **Configuration Manager:** Beimnet Melese Kebede (`ETS0219/15`) — January 2, 2027
