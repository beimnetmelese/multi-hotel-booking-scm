# Software Requirements Specification (SRS)

**Project Title:** Design and Development of a Multi-Hotel Booking and Management Platform  
**Course:** Software Configuration Management (SCM) – AASTU, Department of Software Engineering  
**Group:** Group 7  
**Configuration Item ID:** `REQ-001`  
**Version:** 1.0.0  
**Date:** December 5, 2026  
**Owner:** Project Manager / Business Analyst  

---

## 1. Introduction

### 1.1 Purpose
This document specifies the functional and non-functional requirements for the **Multi-Hotel Booking and Management Platform** academic prototype. It establishes the requirements baseline reference used to trace design mockups (`DES-001`), frontend source code (`SRC-001`–`SRC-005`), data artifacts (`DAT-001`–`DAT-002`), and test cases (`TST-001`).

### 1.2 Scope
The prototype is a lightweight, browser-based React.js single-page application (SPA) designed to demonstrate Software Configuration Management (SCM) workflows rather than production-scale backend engineering. The scope covers:
- A demonstration login/authentication screen.
- A main hotel catalog dashboard displaying available hotels and rooms.
- One core functional action: selecting a room and submitting a booking.
- Simple client-side data handling using a static JSON file (`src/data/hotels.json`) and browser `localStorage`.

Out of scope: production authentication servers, relational database servers, payment gateways, and external hotel booking APIs.

---

## 2. Functional Requirements

| Req ID | Feature Area | Requirement Description | Priority | Target CI(s) |
|:---|:---|:---|:---:|:---|
| **FR-01** | Authentication Demo | The system shall provide a demonstration login page accepting a username/email and password with basic non-empty field validation. | High | `SRC-002` |
| **FR-02** | Session State | Upon successful demonstration login, the system shall store a demo session indicator in client state/`localStorage` and navigate the user to the Hotel Dashboard. | High | `SRC-002`, `DAT-002` |
| **FR-03** | Hotel List Display | The Hotel Dashboard shall load hotel records from `src/data/hotels.json` and render each hotel's name, city, rating, room types, nightly rate, and availability status. | High | `SRC-003`, `DAT-001` |
| **FR-04** | Hotel Search / Filter | The dashboard should allow the user to filter displayed hotels by city or search keyword (if implemented in prototype refinements). | Medium | `SRC-003` |
| **FR-05** | Room Booking Action | Selecting "Book Room" on an available hotel shall open a Room Booking Modal displaying the selected hotel and allowing the user to select a room type, check-in/check-out dates, and guest name. | High | `SRC-004` |
| **FR-06** | Booking Persistence | Submitting a valid booking form shall save the booking record in browser `localStorage` and display a confirmation message with the saved booking summary. | High | `SRC-004`, `DAT-002` |
| **FR-07** | Booking History View | The dashboard shall display bookings saved in `localStorage` so users can verify persistence across page reloads. | Medium | `SRC-003`, `DAT-002` |
| **FR-08** | Logout Action | The user shall be able to log out from the dashboard, clearing the active demo session and returning to the login page. | Medium | `SRC-002`, `SRC-003` |

---

## 3. Non-Functional Requirements

| Req ID | Quality Attribute | Requirement Description |
|:---|:---|:---|
| **NFR-01** | Usability | The interface shall present clear labels, responsive layout for desktop/laptop viewports, and immediate validation feedback on empty inputs. |
| **NFR-02** | Portability | The prototype shall run in any modern standards-compliant web browser (Chrome, Edge, Firefox) without requiring an external database server. |
| **NFR-03** | Maintainability & Traceability | Source modules shall follow the folder structure and naming conventions in `docs/CI_NAMING_CONVENTIONS.md` and map directly to CI identifiers in `docs/CI_INVENTORY.csv`. |
| **NFR-04** | Security Disclaimer | Demonstration login credentials and `localStorage` booking records must never contain real user passwords, payment card data, or sensitive PII. |

---

## 4. Revision History

| Version | Date | Author / Role | Summary of Changes |
|:---|:---|:---|:---|
| 1.0.0 | December 5, 2026 | Project Manager / Analyst | Initial requirements specification created for Deliverable 2 & 3 repository setup. |
