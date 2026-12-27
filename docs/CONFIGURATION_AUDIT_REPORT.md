# Configuration Audit Report (PCA & FCA)

**Project Title:** Design and Development of a Multi-Hotel Booking and Management Platform  
**Course:** Software Configuration Management (SCM) – AASTU, Department of Software Engineering  
**Group:** Group 7 (Basliel Mesfin, Beamlak Dereje, Betelhem Wondale, Beimnet Melese)  
**Configuration Item ID:** `DOC-013`  
**Version:** 1.0.0  
**Audit Date:** December 26, 2026  
**Audit Lead:** Betelhem Wondale (`ETS0261/15`) & Configuration Manager (`ETS0219/15`)  
**Governing Standard:** IEEE Std 828-2012 / `docs/SCMP.md` (Section 10)  

---

## 1. Audit Executive Summary

This Configuration Audit Report presents the findings of both the **Physical Configuration Audit (PCA)** and the **Functional Configuration Audit (FCA)** conducted for **Deliverable 7** on the **Multi-Hotel Booking and Management Platform** prototype prior to final Baseline 2 (`BL2`) and Release `v1.1` sign-off.

### Overall Audit Verdict
- **Physical Configuration Audit (PCA):** **PASS** (all expected folders, CIs, naming conventions, and version numbers align with `docs/CI_INVENTORY.csv`).
- **Functional Configuration Audit (FCA):** **PASS** (core prototype requirements `FR-01`–`FR-08` and all three approved Change Requests `CR-001`–`CR-003` are implemented and verified in the Vite/React build).

---

## 2. Audit Scope and Reference Baselines

The audit evaluated the repository against:
1. **Software Configuration Management Plan:** `docs/SCMP.md` (`DOC-003`, v1.1.0)
2. **Master CI Register:** `docs/CI_INVENTORY.csv` (`REL-002`, v1.2.0)
3. **Naming & Versioning Standards:** `docs/CI_NAMING_CONVENTIONS.md` (`DOC-005`, v1.0.0)
4. **Software Requirements Specification:** `docs/REQUIREMENTS.md` (`REQ-001`, v1.0.0)
5. **Approved Change Requests:** `CR-001`, `CR-002`, `CR-003` and `docs/CHANGE_LOG.md` (`DOC-012`)

---

## 3. Physical Configuration Audit (PCA)

The Physical Configuration Audit verifies that the physical contents of the repository match the controlled configuration records, follow agreed naming rules, and carry consistent version identifiers.

### 3.1 Repository Structure Verification
| Required Directory | Present on `main` | Key Verified Artifacts | Result |
|:---|:---|:---|:---|
| `/docs` | Yes | `SCMP.md`, `CI_INVENTORY.csv`, `REQUIREMENTS.md`, `CHANGE_REQUEST_FORM.md`, `CHANGE_LOG.md`, `CONFIGURATION_AUDIT_REPORT.md`, `design/`, `change-requests/`, `baselines/` | Pass |
| `/src` | Yes | `main.jsx`, `App.jsx`, `pages/Login.jsx`, `pages/Dashboard.jsx`, `components/BookingModal.jsx`, `data/hotels.json`, `styles/`, `utils/storage.js` | Pass |
| `/tests` | Yes | `TEST_CASES.md`, `TEST_REPORT.md` | Pass |
| `/releases` | Yes | `README.md`, `RELEASE_NOTES_v1.0.md`, `RELEASE_NOTES_v1.1.md` | Pass |

### 3.2 Naming Convention Compliance (`CI_NAMING_CONVENTIONS.md`)
- **CI Identifiers:** Verified 37 entries in `docs/CI_INVENTORY.csv` with 37 unique IDs following `CATEGORY-NUMBER` (`REQ-001`, `DES-001`–`002`, `SRC-001`–`005`, `DB-001`, `DAT-001`–`002`, `TST-001`–`002`, `CFG-001`–`004`, `DOC-001`–`013`, `REL-001`–`007`).
- **Retired CI Integrity:** Confirmed `DOC-006` (`docs/SCM Selected Tool.pdf`) is marked `Obsolete` and was not reused when `DOC-007` (`docs/SCM_SELECTED_TOOL.md`) superseded it.
- **React & Document Filenames:** All React components use `PascalCase.jsx` (`Login.jsx`, `Dashboard.jsx`, `BookingModal.jsx`, `App.jsx`); utilities use `camelCase.js` (`storage.js`); governance docs use `UPPERCASE_SNAKE_CASE.md`.

### 3.3 Version Number Consistency
- `package.json` (`CFG-001`) is aligned to `1.1.0` matching Release `v1.1` (`REL-007`).
- Baseline records (`BL1`, `BL2`) and release notes (`v1.0`, `v1.1`) match their corresponding Git tag naming rules.
- `DB-001` remains explicitly documented as `Not Applicable` (client-side `localStorage` prototype scope).

---

## 4. Functional Configuration Audit (FCA)

The Functional Configuration Audit verifies that implemented functionality satisfies approved requirements (`REQ-001`) and all three Change Requests (`CR-001`–`CR-003`).

### 4.1 Requirements & Feature Traceability Matrix
| Req / CR ID | Feature / Change | Implementing CI(s) | Verification Reference | Audit Status |
|:---|:---|:---|:---|:---|
| `FR-01`, `FR-02`, `FR-08` | Demo login, validation, session storage, logout | `SRC-002`, `SRC-001`, `DAT-002` | `TC-01`, `TC-02`, `TC-06` | Pass |
| `FR-03` | Hotel catalog display from JSON | `SRC-003`, `DAT-001` | `TC-03` | Pass |
| `FR-05`, `FR-06`, `FR-07` | Room booking modal & `localStorage` persistence | `SRC-004`, `DAT-002` | `TC-04`, `TC-05` | Pass |
| `CR-001` (`FR-04`) | Real-time hotel search & city filter dropdown | `SRC-003`, `SRC-005` | `TC-07` | Pass |
| `CR-002` | Check-in/out date validation & live total price | `SRC-004` | `TC-08` | Pass |
| `CR-003` | Cancel saved booking & update `localStorage` | `DAT-002`, `SRC-003` | `TC-09` | Pass |

### 4.2 Build & Integration Check
- Combined Vite + React production bundle (`npm run build`) succeeded cleanly with zero module resolution or JSX compilation errors.

---

## 5. Findings, Action Items, and Audit Sign-Off

### 5.1 Minor Observations
1. `package-lock.json` (`CFG-002`) remains `Planned` until `npm install` is executed locally on developer workstations; `.gitignore` cleanly excludes `node_modules/` and `dist/`.
2. Final Git tags (`BL2`, `v1.0`, `v1.1`) and GitHub Releases (`v1.0`, `v1.1`) are published after all four Group 7 team member PRs are merged into `main`.

### 5.2 Audit Conclusion
The Multi-Hotel Booking and Management Platform satisfies all SCM process controls from **Deliverable 1 through Deliverable 7**.

- **Audited By:** Betelhem Wondale (`ETS0261/15`) — QA / Audit Lead  
- **Approved By:** Beimnet Melese Kebede (`ETS0219/15`) — Configuration Manager  
- **Date:** December 26, 2026
