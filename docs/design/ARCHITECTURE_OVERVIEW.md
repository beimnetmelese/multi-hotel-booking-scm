# Frontend System Architecture and State Specification

**Project Title:** Design and Development of a Multi-Hotel Booking and Management Platform  
**Course:** Software Configuration Management (SCM) – AASTU, Department of Software Engineering  
**Configuration Item ID:** `DES-002`  
**Version:** 1.0.0  
**Owner:** Basliel Mesfin Amare (Architect / Developer)  

---

## 1. Component Hierarchy

```mermaid
flowchart TD
    Main["src/main.jsx<br/>(ReactDOM Root)"] --> App["src/App.jsx<br/>(Session State Controller)"]
    App -->|"Not Signed In"| Login["src/pages/Login.jsx<br/>(Demo Authentication)"]
    App -->|"Signed In"| Dashboard["src/pages/Dashboard.jsx<br/>(Hotel Catalog + Saved Bookings)"]
    Dashboard --> Modal["src/components/BookingModal.jsx<br/>(Room Selection + CR-002 Pricing)"]
    Dashboard --> Data["src/data/hotels.json<br/>(Static Hotel Catalog)"]
    Login --> Storage["src/utils/storage.js<br/>(localStorage Wrapper)"]
    Dashboard --> Storage
```

---

## 2. State Management & Data Contracts

### 2.1 Root Session State (`src/App.jsx`)
- `currentUser` (`string | null`): Initialized via `getDemoSession()`. Updated on login and cleared via `clearDemoSession()` on logout.

### 2.2 Dashboard State (`src/pages/Dashboard.jsx`)
- `searchQuery` (`string`): Filters hotels by name or city (`CR-001`).
- `selectedCity` (`string`): Filters hotels by city dropdown (`CR-001`).
- `selectedHotel` (`object | null`): Controls opening `BookingModal`.
- `bookings` (`Array<BookingRecord>`): Loaded from and synchronized with browser `localStorage` (`CR-003`).

### 2.3 Booking Record Structure (`src/utils/storage.js`)
```json
{
  "id": "BKG-1735200000000",
  "hotelId": "HTL-001",
  "hotelName": "Skylight Grand Hotel",
  "city": "Addis Ababa",
  "roomType": "Deluxe",
  "pricePerNight": 180,
  "checkIn": "2026-12-28",
  "checkOut": "2026-12-30",
  "nights": 2,
  "totalPrice": 360,
  "guestName": "Abebe Kebede",
  "createdAt": "2026-12-26T18:30:00.000Z"
}
```
