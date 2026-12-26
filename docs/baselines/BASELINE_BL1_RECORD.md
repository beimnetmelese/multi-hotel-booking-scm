# Baseline 1 Record (`BL1`)

**Baseline ID:** `BL1` (extends initial SCM baseline tag `ci-baseline-v1.0`)  
**Baseline Name:** Initial Repository Setup, Governance Documents, and CI Register Baseline  
**Configuration Item ID:** `REL-004`  
**Version:** 1.0.0  
**Project:** Multi-Hotel Booking and Management Platform (AASTU Group 7)  
**Baseline Date:** December 2026  
**Approved By:** Configuration Manager & Project Manager  

---

## 1. Purpose
**Baseline 1 (`BL1`)** freezes the initial controlled state of the project after completing **Deliverable 1 (SCMP)**, **Deliverable 2 (CI Identification)**, and **Deliverable 3 (GitHub Repository Setup)**. It establishes the authoritative starting point for prototype implementation, Change Request (`CR-001`–`CR-003`) execution, and subsequent **Baseline 2 (`BL2`)**.

## 2. Repository & Tag Reference
- **GitHub Repository:** https://github.com/beimnetmelese/multi-hotel-booking-scm
- **Branch:** `main`
- **Baseline 1 Tags:** `ci-baseline-v1.0` (Task 2 Identification Freeze) and `BL1` (Deliverable 3 Merged Repository Setup)
- **Key Baseline Commits:**
  - `83b0329` / `15a2c3b` — Initial SCM documents and Group 7 `README.md` (`ci-baseline-v1.0`)
  - `a4c1baf` — Merged PR #1 (`feature/requirements-and-mockups`)
  - `afcc382` — Merged PR #2 (`feature/repo-structure-skeleton`)
  - `7594c09` — Standardized SCM Selected Tool report (`DOC-007`)

## 3. Configuration Items Included in Baseline 1 (`BL1`)

| CI ID | Item Name | Location | Version | Status |
|:---|:---|:---|:---|:---|
| `DOC-001` | Project README and Setup Guide | `README.md` | 1.1.0 | Included |
| `DOC-003` | Software Configuration Management Plan (SCMP) | `docs/SCMP.md` | 1.1.0 | Included |
| `DOC-004` | Configuration Identification Document | `docs/CONFIGURATION_IDENTIFICATION.md` | 1.1.0 | Included |
| `DOC-005` | CI Naming Conventions and Versioning Standards | `docs/CI_NAMING_CONVENTIONS.md` | 1.0.0 | Included |
| `DOC-007` | SCM Selected Tool Identification Report | `docs/SCM_SELECTED_TOOL.md` | 1.0.0 | Included |
| `REQ-001` | Software Requirements Specification | `docs/REQUIREMENTS.md` | 1.0.0 | Included |
| `DES-001` | UI Mockups and Navigation Flow | `docs/design/UI_NAVIGATION_FLOW.md` | 1.0.0 | Included |
| `REL-001` | Initial Project Configuration Baseline Record | `docs/INITIAL_CONFIGURATION_BASELINE.md` | 1.0.0 | Included |
| `REL-002` | Master Configuration Item Inventory | `docs/CI_INVENTORY.csv` | 1.1.0 | Included |
| `REL-003` | Releases Directory Guide | `releases/README.md` | 1.0.0 | Included |
| `CFG-001` | Node.js Package Manifest (Initial) | `package.json` | 0.1.0 | Included |
| `CFG-003` | Git Version Control Ignore Rules | `.gitignore` | 1.0.0 | Included |
| `SRC-001`–`SRC-005`, `DAT-001`–`DAT-002`, `TST-001`–`TST-002` | Initial `/src` skeleton & `/tests` templates | `src/`, `tests/` | 0.1.0 / 1.0.0 | Included |

## 4. Change Control & Sign-Off
Any modification to items frozen in `BL1` requires a formal Change Request (`docs/CHANGE_REQUEST_FORM.md`), branch isolation, peer review via Pull Request, and tracking in `docs/CHANGE_LOG.md`.

- **Signed:** Configuration Manager (Group 7) — Baseline `BL1` Verified.
