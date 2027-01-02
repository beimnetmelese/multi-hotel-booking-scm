/**
 * Browser localStorage helper module for demonstration bookings and session state (CI: DAT-002).
 * Note: Client-side browser storage only — not a production database server.
 */

const BOOKINGS_KEY = 'mhbm_demo_bookings';
const SESSION_KEY = 'mhbm_demo_user';

export function getBookings() {
  try {
    const raw = localStorage.getItem(BOOKINGS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveBooking(booking) {
  const existing = getBookings();
  const next = [
    ...existing,
    {
      ...booking,
      id: `BKG-${Date.now()}`,
      createdAt: new Date().toISOString(),
    },
  ];
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(next));
  return next;
}

// CR-003: Remove a saved booking from browser localStorage
export function deleteBooking(bookingId) {
  const existing = getBookings();
  const next = existing.filter((item) => item.id !== bookingId);
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(next));
  return next;
}

export function getDemoSession() {
  return localStorage.getItem(SESSION_KEY);
}

export function setDemoSession(username) {
  localStorage.setItem(SESSION_KEY, username);
}

export function clearDemoSession() {
  localStorage.removeItem(SESSION_KEY);
}
