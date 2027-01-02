import defaultHotels from '../data/hotels.json';

/**
 * Client-side browser localStorage store for hotels, bookings, and multi-role demo sessions (CI: DAT-002).
 * Note: Browser-side persistence only — not a production database server.
 */

const HOTELS_KEY = 'mhbm_hotels';
const BOOKINGS_KEY = 'mhbm_demo_bookings';
const SESSION_KEY = 'mhbm_demo_user';
const SEEDED_KEY = 'mhbm_seeded_v2';

const INITIAL_BOOKINGS = [
  {
    id: 'BKG-1001',
    hotelId: 'HTL-001',
    hotelName: 'Skylight Grand Hotel',
    city: 'Addis Ababa',
    roomType: 'Deluxe',
    pricePerNight: 180,
    checkIn: '2027-01-05',
    checkOut: '2027-01-08',
    nights: 3,
    totalPrice: 540,
    guestName: 'Dawit Tadesse',
    guestEmail: 'dawit.t@example.com',
    status: 'Confirmed',
    notes: 'Airport shuttle requested',
    createdAt: '2026-12-28T10:15:00.000Z',
  },
  {
    id: 'BKG-1002',
    hotelId: 'HTL-001',
    hotelName: 'Skylight Grand Hotel',
    city: 'Addis Ababa',
    roomType: 'Executive Suite',
    pricePerNight: 275,
    checkIn: '2027-01-11',
    checkOut: '2027-01-13',
    nights: 2,
    totalPrice: 550,
    guestName: 'Sara Mekonnen',
    guestEmail: 'sara.m@example.com',
    status: 'Checked In',
    notes: 'High floor preference',
    createdAt: '2026-12-29T14:20:00.000Z',
  },
  {
    id: 'BKG-1003',
    hotelId: 'HTL-002',
    hotelName: 'Kuriftu Resort & Spa',
    city: 'Bishoftu',
    roomType: 'Presidential Suite',
    pricePerNight: 260,
    checkIn: '2027-01-14',
    checkOut: '2027-01-17',
    nights: 3,
    totalPrice: 780,
    guestName: 'Yonas Alemu',
    guestEmail: 'yonas.a@example.com',
    status: 'Confirmed',
    notes: 'Spa reservation at 4 PM',
    createdAt: '2026-12-30T09:05:00.000Z',
  },
  {
    id: 'BKG-1004',
    hotelId: 'HTL-003',
    hotelName: 'Haile Resort Hawassa',
    city: 'Hawassa',
    roomType: 'Executive',
    pricePerNight: 170,
    checkIn: '2027-01-18',
    checkOut: '2027-01-20',
    nights: 2,
    totalPrice: 340,
    guestName: 'Hanna Girma',
    guestEmail: 'hanna.g@example.com',
    status: 'Confirmed',
    notes: 'Lake-facing balcony',
    createdAt: '2026-12-31T16:40:00.000Z',
  },
  {
    id: 'BKG-1005',
    hotelId: 'HTL-004',
    hotelName: 'Blue Nile Lodge',
    city: 'Bahir Dar',
    roomType: 'Suite',
    pricePerNight: 160,
    checkIn: '2027-01-21',
    checkOut: '2027-01-23',
    nights: 2,
    totalPrice: 320,
    guestName: 'Abel Bekele',
    guestEmail: 'abel.b@example.com',
    status: 'Checked In',
    notes: 'Early breakfast',
    createdAt: '2027-01-01T11:30:00.000Z',
  },
  {
    id: 'BKG-1006',
    hotelId: 'HTL-001',
    hotelName: 'Skylight Grand Hotel',
    city: 'Addis Ababa',
    roomType: 'Standard',
    pricePerNight: 120,
    checkIn: '2027-01-24',
    checkOut: '2027-01-26',
    nights: 2,
    totalPrice: 240,
    guestName: 'Guest Explorer',
    guestEmail: 'guest@stayethiopia.edu',
    status: 'Confirmed',
    notes: 'Late check-in',
    createdAt: '2027-01-02T08:45:00.000Z',
  },
];

function ensureSeeded() {
  try {
    if (!localStorage.getItem(HOTELS_KEY)) {
      localStorage.setItem(HOTELS_KEY, JSON.stringify(defaultHotels));
    }
    if (!localStorage.getItem(SEEDED_KEY)) {
      if (!localStorage.getItem(BOOKINGS_KEY)) {
        localStorage.setItem(BOOKINGS_KEY, JSON.stringify(INITIAL_BOOKINGS));
      }
      localStorage.setItem(SEEDED_KEY, 'true');
    }
  } catch {
    // Ignore storage errors if blocked
  }
}

export function getHotels() {
  ensureSeeded();
  try {
    const raw = localStorage.getItem(HOTELS_KEY);
    return raw ? JSON.parse(raw) : defaultHotels;
  } catch {
    return defaultHotels;
  }
}

export function updateHotel(hotelId, updatedFields) {
  const hotels = getHotels();
  const next = hotels.map((h) => (h.id === hotelId ? { ...h, ...updatedFields } : h));
  localStorage.setItem(HOTELS_KEY, JSON.stringify(next));
  return next;
}

export function addHotel(newHotel) {
  const hotels = getHotels();
  const idNum = hotels.length + 1;
  const hotelRecord = {
    ...newHotel,
    id: `HTL-${String(idNum).padStart(3, '0')}-${Date.now().toString().slice(-3)}`,
    available: true,
    reviewCount: newHotel.reviewCount || 1,
    rating: Number(newHotel.rating || 4.8),
  };
  const next = [hotelRecord, ...hotels];
  localStorage.setItem(HOTELS_KEY, JSON.stringify(next));
  return { hotels: next, created: hotelRecord };
}

export function getBookings() {
  ensureSeeded();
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
    {
      ...booking,
      status: booking.status || 'Confirmed',
      id: `BKG-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
    },
    ...existing,
  ];
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(next));
  return next;
}

export function updateBookingStatus(bookingId, status) {
  const existing = getBookings();
  const next = existing.map((item) =>
    item.id === bookingId ? { ...item, status } : item
  );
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
  ensureSeeded();
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    if (raw.startsWith('{')) {
      return JSON.parse(raw);
    }
    return { email: raw, name: raw.split('@')[0], role: 'guest' };
  } catch {
    return null;
  }
}

export function setDemoSession(sessionOrEmail) {
  const session =
    typeof sessionOrEmail === 'string'
      ? { email: sessionOrEmail, name: sessionOrEmail.split('@')[0], role: 'guest' }
      : sessionOrEmail;
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export function clearDemoSession() {
  localStorage.removeItem(SESSION_KEY);
}

export function getPlatformUserCount() {
  const bookings = getBookings();
  const baseAccounts = 4; // Guest, Hotel Admin, Super Admin + Registered Member
  const guestNames = new Set(
    bookings.map((b) => (b.guestEmail || b.guestName || '').toLowerCase()).filter(Boolean)
  );
  return baseAccounts + guestNames.size;
}
