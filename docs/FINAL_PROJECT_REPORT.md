# Final Project Report

**University:** Addis Ababa Science and Technology University (AASTU)  
**College / Department:** College of Engineering — Department of Software Engineering  
**Course:** Software Configuration Management (SCM)  
**Project Title:** Design and Development of a Multi-Hotel Booking and Management Platform  
**Group:** Group 7  
**Configuration Item ID:** `DOC-014`  
**Version:** 1.1.0  
**Date:** January 2, 2027  
**GitHub Repository:** https://github.com/beimnetmelese/multi-hotel-booking-scm  

---

## 1. Group Members and SCM Roles

| No. | Full Name | Student ID | Primary SCM & Project Responsibilities |
|:---:|:---|:---:|:---|
| 1 | **BASLIEL MESFIN AMARE** | `ETS0200/15` | Frontend Developer & Architect — Login UI (`SRC-002`), CSS styling (`SRC-005`), Frontend Architecture (`DES-002`), `CR-001`, Release `v1.0` notes. |
| 2 | **BEAMLAK DEREJE MANDEFRO** | `ETS0204/15` | Frontend Developer & Change Log Maintainer — Hotel Dashboard (`SRC-003`), Sample Data (`DAT-001`), `CR-002`, Master Change Log (`DOC-012`), User Guide (`DOC-002`), Release `v1.1` notes. |
| 3 | **BETELHEM WONDALE** | `ETS0261/15` | QA / Test & Audit Lead — Booking Modal (`SRC-004`), `localStorage` utility (`DAT-002`), `CR-003`, Test Cases & Report (`TST-001`, `TST-002`), Baseline 2 Record (`REL-005`), PCA & FCA Audit Report (`DOC-013`). |
| 4 | **BEIMNET MELESE KEBEDE** | `ETS0219/15` | Configuration Manager & Integration Lead — SCMP (`DOC-003`), CI Identification (`DOC-004`, `REL-002`), Naming Standards (`DOC-005`), Multi-Role Routing, Hotel Detail, Admin Analytics, & Vite Config (`SRC-001`, `SRC-006`–`SRC-010`, `CFG-001`, `CFG-004`), CR Form (`DOC-008`), Baseline 1 Record (`REL-004`), PR Merges & Baselines. |

---

## 2. Executive Summary and Project Scope

The **StayEthiopia Multi-Hotel Booking and Management Platform** demonstrates the end-to-end application of Software Configuration Management (SCM) principles using Git, GitHub, and IEEE Std 828-2012-aligned documentation. The technical implementation is a **multi-role React.js + Vite web application** backed by static JSON (`src/data/hotels.json`) and browser `localStorage` (`src/utils/storage.js`), featuring:

1. **Fastest 1-Click & Email Login (`src/pages/Login.jsx`):** Instant access to **Guest Explorer**, **Hotel Admin**, and **Super Admin** portals alongside accessible form authentication.
2. **Guest Portal & Dedicated Hotel Detail Page (`src/pages/Dashboard.jsx`, `src/pages/HotelDetail.jsx`):** Search, city filter pills, sorting, clickable hotel cards with bespoke local photography (`public/images/`), room tier selection, date/price validation, and `localStorage` booking persistence & cancellation.
3. **Hotel Admin Portal (`src/pages/HotelAdminDashboard.jsx`):** Property-scoped revenue & occupancy KPI stat pads, revenue trend & room-tier charts, booking status management, and live hotel/room pricing editing.
4. **Super Admin Control Center (`src/pages/SuperAdminDashboard.jsx`):** Platform-wide revenue, hotel, and user analytics charts, "who booked where" directory filterable by hotel, and new hotel registration.
5. **Relational Database Assessment (`DB-001`):** Explicitly classified as **Not Applicable** since persistence uses client-side browser `localStorage` and static JSON.

---

## 3. Summary of SCM Deliverables Completed

