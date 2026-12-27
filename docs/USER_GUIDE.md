# Prototype User and Demonstration Guide

**Project Title:** Design and Development of a Multi-Hotel Booking and Management Platform  
**Course:** Software Configuration Management (SCM) – AASTU, Department of Software Engineering  
**Configuration Item ID:** `DOC-002`  
**Version:** 1.0.0  
**Owner:** Beamlak Dereje Mandefro (Technical Writer)  

---

## 1. Prerequisites
- Node.js (v18 or newer) and npm installed.
- Modern web browser (Chrome, Edge, or Firefox).

## 2. Running the Prototype Locally
```bash
npm install
npm run dev
```
Open the local Vite URL printed in the terminal (typically `http://localhost:5173`).

## 3. Step-by-Step Walkthrough

1. **Demonstration Login (`SRC-002`):**
   - Click **Fill Demo Credentials** (or enter any non-empty email and password) and click **Sign In**.
   - Submitting empty fields triggers validation feedback.
2. **Browse & Filter Hotels (`SRC-003`, `CR-001`):**
   - Use the search box to filter by hotel name or city, or pick a city from the dropdown.
3. **Book a Room (`SRC-004`, `CR-002`):**
   - Click **Book Room** on any hotel card.
   - Enter your guest name, select a room type, and choose check-in and check-out dates.
   - The modal calculates total nights and cost automatically; invalid date ranges are rejected.
   - Click **Confirm Booking**.
4. **Verify Persistence & Cancel Booking (`DAT-002`, `CR-003`):**
   - The booking appears under **My Saved Bookings** and persists across browser refreshes (stored in `localStorage` under `mhbm_demo_bookings`).
   - Click **Cancel Booking** to remove a reservation, or **Logout** to end the demo session.
