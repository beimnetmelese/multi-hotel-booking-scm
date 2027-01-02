import { useMemo, useState } from 'react';
import ThemeToggle from '../components/ThemeToggle.jsx';
import HotelDetail from './HotelDetail.jsx';
import { deleteBooking, getBookings, getHotels, saveBooking } from '../utils/storage.js';

/**
 * Customer Hotel Catalog Dashboard Page (CI: SRC-003).
 * Supports browsing hotels, CR-001 search/city filtering, navigating to HotelDetail
 * to reserve rooms, and CR-003 saved bookings management.
 */
export default function Dashboard({ user, onLogout }) {
  const [hotels] = useState(() => getHotels());
  const [activeTab, setActiveTab] = useState('explore');
  const [detailHotel, setDetailHotel] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [bookings, setBookings] = useState(() => getBookings());
  const [confirmation, setConfirmation] = useState('');

  const cities = useMemo(() => {
    const uniqueCities = Array.from(new Set(hotels.map((hotel) => hotel.city)));
    return ['All', ...uniqueCities];
  }, [hotels]);

  const filteredHotels = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = hotels.filter((hotel) => {
      const matchesCity = selectedCity === 'All' || hotel.city === selectedCity;
      const matchesQuery =
        !query ||
        hotel.name.toLowerCase().includes(query) ||
        hotel.city.toLowerCase().includes(query) ||
        hotel.tagline?.toLowerCase().includes(query) ||
        hotel.amenities.some((a) => a.toLowerCase().includes(query));
      return matchesCity && matchesQuery;
    });

    const getMinPrice = (h) => Math.min(...h.rooms.map((r) => r.pricePerNight));

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return getMinPrice(a) - getMinPrice(b);
      if (sortBy === 'price-desc') return getMinPrice(b) - getMinPrice(a);
      if (sortBy === 'rating') return b.rating - a.rating;
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
  }, [hotels, searchQuery, selectedCity, sortBy]);

  const handleBookingConfirm = (bookingPayload) => {
    const updatedBookings = saveBooking({
      ...bookingPayload,
      guestEmail: bookingPayload.guestEmail || user.email,
    });
    setBookings(updatedBookings);
    setDetailHotel(null);
    setActiveTab('bookings');
    setConfirmation(
      `Reservation confirmed for ${bookingPayload.hotelName} (${bookingPayload.roomType}, ${bookingPayload.nights} ${bookingPayload.nights === 1 ? 'night' : 'nights'}) — $${bookingPayload.totalPrice}.`
    );
  };

  const handleCancelBooking = (bookingId) => {
    const updatedBookings = deleteBooking(bookingId);
    setBookings(updatedBookings);
    setConfirmation('Reservation cancelled and removed from browser localStorage.');
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCity('All');
    setSortBy('featured');
  };

  return (
    <>
      <header className="top-navbar">
        <div className="top-navbar-inner">
          <div className="brand-mark">
            <span className="brand-emblem" aria-hidden="true">
              S
            </span>
            <div>
              <div>StayEthiopia</div>
              <div className="field-hint">Guest Booking Portal</div>
            </div>
          </div>

          <div className="nav-tabs" role="tablist" aria-label="Dashboard sections">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'explore' && !detailHotel}
              className="nav-tab"
              onClick={() => {
                setDetailHotel(null);
                setActiveTab('explore');
              }}
            >
              <span>Explore Hotels</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'bookings' && !detailHotel}
              className="nav-tab"
              onClick={() => {
                setDetailHotel(null);
                setActiveTab('bookings');
              }}
            >
              <span>My Bookings</span>
              <span className="count-pill">{bookings.length}</span>
            </button>
          </div>

          <div className="nav-actions">
            <div className="user-chip" title={`Signed in as ${user.email}`}>
              <span className="user-dot" aria-hidden="true" />
              <span>{user.name || user.email}</span>
            </div>
            <ThemeToggle />
            <button type="button" className="btn btn-secondary" onClick={onLogout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        {confirmation && (
          <div className="alert alert-success" role="status" style={{ marginBlockEnd: '1.25rem' }}>
            <span aria-hidden="true">✅</span>
            <span>{confirmation}</span>
          </div>
        )}

        {detailHotel ? (
          <HotelDetail
            hotel={detailHotel}
            user={user}
            onBack={() => setDetailHotel(null)}
            onConfirmBooking={handleBookingConfirm}
          />
        ) : activeTab === 'explore' ? (
          <>
            <section className="hero-banner" aria-label="Featured destinations">
              <img src="/images/hero-lobby.jpg" alt="" className="hero-banner-img" />
              <div className="hero-banner-content">
                <h1>Curated Sanctuaries Across Ethiopia</h1>
                <p>
                  Click any hotel to inspect full property details, amenities, and room suites — or
                  reserve instantly with live price calculation.
                </p>
              </div>
            </section>

            {/* CR-001: Search, City Filter & Sort Panel */}
            <section className="filter-panel" aria-label="Filter and sort hotels">
              <div className="filter-controls">
                <input
                  type="search"
                  aria-label="Search hotels by name, city, or amenity"
                  placeholder="Search by hotel name, city, or amenity (e.g., Spa, Lake, Shuttle)..."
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
                <select
                  aria-label="Sort hotels"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>

              <div className="city-pills" role="group" aria-label="Quick city filters">
                {cities.map((city) => (
                  <button
                    key={city}
                    type="button"
                    className="city-pill"
                    aria-pressed={selectedCity === city}
                    onClick={() => setSelectedCity(city)}
                  >
                    {city === 'All' ? 'All Destinations' : city}
                  </button>
                ))}
              </div>
            </section>

            <div className="section-heading">
              <h2>Available Properties</h2>
              <span className="section-count">
                Showing {filteredHotels.length} of {hotels.length} hotels
              </span>
            </div>

            {filteredHotels.length === 0 ? (
              <div className="bookings-panel empty-state">
                <p style={{ marginBlockEnd: '0.85rem' }}>
                  No properties matched your search or city filter.
                </p>
                <button type="button" className="btn btn-primary" onClick={clearFilters}>
                  Reset All Filters
                </button>
              </div>
            ) : (
              <section className="hotel-grid" aria-label="Available hotels">
                {filteredHotels.map((hotel) => {
                  const minPrice = Math.min(...hotel.rooms.map((room) => room.pricePerNight));
                  const totalAvailableRooms = hotel.rooms.reduce(
                    (sum, room) => sum + Number(room.availableCount || 0),
                    0
                  );
                  return (
                    <div key={hotel.id} className="hotel-card-wrapper">
                      <article
                        className="hotel-card hotel-card-clickable"
                        onClick={() => setDetailHotel(hotel)}
                      >
                        <div className="hotel-media">
                          <img
                            src={hotel.image || '/images/hero-lobby.jpg'}
                            alt={`${hotel.name} in ${hotel.city}`}
                            loading="lazy"
                          />
                          <div className="media-badges">
                            {hotel.featured && <span className="featured-pill">Featured</span>}
                            <span className="rating-pill">
                              ★ {Number(hotel.rating).toFixed(1)} ({hotel.reviewCount || 1})
                            </span>
                          </div>
                        </div>

                        <div className="hotel-body">
                          <div>
                            <div className="hotel-location">{hotel.location || hotel.city}</div>
                            <h3>{hotel.name}</h3>
                          </div>

                          <p className="hotel-description">{hotel.description || hotel.tagline}</p>

                          <div className="amenity-list">
                            {hotel.amenities.map((amenity) => (
                              <span key={amenity} className="amenity-tag">
                                {amenity}
                              </span>
                            ))}
                          </div>

                          <div className="hotel-footer">
                            <div className="price-block">
                              <strong>${minPrice}</strong> <span>/ night</span>
                              <span className="price-sub">
                                {totalAvailableRooms} rooms left • {hotel.rooms.length} tiers
                              </span>
                            </div>
                            <button
                              type="button"
                              className="btn btn-primary"
                              onClick={(e) => {
                                e.stopPropagation();
                                setDetailHotel(hotel);
                              }}
                            >
                              View Details
                            </button>
                          </div>
                        </div>
                      </article>
                    </div>
                  );
                })}
              </section>
            )}
          </>
        ) : (
          <section className="bookings-panel" aria-label="Saved bookings">
            <div className="section-heading">
              <h2>My Saved Bookings ({bookings.length})</h2>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setActiveTab('explore')}
              >
                Browse Hotels
              </button>
            </div>

            {bookings.length === 0 ? (
              <div className="empty-state">
                <p>
                  No reservations saved yet. Choose any hotel and click{' '}
                  <strong>View Details</strong> to reserve a room.
                </p>
              </div>
            ) : (
              <div className="booking-list">
                {bookings.map((booking) => (
                  <div key={booking.id} className="booking-item">
                    <div className="booking-item-main">
                      <div className="booking-title-row">
                        <strong>{booking.hotelName}</strong>
                        <span className="status-badge">{booking.status || 'Confirmed'}</span>
                      </div>
                      <div className="booking-meta">
                        {booking.roomType} • Guest: <strong>{booking.guestName}</strong> •{' '}
                        {booking.checkIn} → {booking.checkOut} ({booking.nights}{' '}
                        {booking.nights === 1 ? 'night' : 'nights'})
                      </div>
                      {booking.notes && (
                        <div className="booking-meta">Request: {booking.notes}</div>
                      )}
                      <div className="booking-meta">Ref: {booking.id}</div>
                    </div>

                    <div className="booking-right">
                      <div className="booking-total">
                        <strong>${booking.totalPrice}</strong>
                        <span>${booking.pricePerNight}/night</span>
                      </div>
                      <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => handleCancelBooking(booking.id)}
                      >
                        Cancel Booking
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      <footer className="site-footer">
        StayEthiopia • Multi-Hotel Booking and Management Platform • AASTU Software Engineering Group 7
      </footer>
    </>
  );
}