| Objective / Deliverable | Key Artifacts Produced | Verification & Repository Evidence |
|:---|:---|:---|
| **Deliverable 1: SCM Plan (SCMP)** | [`docs/SCMP.md`](SCMP.md), [`docs/CI_NAMING_CONVENTIONS.md`](CI_NAMING_CONVENTIONS.md) | 6–7 page IEEE 828-2012 tailored SCMP covering roles, naming, versioning, branching, CRs, baselines, audits, and tools. |
| **Deliverable 2: CI Identification** | [`docs/CI_INVENTORY.csv`](CI_INVENTORY.csv), [`docs/CONFIGURATION_IDENTIFICATION.md`](CONFIGURATION_IDENTIFICATION.md), [`docs/REQUIREMENTS.md`](REQUIREMENTS.md), [`docs/design/UI_NAVIGATION_FLOW.md`](design/UI_NAVIGATION_FLOW.md) | 43 uniquely numbered CIs across `REQ`, `DES`, `SRC`, `DB` (N/A), `DAT`, `TST`, `CFG`, `DOC`, and `REL`. |
| **Deliverable 3: GitHub Repository Setup** | `/docs`, `/src`, `/public/images`, `/tests`, `/releases`, [`README.md`](../README.md) | 30+ commits across branches, 7 remote branches, and **5 merged Pull Requests** (`#1`–`#5`). |
| **Deliverable 4: Change Control** | [`docs/CHANGE_REQUEST_FORM.md`](CHANGE_REQUEST_FORM.md), [`CR-001.md`](change-requests/CR-001.md), [`CR-002.md`](change-requests/CR-002.md), [`CR-003.md`](change-requests/CR-003.md), [`docs/CHANGE_LOG.md`](CHANGE_LOG.md) | 3 formally documented, CCB-approved, and implemented Change Requests (`CR-001` search/filter, `CR-002` date/price validation, `CR-003` booking cancel). |
| **Deliverable 5: Baselines** | [`docs/baselines/BASELINE_BL1_RECORD.md`](baselines/BASELINE_BL1_RECORD.md), [`docs/baselines/BASELINE_BL2_RECORD.md`](baselines/BASELINE_BL2_RECORD.md) | Annotated Git tags **`BL1`** (initial repo & docs) and **`BL2`** (final multi-role prototype + CR fixes), plus initial `ci-baseline-v1.0`. |
| **Deliverable 6: Release Management** | [`releases/RELEASE_NOTES_v1.0.md`](../releases/RELEASE_NOTES_v1.0.md), [`releases/RELEASE_NOTES_v1.1.md`](../releases/RELEASE_NOTES_v1.1.md) | Annotated Git tags **`v1.0`** (initial working system) and **`v1.1`** (multi-role CR-enhanced system) prepared for GitHub Releases publication. |
| **Deliverable 7: Configuration Audit** | [`docs/CONFIGURATION_AUDIT_REPORT.md`](CONFIGURATION_AUDIT_REPORT.md) | Physical & Functional Configuration Audit confirming naming/version integrity and clean `vite build` (41 modules, 774 ms). |

---

## 4. Lessons Learned and SCM Observations

1. **Identifier Immutability (`DOC-006` → `DOC-007`):** When a binary PDF (`docs/SCM Selected Tool.pdf`) was replaced with a Git-diffable Markdown report (`docs/SCM_SELECTED_TOOL.md`), retaining `DOC-006` as `Obsolete` instead of reusing the ID preserved commit traceability.
2. **Pull Request Verification Matters:** During post-merge audit of PR `#3`, missing source and test files were caught immediately because `Dashboard.jsx` failed export verification against `storage.js`. Restoring those files and verifying `npm run build` prevented a broken baseline.
3. **Branch Isolation Reduces Conflicts:** Assigning disjoint file sets across feature branches allowed all 5 Pull Requests to merge cleanly into `main` without merge conflicts.

---

## 5. Conclusion

All seven objectives and deliverables of the AASTU Software Configuration Management Mini Project have been systematically executed and documented under formal version control. The repository provides complete end-to-end traceability from requirements (`REQ-001`) and design (`DES-001`, `DES-002`) through controlled change requests (`CR-001`–`CR-003`), baselines (`BL1`, `BL2`), releases (`v1.0`, `v1.1`), and configuration auditing (`DOC-013`).
