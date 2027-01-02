# Frontend System Architecture and State Specification

**Project Title:** Design and Development of a Multi-Hotel Booking and Management Platform  
**Course:** Software Configuration Management (SCM) – AASTU, Department of Software Engineering  
**Configuration Item ID:** `DES-002`  
**Version:** 1.1.0  
**Date:** January 2, 2027  
**Owner:** Basliel Mesfin Amare (Developer / Architect)  

---

## 1. Component Hierarchy

```mermaid
flowchart TD
    Main["src/main.jsx<br/>(ReactDOM Root)"] --> App["src/App.jsx<br/>(Role Session Router)"]
    App -->|"No Session"| Login["src/pages/Login.jsx<br/>(Fastest 1-Click & Email Auth)"]
    App -->|"role: guest"| Dashboard["src/pages/Dashboard.jsx<br/>(Explore Grid & My Bookings)"]
    Dashboard -->|"Click Hotel Card"| Detail["src/pages/HotelDetail.jsx<br/>(Property Details & Direct Booking)"]
    App -->|"role: hotel-admin"| HotelAdmin["src/pages/HotelAdminDashboard.jsx<br/>(Hotel Revenue, Bookings & Editor)"]
    App -->|"role: super-admin"| SuperAdmin["src/pages/SuperAdminDashboard.jsx<br/>(Platform Analytics, Directory & Register)"]
    HotelAdmin --> Charts["src/components/AnalyticsCharts.jsx<br/>(StatPad, RevenueBarChart, DonutChart)"]
    SuperAdmin --> Charts
    Dashboard --> Theme["src/components/ThemeToggle.jsx"]
    HotelAdmin --> Theme
    SuperAdmin --> Theme
    Login --> Theme
    Storage["src/utils/storage.js<br/>(localStorage Store + Initial Seed)"] --> Hotels["src/data/hotels.json"]
```

---

## 2. Client-Side Storage Model (`src/utils/storage.js`)

| Storage Key | Purpose | Primary Operations |
|:---|:---|:---|
| `mhbm_hotels` | Live hotel catalog (seeded from `hotels.json`, updated by Hotel Admin edits & Super Admin registrations) | `getHotels()`, `updateHotel()`, `addHotel()` |
| `mhbm_demo_bookings` | Reservation records across all hotels (seeded with 6 initial demo stays on first load) | `getBookings()`, `saveBooking()`, `updateBookingStatus()`, `deleteBooking()` |
| `mhbm_demo_user` | Active user session object (`{ email, name, role, hotelId }`) | `getDemoSession()`, `setDemoSession()`, `clearDemoSession()` |
| `color-scheme` | Optional Light/Dark theme override synced with `<meta name="color-scheme">` | Read in `index.html` & `ThemeToggle.jsx` |

---

## 3. Revision History

| Version | Date | Author / Role | Summary of Changes |
|:---|:---|:---|:---|
| 1.0.0 | December 26, 2026 | Basliel Mesfin Amare | Initial component hierarchy and `localStorage` data contract. |
| 1.1.0 | January 2, 2027 | Configuration Manager / Developer | Added `HotelDetail`, `HotelAdminDashboard`, `SuperAdminDashboard`, `AnalyticsCharts`, `ThemeToggle`, and live hotel persistence. |
