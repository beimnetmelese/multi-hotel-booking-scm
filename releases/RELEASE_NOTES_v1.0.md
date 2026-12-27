# Release Notes — Release v1.0

**Release Version:** `v1.0`  
**Release Name:** Initial Working Prototype Release  
**Configuration Item ID:** `REL-006`  
**Project:** Multi-Hotel Booking and Management Platform (AASTU Group 7)  
**Release Date:** December 2026  

---

## 1. Overview
Release `v1.0` delivers the initial working React.js academic prototype covering the core end-to-end demonstration workflow defined in `docs/REQUIREMENTS.md` (`REQ-001`).

## 2. Included Features
- **Demonstration Login Page (`SRC-002`):** Credential input, empty-field validation, quick demo-fill button, and `localStorage` demo session persistence.
- **Hotel Catalog Dashboard (`SRC-003`, `DAT-001`):** Displays sample hotels loaded from `src/data/hotels.json` with city, rating, amenities, room categories, and starting nightly rates.
- **Room Booking Modal (`SRC-004`):** Interactive modal allowing guests to choose a hotel room type, enter guest details, and submit a reservation.
- **Browser `localStorage` Persistence (`DAT-002`):** Saves demonstration bookings in browser `localStorage` and displays them on the dashboard across page reloads.

## 3. Known Limitations
- Demonstration authentication does not verify passwords against a backend server.
- No production database or payment gateway is included (academic React-only scope).
- Search/city filtering, date-range price calculation, and booking cancellation are scheduled for Release `v1.1` via `CR-001`–`CR-003`.
