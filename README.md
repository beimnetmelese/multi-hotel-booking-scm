# ADDIS ABABA SCIENCE AND TECHNOLOGY UNIVERSITY
## COLLEGE OF ENGINEERING
### Course: Software Configuration Management (SCM)
### PROJECT TITLE: DESIGN AND DEVELOPMENT OF A MULTI-HOTEL BOOKING AND MANAGEMENT PLATFORM
### GROUP: 7

---

## Group Members

| No. | Full Name | Student ID |
|:---:|:---|:---:|
| 1 | **BASLIEL MESFIN AMARE** | ETS0200/15 |
| 2 | **BEAMLAK DEREJE MANDEFRO** | ETS0204/15 |
| 3 | **BETELHEM WONDALE** | ETS0261/15 |
| 4 | **BEIMNET MELESE KEBEDE** | ETS0219/15 |

---

## Project Overview

The **Multi-Hotel Booking and Management Platform** is a web-based platform designed to enable prospective guests to explore multiple hotels, check room availability and amenities, and initiate room reservations.

### Academic Implementation Scope
For the current course project milestones, the implementation scope is deliberately focused on a lightweight, modular **React.js academic prototype** comprising:
1. **Login & Authentication Demonstration Page:** A mock authentication screen demonstrating credential input, basic validation, and login state toggling.
2. **Main Hotel Catalog Dashboard:** A responsive hotel list view displaying hotel descriptions, amenity badges, room types, and availability statuses.
3. **Core Room Booking Action:** An interactive modal/form enabling guests to choose room categories, specify dates, enter contact information, and submit a booking.
4. **Browser-Side Data Persistence:** Utilizing browser `localStorage` for demonstration booking records and state management (no production backend or database server is utilized in this prototype scope).

---

## Software Configuration Management (SCM) Deliverables

This repository is governed by formal Software Configuration Management processes conforming to **IEEE Std 828-2012** and the AASTU SCM curriculum guidelines. All core SCM documentation and baseline records are maintained in the [`docs/`](docs/) directory:

| Document | CI ID | Description |
|:---|:---:|:---|
| [**Software Configuration Management Plan (SCMP)**](docs/SCMP.md) | `DOC-003` | Primary SCM governing standard defining CM organization, procedures, baseline schedules, change control, surveillance, and audits. |
| [**Configuration Identification Document**](docs/CONFIGURATION_IDENTIFICATION.md) | `DOC-004` | Complete CI identification specification detailing criteria, taxonomy, storage layout, change tracking, versioning rules, and the master inventory table. |
| [**Configuration Item Inventory (CSV)**](docs/CI_INVENTORY.csv) | `REL-002` | Machine-readable master inventory register tracking all 43 identified configuration items, locations, versions, statuses, and baseline associations. |
| [**CI Naming & Versioning Conventions**](docs/CI_NAMING_CONVENTIONS.md) | `DOC-005` | Formal standards for CI identifiers (`CATEGORY-NUMBER`), file/folder naming, SemVer 2.0.0, Git branch conventions, and Conventional Commits. |
| [**Initial Configuration Baseline Record**](docs/INITIAL_CONFIGURATION_BASELINE.md) | `REL-001` | Formal record establishing **Baseline BL-001** (Initial Configuration Identification Baseline), including Git commit reference and baseline freeze sign-off. |
| [**Software Requirements Specification (SRS)**](docs/REQUIREMENTS.md) | `REQ-001` | Functional and non-functional requirements for the prototype login, hotel catalog dashboard, room booking, and `localStorage` persistence. |
| [**UI Mockups & Navigation Flow**](docs/design/UI_NAVIGATION_FLOW.md) | `DES-001` | Screen transition flow and wireframe mockups for Login, Dashboard, and Room Booking modal. |
| [**Change Control (CR Form, CR-001..003, Log)**](docs/CHANGE_LOG.md) | `DOC-012` | Change Request process log tracking `CR-001`, `CR-002`, and `CR-003` alongside [`CHANGE_REQUEST_FORM.md`](docs/CHANGE_REQUEST_FORM.md). |
| [**Baseline 1 & Baseline 2 Records**](docs/baselines/BASELINE_BL2_RECORD.md) | `REL-004`/`REL-005` | One-page baseline records for `BL1` ([`BASELINE_BL1_RECORD.md`](docs/baselines/BASELINE_BL1_RECORD.md)) and `BL2` ([`BASELINE_BL2_RECORD.md`](docs/baselines/BASELINE_BL2_RECORD.md)). |
| [**Release Notes (v1.0 & v1.1)**](releases/RELEASE_NOTES_v1.1.md) | `REL-006`/`REL-007` | Release notes for [`v1.0`](releases/RELEASE_NOTES_v1.0.md) and [`v1.1`](releases/RELEASE_NOTES_v1.1.md). |
| [**Configuration Audit Report (PCA & FCA)**](docs/CONFIGURATION_AUDIT_REPORT.md) | `DOC-013` | Physical and Functional Configuration Audit verifying repository structure, naming, versions, build, and CR implementation. |
| [**Final Project Report**](docs/FINAL_PROJECT_REPORT.md) | `DOC-014` | Concise summary report covering Objectives 1–7, Deliverables 1–7, team roles, and lessons learned. |

