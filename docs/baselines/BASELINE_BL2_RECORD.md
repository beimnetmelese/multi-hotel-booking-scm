# Baseline 2 Record (`BL2`)

**Baseline ID:** `BL2`  
**Baseline Name:** Working React Prototype and Approved CR Fixes Baseline  
**Configuration Item ID:** `REL-005`  
**Version:** 1.0.0  
**Project:** Multi-Hotel Booking and Management Platform (AASTU Group 7)  
**Baseline Date:** December 2026  
**Approved By:** Configuration Manager & QA / Audit Lead  

---

## 1. Purpose
**Baseline 2 (`BL2`)** freezes the integrated working React prototype along with all three approved Change Requests (`CR-001`, `CR-002`, `CR-003`), updated test specifications (`TST-001`, `TST-002`), release documentation (`REL-006`, `REL-007`), and audit records (`DOC-013`). It corresponds to **Deliverable 5 (Baseline 2)** and underpins **Release `v1.1`**.

## 2. Repository & Tag Reference
- **GitHub Repository:** https://github.com/beimnetmelese/multi-hotel-booking-scm
- **Branch:** `main` (post-merge of all Group 7 member branches)
- **Baseline 2 Tag:** `BL2` (applied on `main` after merging Basliel, Beamlak, and Betelhem's PRs)
- **Associated Release Tags:** `v1.0` (initial prototype), `v1.1` (prototype + CR-001..CR-003)

## 3. Configuration Items Added / Updated in Baseline 2 (`BL2`)

| CI ID | Item Name | Location | Version | Owner |
|:---|:---|:---|:---|:---|
| `CFG-001`, `CFG-004` | Package manifest & Vite config | `package.json`, `vite.config.js` | 1.1.0 / 1.0.0 | Beimnet Melese Kebede |
| `SRC-001` | Root App shell | `src/App.jsx` | 1.1.0 | Beimnet Melese Kebede |
| `SRC-002`, `SRC-005` | Login Page & CSS Stylesheets | `src/pages/Login.jsx`, `src/styles/` | 1.0.0 | Basliel Mesfin Amare |
| `DES-002` | Frontend Architecture Spec | `docs/design/ARCHITECTURE_OVERVIEW.md` | 1.0.0 | Basliel Mesfin Amare |
| `SRC-003`, `DAT-001` | Dashboard & Sample Hotels JSON | `src/pages/Dashboard.jsx`, `src/data/hotels.json` | 1.1.0 | Beamlak Dereje Mandefro |
| `SRC-004`, `DAT-002` | Booking Modal & `localStorage` helper | `src/components/BookingModal.jsx`, `src/utils/storage.js` | 1.1.0 | Betelhem Wondale |
| `DOC-008`–`DOC-012` | CR Form, `CR-001`–`CR-003`, Change Log | `docs/CHANGE_REQUEST_FORM.md`, `docs/change-requests/`, `docs/CHANGE_LOG.md` | 1.0.0 | Group 7 |
| `TST-001`, `TST-002` | Test Cases & Test Report | `tests/TEST_CASES.md`, `tests/TEST_REPORT.md` | 1.1.0 | Betelhem Wondale |
| `REL-006`, `REL-007` | Release Notes `v1.0` and `v1.1` | `releases/RELEASE_NOTES_v1.0.md`, `releases/RELEASE_NOTES_v1.1.md` | 1.0.0 | Basliel / Beamlak |
| `DOC-013` | Configuration Audit Report (PCA & FCA) | `docs/CONFIGURATION_AUDIT_REPORT.md` | 1.0.0 | Betelhem Wondale |

## 4. Sign-Off
- **Signed:** Configuration Manager & QA / Audit Lead — Baseline `BL2` ready upon PR merge & tag creation.
