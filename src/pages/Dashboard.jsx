import { useMemo, useState } from 'react';
import hotelsData from '../data/hotels.json';
import BookingModal from '../components/BookingModal.jsx';
import { deleteBooking, getBookings, saveBooking } from '../utils/storage.js';

/**
 * Hotel Catalog Dashboard Page (CI: SRC-003).
 * Displays sample hotels, CR-001 search/city filter, BookingModal trigger,
 * and CR-003 saved bookings list persisted in browser localStorage.
 */
export default function Dashboard({ user, onLogout }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All');
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [bookings, setBookings] = useState(() => getBookings());
  const [confirmation, setConfirmation] = useState('');

  const cities = useMemo(() => {
    const uniqueCities = Array.from(new Set(hotelsData.map((hotel) => hotel.city)));
    return ['All', ...uniqueCities];
  }, []);

  const filteredHotels = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return hotelsData.filter((hotel) => {
      const matchesCity = selectedCity === 'All' || hotel.city === selectedCity;
      const matchesQuery =
        !query ||
        hotel.name.toLowerCase().includes(query) ||
        hotel.city.toLowerCase().includes(query);
      return matchesCity && matchesQuery;
    });
  }, [searchQuery, selectedCity]);

  const handleBookingConfirm = (bookingPayload) => {
    const updatedBookings = saveBooking(bookingPayload);
    setBookings(updatedBookings);
    setSelectedHotel(null);
    setConfirmation(
      `Booking confirmed for ${bookingPayload.hotelName} (${bookingPayload.roomType}) — $${bookingPayload.totalPrice}.`
    );
  };

  const handleCancelBooking = (bookingId) => {
    const updatedBookings = deleteBooking(bookingId);
    setBookings(updatedBookings);
    setConfirmation('Booking removed from localStorage.');
  };

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <h1>Hotel Catalog Dashboard</h1>
          <p className="hotel-city">Multi-Hotel Booking &amp; Management Platform (Group 7)</p>
        </div>
        <div className="header-meta">
          <span>
            Signed in as <strong>{user}</strong>
          </span>
          <button type="button" className="btn btn-secondary" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      {confirmation && (
        <div className="alert alert-success" role="status">
          {confirmation}
        </div>
      )}

      {/* CR-001: Search & City Filter Bar */}
      <section className="filter-bar" aria-label="Filter hotels">
        <input
          type="text"
          placeholder="Search hotels by name or city..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <select
          aria-label="Filter by city"
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
        >
          {cities.map((city) => (
            <option key={city} value={city}>
              {city === 'All' ? 'All Cities' : city}
            </option>
          ))}
        </select>
      </section>

      {/* Hotel Catalog Grid */}
      {filteredHotels.length === 0 ? (
        <div className="alert alert-error">
          No hotels matched your filter criteria. Try clearing the search box or choosing All Cities.
        </div>
      ) : (
        <section className="hotel-grid" aria-label="Available hotels">
          {filteredHotels.map((hotel) => {
            const minPrice = Math.min(...hotel.rooms.map((room) => room.pricePerNight));
            return (
              <article key={hotel.id} className="hotel-card">
                <div>
                  <div className="hotel-card-top">
                    <h2>{hotel.name}</h2>
                    <span className="rating-badge">★ {hotel.rating.toFixed(1)}</span>
                  </div>
                  <p className="hotel-city">{hotel.city}</p>
                </div>

                <div className="amenity-list">
                  {hotel.amenities.map((amenity) => (
                    <span key={amenity} className="amenity-tag">
                      {amenity}
                    </span>
                  ))}
                </div>

                <div>
                  <p className="hotel-price">From ${minPrice} / night</p>
                  <p className="booking-item-meta">
                    Rooms: {hotel.rooms.map((room) => room.type).join(', ')}
                  </p>
                </div>

                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setSelectedHotel(hotel)}
                >
                  Book Room
                </button>
              </article>
            );
          })}
        </section>
      )}

      {/* CR-003: Saved Bookings Persisted in localStorage */}
      <section className="bookings-section" aria-label="Saved bookings">
        <h2>My Saved Bookings ({bookings.length})</h2>
        {bookings.length === 0 ? (
          <p className="booking-item-meta">
            No bookings saved yet. Select any hotel above and click &ldquo;Book Room&rdquo;.
          </p>
        ) : (
          <div className="booking-list">
            {bookings.map((booking) => (
              <div key={booking.id} className="booking-item">
                <div>
                  <div className="booking-item-details">
                    <strong>{booking.hotelName}</strong> — {booking.roomType} ({booking.nights}{' '}
                    {booking.nights === 1 ? 'night' : 'nights'}, ${booking.totalPrice})
                  </div>
                  <div className="booking-item-meta">
                    Guest: {booking.guestName} • {booking.checkIn} to {booking.checkOut} • ID:{' '}
                    {booking.id}
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => handleCancelBooking(booking.id)}
                >
                  Cancel Booking
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {selectedHotel && (
        <BookingModal
          hotel={selectedHotel}
          onClose={() => setSelectedHotel(null)}
          onConfirm={handleBookingConfirm}
        />
      )}
    </main>
  );
}