---

## Repository Structure

```text
multi-hotel-booking-scm/
├── README.md                           # Project overview, team members, and repository guide
├── .gitignore                          # Git ignore rules
├── index.html                          # HTML entry shell & color-scheme meta
├── package.json                        # Node.js manifest and build scripts
├── package-lock.json                   # Deterministic dependency lockfile
├── vite.config.js                      # Vite React bundler configuration
├── public/images/                      # Bespoke hospitality & hotel cover photography
├── docs/                               # SCM Governance, Requirements, Design, & Audits
│   ├── SCMP.md                         # Software Configuration Management Plan
│   ├── CONFIGURATION_IDENTIFICATION.md # Configuration Identification Document
│   ├── CI_INVENTORY.csv                # Master Configuration Item Inventory Register
│   ├── CI_NAMING_CONVENTIONS.md        # Naming & Versioning Standards
│   ├── INITIAL_CONFIGURATION_BASELINE.md # Baseline BL-001 Record
│   ├── REQUIREMENTS.md                 # Software Requirements Specification
│   ├── USER_GUIDE.md                   # Multi-Role Prototype User Guide
│   ├── CHANGE_REQUEST_FORM.md          # Change Request Form Template
│   ├── CHANGE_LOG.md                   # Master Change Log
│   ├── CONFIGURATION_AUDIT_REPORT.md   # PCA & FCA Configuration Audit Report
│   ├── FINAL_PROJECT_REPORT.md         # Final Project Report (Objective 7)
│   ├── baselines/                      # Baseline 1 (BL1) & Baseline 2 (BL2) Records
│   ├── change-requests/                # CR-001, CR-002, CR-003
│   └── design/                         # UI Navigation Flow & Architecture Overview
├── src/                                # Multi-Role React Application Source
│   ├── main.jsx                        # Application bootstrap entry point
│   ├── App.jsx                         # Multi-role session router
│   ├── components/                     # BookingModal, AnalyticsCharts, ThemeToggle
│   ├── pages/                          # Login, Dashboard, HotelDetail, HotelAdminDashboard, SuperAdminDashboard
│   ├── data/                           # Static sample dataset (hotels.json)
│   ├── styles/                         # Light/Dark CSS tokens & responsive layout
│   └── utils/                          # localStorage store & seed data (storage.js)
├── tests/                              # Test cases (TC-01..TC-12) and verification report
│   ├── TEST_CASES.md                   # Functional test cases specification
│   └── TEST_REPORT.md                  # Build & verification report
└── releases/                           # Release notes & release directory
    ├── README.md                       # Releases directory guide
    ├── RELEASE_NOTES_v1.0.md           # Release v1.0 notes
    └── RELEASE_NOTES_v1.1.md           # Release v1.1 notes
```

---

## Git Workflow and Branching Strategy

The repository follows a structured Git workflow:
- **`main`:** Contains stable, verified, and baseline-tagged milestone releases. Direct commits are restricted.
- **`develop`:** Active day-to-day integration branch for merging completed features and documentation.
- **`feature/<name>`:** Short-lived feature branches for isolated development tasks (e.g., `feature/login-page`, `feature/hotel-dashboard`).
- **`docs/<name>`:** Branches dedicated to SCM documentation deliverables.

### Baseline Tags
- **`ci-baseline-v1.0`, `BL1`, `BL2`:** Baseline tags (`BL1` initial setup & docs; `BL2` working prototype + CR fixes).
- **`v1.0`, `v1.1`:** Release tags for initial prototype and CR-enhanced prototype.

---

## Academic Notice
This repository is developed for educational purposes as part of the **Software Configuration Management (SCM)** course at Addis Ababa Science and Technology University (AASTU), Academic Year 2026.

