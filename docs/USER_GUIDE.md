# Prototype User and Demonstration Guide

**Project Title:** Design and Development of a Multi-Hotel Booking and Management Platform  
**Course:** Software Configuration Management (SCM) – AASTU, Department of Software Engineering  
**Configuration Item ID:** `DOC-002`  
**Version:** 1.1.0  
**Owner:** Beamlak Dereje Mandefro (Technical Writer)  

---

## 1. Prerequisites
- Node.js (v18 or newer) and npm installed.
- Modern web browser (Chrome, Edge, or Firefox).

## 2. Running Locally
```bash
npm install
npm run dev
```
Open the local Vite URL printed in the terminal (e.g., `http://localhost:5173` or `5174`).

## 3. Multi-Role Walkthrough

### A. Fastest 1-Click Login (`src/pages/Login.jsx`)
- Use the **Fastest Login (1-Click)** cards to enter any role immediately:
  - **Guest Explorer** (`guest@stayethiopia.edu`)
  - **Hotel Admin** (`admin.skylight@stayethiopia.edu`)
  - **Super Admin** (`superadmin@stayethiopia.edu`)
- Or sign in using the email/password form (any email containing `superadmin` routes to Super Admin; `admin` routes to Hotel Admin).
- Use the **Dark / Light** toggle in the top corner to switch themes anytime.

### B. Guest Portal & Hotel Detail Booking (`Dashboard.jsx`, `HotelDetail.jsx`)
1. Search by hotel name, city, or amenity (`CR-001`), filter by city pill/dropdown, or sort by price/rating.
2. Click anywhere on a hotel card (or **View Details**) to open its **Hotel Detail** page.
3. Choose a room tier, enter guest name, pick valid check-in/check-out dates (`CR-002`), inspect the live total breakdown, and click **Confirm & Book Room**.
4. Switch to **My Bookings** to verify `localStorage` persistence across browser refreshes and test **Cancel Booking** (`CR-003`).

### C. Hotel Admin Portal (`HotelAdminDashboard.jsx`)
1. Inspect live KPI stat pads and revenue/room-tier charts for your assigned property (`Skylight Grand Hotel`).
2. Open **Hotel Bookings** to search reservations and update status (**Check In**, **Cancel**, **Restore**).
3. Open **Edit Hotel Info** to modify hotel description, amenities, or room prices/counts — changes persist in `localStorage` and appear immediately in the Guest and Super Admin portals.

### D. Super Admin Control Center (`SuperAdminDashboard.jsx`)
1. View platform-wide KPI stat pads (Total Revenue, Registered Hotels, Platform Users, Average Rating), Revenue-by-Hotel bar chart, and Destination City donut chart.
2. Open **Hotels & Bookings** to view all registered hotels and filter the **"Who Booked Where"** table by hotel or guest search.
3. Open **+ Register Hotel** to add a new property with rooms and pricing, then verify it immediately appears in analytics and guest search.
