# UI Mockups and Navigation Flow

**Project Title:** Design and Development of a Multi-Hotel Booking and Management Platform  
**Course:** Software Configuration Management (SCM) – AASTU, Department of Software Engineering  
**Group:** Group 7  
**Configuration Item ID:** `DES-001`  
**Version:** 1.0.0  
**Date:** December 5, 2026  
**Owner:** UI/UX Designer / Frontend Developer  

---

## 1. Navigation Flow

The prototype contains three primary user views connected in a linear demonstration flow:

```mermaid
flowchart LR
    A["Login Page<br/>(src/pages/Login.jsx)"] -->|"Valid Demo Credentials"| B["Hotel Catalog Dashboard<br/>(src/pages/Dashboard.jsx)"]
    B -->|"Click 'Book Room'"| C["Room Booking Modal<br/>(src/components/BookingModal.jsx)"]
    C -->|"Submit Booking -> Save to localStorage"| B
    C -->|"Cancel / Close"| B
    B -->|"Click 'Logout'"| A
```

---

## 2. Screen Mockups (Wireframes)

### 2.1 Screen 1: Login / Authentication Demonstration Page (`SRC-002`)

```text
+-----------------------------------------------------------------------+
|  MULTI-HOTEL BOOKING PLATFORM                        [Demo Mode]      |
+-----------------------------------------------------------------------+
|                                                                       |
|               +---------------------------------------+               |
|               |           Welcome Back                |               |
|               |  Sign in to browse hotels & book      |               |
|               |                                       |               |
|               |  Email / Username:                    |               |
|               |  [ guest@aastu-hotel.edu           ]  |               |
|               |                                       |               |
|               |  Password:                            |               |
|               |  [ ********                        ]  |               |
|               |                                       |               |
|               |  [           Sign In               ]  |               |
|               |                                       |               |
|               |  * Academic demo login (no backend)   |               |
|               +---------------------------------------+               |
|                                                                       |
+-----------------------------------------------------------------------+
```

### 2.2 Screen 2: Hotel Catalog Dashboard (`SRC-003`)

```text
+-----------------------------------------------------------------------+
|  MULTI-HOTEL BOOKING PLATFORM          Signed in: guest   [ Logout ]  |
+-----------------------------------------------------------------------+
|  Search Hotels: [ Filter by name or city...        ]   Bookings (1)   |
+-----------------------------------------------------------------------+
|  +-----------------------------+   +-----------------------------+    |
|  | Skylight Grand Hotel        |   | Kuriftu Resort & Spa        |    |
|  | Addis Ababa | ★ 4.8         |   | Bishoftu    | ★ 4.7         |    |
|  | Rooms: Standard, Deluxe     |   | Rooms: Lake View, Suite     |    |
|  | From $120 / night           |   | From $150 / night           |    |
|  | Status: Available           |   | Status: Available           |    |
|  |               [ Book Room ] |   |               [ Book Room ] |    |
|  +-----------------------------+   +-----------------------------+    |
|                                                                       |
|  My Saved Bookings (localStorage):                                    |
|  - Skylight Grand Hotel | Deluxe | 2026-12-10 to 2026-12-12 | Saved   |
+-----------------------------------------------------------------------+
```

### 2.3 Screen 3: Room Booking Modal (`SRC-004`)

```text
+-------------------------------------------------------+
|  Book a Room — Skylight Grand Hotel             [ X ] |
+-------------------------------------------------------+
|  Guest Name:    [ Abebe Kebede                     ]  |
|  Room Type:     [ Deluxe ($180/night)          v   ]  |
|  Check-in:      [ 2026-12-10 ]                        |
|  Check-out:     [ 2026-12-12 ]                        |
|                                                       |
|  Estimated Total: $360 (2 nights)                     |
|                                                       |
|                    [ Cancel ]   [ Confirm Booking ]   |
+-------------------------------------------------------+
```

---

## 3. Revision History

| Version | Date | Author / Role | Summary of Changes |
|:---|:---|:---|:---|
| 1.0.0 | December 5, 2026 | UI/UX Designer / Developer | Initial UI navigation flow and wireframe mockups created for Deliverable 2 & 3. |
