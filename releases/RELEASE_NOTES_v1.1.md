# Release Notes — Release v1.1

**Release Version:** `v1.1`  
**Release Name:** CR-Enhanced Prototype Release (Baseline 2)  
**Configuration Item ID:** `REL-007`  
**Project:** Multi-Hotel Booking and Management Platform (AASTU Group 7)  
**Release Date:** December 2026  

---

## 1. Overview
Release `v1.1` builds upon Release `v1.0` by incorporating all three approved Change Requests (`CR-001`, `CR-002`, and `CR-003`) controlled under Deliverable 4 and verified under Baseline 2 (`BL2`).

## 2. Changes & Enhancements Included
- **CR-001 — Hotel Search & City Filter (`SRC-003`, `SRC-005`):** Added real-time keyword search and city dropdown filtering to `src/pages/Dashboard.jsx`, plus expanded sample data in `src/data/hotels.json` (`DAT-001`).
- **CR-002 — Booking Date Validation & Live Pricing (`SRC-004`):** Updated `src/components/BookingModal.jsx` to enforce check-out > check-in date validation and calculate nights × nightly rate automatically before confirmation.
- **CR-003 — Booking Cancellation & `localStorage` Sync (`DAT-002`, `SRC-003`):** Added `deleteBooking()` in `src/utils/storage.js` and a **Cancel Booking** button on saved bookings in `Dashboard.jsx`.

## 3. Verification Status
- Functional test cases `TC-01` through `TC-08` recorded in `tests/TEST_CASES.md` and `tests/TEST_REPORT.md`.
- Physical and Functional Configuration Audits documented in `docs/CONFIGURATION_AUDIT_REPORT.md`.
