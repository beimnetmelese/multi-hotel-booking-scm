# UI Navigation Flow and Screen Architecture

**Project Title:** Design and Development of a Multi-Hotel Booking and Management Platform  
**Course:** Software Configuration Management (SCM) – AASTU, Department of Software Engineering  
**Group:** Group 7  
**Configuration Item ID:** `DES-001`  
**Version:** 1.1.0  
**Date:** January 2, 2027  
**Owner:** UI/UX Designer / Frontend Developer  

---

## 1. Multi-Role Navigation Flow

```mermaid
flowchart TD
    L["Login Page (src/pages/Login.jsx)<br/>1-Click Role Buttons + Email/Password Form"]
    L -->|"Guest Role"| G["Guest Portal (src/pages/Dashboard.jsx)<br/>Explore Grid + CR-001 Filter + My Bookings"]
    G -->|"Click any Hotel Card"| HD["Hotel Detail Page (src/pages/HotelDetail.jsx)<br/>Room Tiers + Direct Booking Form (CR-002)"]
    HD -->|"Confirm Booking -> Save to localStorage"| G
    L -->|"Hotel Admin Role"| HA["Hotel Admin Portal (src/pages/HotelAdminDashboard.jsx)<br/>Revenue Charts | Hotel Bookings | Edit Hotel Info"]
    L -->|"Super Admin Role"| SA["Super Admin Center (src/pages/SuperAdminDashboard.jsx)<br/>Platform Analytics | Who Booked Where | Register Hotel"]
```

---

## 2. Core Screens Overview

### 2.1 Login & Fastest Access (`SRC-002`)
- Split-screen layout pairing luxury lobby photography (`public/images/hero-lobby.jpg`) with a high-contrast Sign-In card.
- Top section features three **1-Click Role Login** buttons (**Guest Explorer**, **Hotel Admin**, **Super Admin**) above the standard email/password form.

### 2.2 Guest Explore & Hotel Detail (`SRC-003`, `SRC-006`)
- **Explore Hotels:** Sticky navigation bar with **Explore Hotels** / **My Bookings** tabs, Light/Dark `ThemeToggle`, hero banner, CR-001 search/city/sort toolbar, and clickable `16:9` hotel cards.
- **Hotel Detail Page:** Opens when clicking any hotel card; presents full description, check-in highlights, amenities, selectable room tier cards, and a sticky **Reserve a Room** calculator (`nights × pricePerNight`).

### 2.3 Hotel Admin & Super Admin Portals (`SRC-007`, `SRC-008`, `SRC-009`)
- **Hotel Admin:** Assigned strictly to their managed property (`Skylight Grand Hotel`); features 4 KPI stat pads, 6-month revenue bar chart, room-tier donut chart, bookings management table, and live hotel/room pricing editor.
- **Super Admin:** Platform-wide KPI stat pads (Revenue, Hotels, Users, Avg Rating), Revenue-by-Hotel bar chart, City distribution donut chart, "Who Booked Where" table filterable by hotel, and **+ Register Hotel** form.

---

## 3. Revision History

| Version | Date | Author / Role | Summary of Changes |
|:---|:---|:---|:---|
| 1.0.0 | December 5, 2026 | UI/UX Designer / Developer | Initial UI navigation flow and wireframes. |
| 1.1.0 | January 2, 2027 | Configuration Manager / Developer | Updated for Hotel Detail page, 1-click multi-role login, Hotel Admin, and Super Admin portals. |
