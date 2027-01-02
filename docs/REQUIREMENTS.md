# Software Requirements Specification (SRS)

**Project Title:** Design and Development of a Multi-Hotel Booking and Management Platform  
**Course:** Software Configuration Management (SCM) – AASTU, Department of Software Engineering  
**Group:** Group 7  
**Configuration Item ID:** `REQ-001`  
**Version:** 1.1.0  
**Date:** January 2, 2027  
**Owner:** Project Manager / Business Analyst  

---

## 1. Introduction

### 1.1 Purpose
This document specifies the functional and non-functional requirements for the **StayEthiopia Multi-Hotel Booking and Management Platform** academic prototype. It serves as the requirements baseline reference tracing UI/architecture designs (`DES-001`, `DES-002`), frontend source modules (`SRC-001`–`SRC-010`), client-side data artifacts (`DAT-001`, `DAT-002`), and test cases (`TST-001`).

### 1.2 Scope
The prototype is a multi-role **React.js + Vite** web application backed by static JSON (`src/data/hotels.json`) and browser `localStorage` persistence (`src/utils/storage.js`). It demonstrates three complete user portals without requiring a production backend server or relational database:
- **Guest Explorer Portal:** Browse hotels, filter/sort listings, open dedicated Hotel Detail pages, reserve rooms, and manage saved bookings.
- **Hotel Admin Portal:** View property-specific revenue/occupancy charts, manage hotel bookings, and edit hotel profile & room pricing.
- **Super Admin Control Center:** Monitor platform-wide revenue/user analytics, inspect "who booked where" with hotel filtering, and register new hotel properties.

---

## 2. Functional Requirements

| Req ID | Feature Area | Requirement Description | Priority | Target CI(s) |
|:---|:---|:---|:---:|:---|
| **FR-01** | Authentication & Fastest Login | The login page shall provide 1-click instant role login buttons (Guest Explorer, Hotel Admin, Super Admin) as well as a standard email/password form with validation and Show/Hide password toggle. | High | `SRC-002` |
| **FR-02** | Multi-Role Session State | Upon login, the system shall persist the active user session (`email`, `name`, `role`, `hotelId`) in browser `localStorage` and route to the corresponding role portal. | High | `SRC-001`, `SRC-002`, `DAT-002` |
| **FR-03** | Hotel Catalog Display | The Guest Dashboard shall load hotels from `localStorage` (seeded from `src/data/hotels.json`) with property imagery, rating, amenities, and starting nightly rate. | High | `SRC-003`, `DAT-001`, `SRC-010` |
| **FR-04** | Search, Filter & Sort (`CR-001`) | Guests shall be able to filter hotels by search keyword (name, city, amenity), city pills/dropdown, and sort by Featured, Price, or Rating. | High | `SRC-003` |
| **FR-05** | Hotel Detail & Room Booking | Clicking anywhere on a hotel card shall open the dedicated Hotel Detail page displaying full description, amenities, interactive room tier cards, and a direct reservation form. | High | `SRC-006` |
| **FR-06** | Validation & Live Pricing (`CR-002`) | Booking submission shall require a guest name and check-out date strictly after check-in date, computing live `nights × pricePerNight` total before saving to `localStorage`. | High | `SRC-004`, `SRC-006`, `DAT-002` |
| **FR-07** | Booking History & Cancel (`CR-003`) | Guests shall view saved bookings in **My Bookings** across page reloads and cancel bookings via `deleteBooking()`. | High | `SRC-003`, `DAT-002` |
| **FR-08** | Logout Action | Every portal shall provide a **Logout** button clearing the session from `localStorage` and returning to the Login page. | Medium | `SRC-001`, `SRC-002` |
| **FR-09** | Hotel Admin Portal | Hotel Admins shall view their assigned hotel's revenue/occupancy KPIs and charts, manage bookings (Check In / Cancel / Restore), and edit hotel details & room pricing live. | High | `SRC-007`, `SRC-009`, `DAT-002` |
| **FR-10** | Super Admin Control Center | Super Admins shall view platform-wide revenue/hotel/user analytics charts, inspect all registered hotels and "who booked where" filtered by hotel, and register new hotels. | High | `SRC-008`, `SRC-009`, `DAT-002` |

---

## 3. Non-Functional Requirements

| Req ID | Quality Attribute | Requirement Description |
|:---|:---|:---|
| **NFR-01** | Usability & Accessibility | Semantic HTML, accessible `<dialog>` and `<table>` patterns, post-interaction validation (`:user-invalid`), and keyboard focus support. |
| **NFR-02** | Adaptive Theming | Full light and dark mode support respecting `prefers-color-scheme` with a persistent Light/Dark theme toggle (`ThemeToggle.jsx`). |
| **NFR-03** | Portability & Offline Assets | Local bundled imagery (`public/images/`) and browser `localStorage` allow complete offline/local demonstration without external API dependencies. |
| **NFR-04** | Maintainability & Traceability | Source modules adhere to `docs/CI_NAMING_CONVENTIONS.md` and map directly to CI IDs in `docs/CI_INVENTORY.csv`. |

---

## 4. Revision History

| Version | Date | Author / Role | Summary of Changes |
|:---|:---|:---|:---|
| 1.0.0 | December 5, 2026 | Project Manager / Analyst | Initial requirements specification for Deliverable 2 & 3. |
| 1.1.0 | January 2, 2027 | Configuration Manager / Analyst | Added Hotel Detail page (`FR-05`), 1-click multi-role login (`FR-01`), Hotel Admin (`FR-09`), Super Admin (`FR-10`), and light/dark theming (`NFR-02`). |
