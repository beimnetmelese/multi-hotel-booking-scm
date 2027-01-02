import { useMemo, useState } from 'react';
import ThemeToggle from '../components/ThemeToggle.jsx';
import {
  DistributionDonutChart,
  RevenueBarChart,
  StatPad,
} from '../components/AnalyticsCharts.jsx';
import {
  addHotel,
  getBookings,
  getHotels,
  getPlatformUserCount,
} from '../utils/storage.js';

const COVER_OPTIONS = [
  { label: 'Addis City Flagship', value: '/images/skylight-grand.jpg' },
  { label: 'Crater Lake Resort', value: '/images/kuriftu-resort.jpg' },
  { label: 'Sunlit Pool Courtyard', value: '/images/haile-hawassa.jpg' },
  { label: 'Lakeside Stone Lodge', value: '/images/blue-nile-lodge.jpg' },
  { label: 'Modern Luxury Lobby', value: '/images/hero-lobby.jpg' },
];

/**
 * Super Admin Control Center:
 * - Platform-Wide Analytics & Revenue Dashboard (Stat Pads, Revenue by Hotel, City Distribution)
 * - Registered Hotels Directory & "Who Booked Where" Table (Filterable by Hotel!)
 * - Register New Hotel Page (saves directly to localStorage)
 */
export default function SuperAdminDashboard({ user, onLogout }) {
  const [hotels, setHotels] = useState(() => getHotels());
  const [bookings] = useState(() => getBookings());
  const [activeTab, setActiveTab] = useState('analytics');
  const [hotelFilter, setHotelFilter] = useState('All');
  const [bookingSearch, setBookingSearch] = useState('');
  const [notice, setNotice] = useState('');

  // Register New Hotel Form State
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [location, setLocation] = useState('');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(COVER_OPTIONS[0].value);
  const [amenitiesText, setAmenitiesText] = useState('High-Speed Wi-Fi, Breakfast Included, Spa, Airport Shuttle');
  const [stdPrice, setStdPrice] = useState(130);
  const [stdCount, setStdCount] = useState(6);
  const [dlxPrice, setDlxPrice] = useState(210);
  const [dlxCount, setDlxCount] = useState(3);
  const [formError, setFormError] = useState('');

  const activeBookings = useMemo(
    () => bookings.filter((b) => b.status !== 'Cancelled'),
    [bookings]
  );

  const totalRevenue = useMemo(
    () => activeBookings.reduce((sum, b) => sum + Number(b.totalPrice || 0), 0),
    [activeBookings]
  );

  const avgRating = useMemo(() => {
    if (hotels.length === 0) return '0.0';
    const avg = hotels.reduce((sum, h) => sum + Number(h.rating || 4.5), 0) / hotels.length;
    return avg.toFixed(2);
  }, [hotels]);

  const userCount = useMemo(() => getPlatformUserCount(), [bookings]);

  // Per-Hotel Metrics
  const hotelMetrics = useMemo(() => {
    return hotels.map((h) => {
      const hBookings = activeBookings.filter((b) => b.hotelId === h.id);
      const revenue = hBookings.reduce((sum, b) => sum + Number(b.totalPrice || 0), 0);
      const totalRooms = (h.rooms || []).reduce((sum, r) => sum + Number(r.availableCount || 0), 0);
      return {
        ...h,
        bookingCount: hBookings.length,
        revenue,
        totalRooms,
      };
    });
  }, [hotels, activeBookings]);

  const revenueByHotelChart = useMemo(
    () =>
      hotelMetrics.map((h) => ({
        label: h.name,
        shortLabel: h.name.split(' ').slice(0, 2).join(' '),
        value: h.revenue,
      })),
    [hotelMetrics]
  );

  const bookingsByCitySegments = useMemo(() => {
    const map = new Map();
    for (const b of activeBookings) {
      map.set(b.city || 'Other', (map.get(b.city || 'Other') || 0) + 1);
    }
    return Array.from(map.entries()).map(([label, value]) => ({
      label,
      value,
      displayValue: `${value} stays`,
    }));
  }, [activeBookings]);

  // "Who Booked Where" filtered by Hotel & Search
  const filteredBookings = useMemo(() => {
    const q = bookingSearch.trim().toLowerCase();
    return bookings.filter((b) => {
      const matchesHotel = hotelFilter === 'All' || b.hotelId === hotelFilter;
      const matchesQuery =
        !q ||
        b.guestName.toLowerCase().includes(q) ||
        b.hotelName.toLowerCase().includes(q) ||
        b.id.toLowerCase().includes(q) ||
        (b.city || '').toLowerCase().includes(q);
      return matchesHotel && matchesQuery;
    });
  }, [bookings, hotelFilter, bookingSearch]);

  const handleRegisterHotel = (e) => {
    e.preventDefault();
    if (!name.trim() || !city.trim()) {
      setFormError('Please provide both a Hotel Name and City.');
      return;
    }
    setFormError('');
    const amenities = amenitiesText
      .split(',')
      .map((a) => a.trim())
      .filter(Boolean);

    const { hotels: updated, created } = addHotel({
      name: name.trim(),
      city: city.trim(),
      location: location.trim() || `${city.trim()}, Ethiopia`,
      tagline: tagline.trim() || `Luxury stays and curated hospitality in ${city.trim()}`,
      description:
        description.trim() ||
        `${name.trim()} offers refined accommodations, modern amenities, and instant reservation service in ${city.trim()}.`,
      rating: 4.8,
      featured: true,
      image,
      amenities: amenities.length ? amenities : ['High-Speed Wi-Fi', 'Breakfast Included'],
      rooms: [
        {
          type: 'Standard',
          pricePerNight: Number(stdPrice) || 120,
          availableCount: Number(stdCount) || 5,
          capacity: '2 Guests • Queen Bed',
        },
        {
          type: 'Deluxe Suite',
          pricePerNight: Number(dlxPrice) || 200,
          availableCount: Number(dlxCount) || 2,
          capacity: '3 Guests • King Suite',
        },
      ],
    });

    setHotels(updated);
    setName('');
    setCity('');
    setLocation('');
    setTagline('');
    setDescription('');
    setNotice(`Registered "${created.name}" (${created.city}) — now live in directory and guest booking portal!`);
    setActiveTab('directory');
  };

  return (
    <>
      <header className="top-navbar">
        <div className="top-navbar-inner">
          <div className="brand-mark">
            <span className="brand-emblem" aria-hidden="true">
              A
            </span>
            <div>
              <div>StayEthiopia Admin</div>
              <div className="field-hint">Super Admin Control Center</div>
            </div>
          </div>

          <div className="nav-tabs" role="tablist" aria-label="Super Admin sections">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'analytics'}
              className="nav-tab"
              onClick={() => setActiveTab('analytics')}
            >
              Analytics &amp; Revenue
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'directory'}
              className="nav-tab"
              onClick={() => setActiveTab('directory')}
            >
              <span>Hotels &amp; Bookings</span>
              <span className="count-pill">{hotels.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'register'}
              className="nav-tab"
              onClick={() => setActiveTab('register')}
            >
              + Register Hotel
            </button>
          </div>

          <div className="nav-actions">
            <div className="user-chip">
              <span className="user-dot" aria-hidden="true" />
              <span>{user.name || 'Super Admin'}</span>
            </div>
            <ThemeToggle />
            <button type="button" className="btn btn-secondary" onClick={onLogout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        {notice && (
          <div className="alert alert-success" role="status" style={{ marginBlockEnd: '1.25rem' }}>
            <span aria-hidden="true">✅</span>
            <span>{notice}</span>
          </div>
        )}

        {activeTab === 'analytics' && (
          <>
            <div className="section-heading">
              <div>
                <h2>Platform Revenue &amp; Ecosystem Analytics</h2>
                <p className="field-hint">
                  Real-time overview across all registered hotels, reservations, and guests
                </p>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setActiveTab('register')}
              >
                + Register New Hotel
              </button>
            </div>

            <section className="stat-grid" aria-label="Platform KPIs">
              <StatPad
                label="Total Platform Revenue"
                value={`$${totalRevenue.toLocaleString()}`}
                badge={`${activeBookings.length} active stays`}
                subtext="Across all registered hotels"
                icon="💎"
                tone="brand"
              />
              <StatPad
                label="Registered Hotels"
                value={hotels.length}
                badge="100% Active"
                subtext="Across Ethiopian destinations"
                icon="🏨"
                tone="gold"
              />
              <StatPad
                label="Platform Users"
                value={userCount}
                badge="Guests & Admins"
                subtext="Active demo & booking profiles"
                icon="👥"
                tone="blue"
              />
              <StatPad
                label="Avg Platform Rating"
                value={`${avgRating} ★`}
                badge={`${bookings.length} total records`}
                subtext="Guest satisfaction benchmark"
                icon="⭐"
                tone="purple"
              />
            </section>

            <section className="charts-grid" aria-label="Platform charts">
              <RevenueBarChart
                title="Revenue by Registered Hotel"
                subtitle="Live gross booking revenue per property"
                data={revenueByHotelChart}
              />
              <DistributionDonutChart
                title="Bookings by Destination City"
                subtitle="Share of reservations across cities"
                segments={bookingsByCitySegments}
                centerLabel={activeBookings.length}
              />
            </section>

            {/* Property Leaderboard Summary */}
            <section className="bookings-panel" aria-label="Hotel performance summary">
              <div className="section-heading">
                <h2>Property Performance Leaderboard</h2>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setActiveTab('directory')}
                >
                  Inspect All Bookings →
                </button>
              </div>

              <div
                tabIndex={0}
                role="region"
                aria-labelledby="leaderboard-caption"
                className="table-wrapper"
              >
                <table className="data-table leaderboard-table">
                  <caption id="leaderboard-caption" className="visually-hidden">
                    Hotel performance leaderboard
                  </caption>
                  <thead>
                    <tr>
                      <th>Hotel Name</th>
                      <th>City</th>
                      <th>Rating</th>
                      <th>Available Rooms</th>
                      <th>Active Bookings</th>
                      <th>Total Revenue</th>
                    </tr>
                  </thead>
                  <tbody>
                    {hotelMetrics.map((h) => (
                      <tr key={h.id}>
                        <th>{h.name}</th>
                        <td>{h.city}</td>
                        <td>★ {Number(h.rating).toFixed(1)}</td>
                        <td>{h.totalRooms} rooms</td>
                        <td>{h.bookingCount}</td>
                        <td>
                          <strong>${h.revenue.toLocaleString()}</strong>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}

        {activeTab === 'directory' && (
          <>
            <section className="bookings-panel" style={{ marginBlockEnd: '1.75rem' }}>
              <div className="section-heading">
                <h2>All Registered Hotels ({hotels.length})</h2>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setActiveTab('register')}
                >
                  + Register Hotel
                </button>
              </div>

              <div className="registered-hotels-strip">
                {hotelMetrics.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    className={`mini-hotel-card ${hotelFilter === h.id ? 'active' : ''}`}
                    onClick={() => setHotelFilter(hotelFilter === h.id ? 'All' : h.id)}
                  >
                    <img src={h.image || '/images/hero-lobby.jpg'} alt="" />
                    <div>
                      <strong>{h.name}</strong>
                      <div className="field-hint">
                        {h.city} • {h.bookingCount} bookings • ${h.revenue}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Who Booked Where — Filterable by Hotel */}
            <section className="bookings-panel" aria-label="Platform bookings directory">
              <div className="section-heading">
                <h2>Who Booked Where ({filteredBookings.length})</h2>
                <span className="section-count">
                  {hotelFilter === 'All'
                    ? 'Showing all hotels'
                    : `Filtered: ${hotels.find((h) => h.id === hotelFilter)?.name}`}
                </span>
              </div>

              <div className="filter-controls" style={{ marginBlockEnd: '1.15rem' }}>
                <input
                  type="search"
                  aria-label="Search guest or booking ID"
                  placeholder="Search guest name, booking ID, or city..."
                  value={bookingSearch}
                  onChange={(e) => setBookingSearch(e.target.value)}
                />
                <select
                  aria-label="Filter bookings by hotel"
                  value={hotelFilter}
                  onChange={(e) => setHotelFilter(e.target.value)}
                >
                  <option value="All">All Registered Hotels</option>
                  {hotels.map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.name} ({h.city})
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setHotelFilter('All');
                    setBookingSearch('');
                  }}
                >
                  Reset Filter
                </button>
              </div>

              {filteredBookings.length === 0 ? (
                <div className="empty-state">No bookings match the selected hotel filter.</div>
              ) : (
                <div
                  tabIndex={0}
                  role="region"
                  aria-labelledby="who-booked-caption"
                  className="table-wrapper"
                >
                  <table className="data-table super-bookings-table">
                    <caption id="who-booked-caption" className="visually-hidden">
                      All guest bookings across registered hotels
                    </caption>
                    <thead>
                      <tr>
                        <th>Booking ID</th>
                        <th>Guest</th>
                        <th>Hotel Booked</th>
                        <th>City</th>
                        <th>Room Tier</th>
                        <th>Stay Dates</th>
                        <th>Total</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredBookings.map((b) => (
                        <tr key={b.id}>
                          <th>{b.id}</th>
                          <td>
                            <strong>{b.guestName}</strong>
                            <div className="field-hint">{b.guestEmail || 'Guest'}</div>
                          </td>
                          <td>{b.hotelName}</td>
                          <td>{b.city}</td>
                          <td>{b.roomType}</td>
                          <td>
                            {b.checkIn} → {b.checkOut} ({b.nights}n)
                          </td>
                          <td>
                            <strong>${b.totalPrice}</strong>
                          </td>
                          <td>
                            <span
                              className={`status-badge ${
                                b.status === 'Cancelled'
                                  ? 'status-cancelled'
                                  : b.status === 'Checked In'
                                    ? 'status-checkedin'
                                    : ''
                              }`}
                            >
                              {b.status || 'Confirmed'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        )}

        {activeTab === 'register' && (
          <section className="bookings-panel" aria-label="Register new hotel">
            <div className="section-heading">
              <div>
                <h2>Register a New Hotel Property</h2>
                <p className="field-hint">
                  Newly registered hotels immediately appear in the Guest Booking Portal and
                  Analytics Dashboard.
                </p>
              </div>
            </div>

            {formError && (
              <div className="alert alert-error" role="alert" style={{ marginBlockEnd: '1rem' }}>
                <span aria-hidden="true">❌</span>
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleRegisterHotel} className="admin-form" noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="reg-hotel-name">Hotel Name *</label>
                  <input
                    id="reg-hotel-name"
                    type="text"
                    required
                    placeholder="e.g., Sheraton Addis Luxury Collection"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="reg-hotel-city">City *</label>
                  <input
                    id="reg-hotel-city"
                    type="text"
                    required
                    placeholder="e.g., Addis Ababa"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="reg-hotel-loc">Address / District</label>
                  <input
                    id="reg-hotel-loc"
                    type="text"
                    placeholder="e.g., Taitu Street, Addis Ababa"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="reg-hotel-img">Cover Photography</label>
                  <select
                    id="reg-hotel-img"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                  >
                    {COVER_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="reg-hotel-tagline">Short Tagline</label>
                <input
                  id="reg-hotel-tagline"
                  type="text"
                  placeholder="Iconic hilltop sanctuary overlooking the capital"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="reg-hotel-desc">Description</label>
                <textarea
                  id="reg-hotel-desc"
                  rows={3}
                  placeholder="Describe the property, architecture, dining, and guest highlights..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="reg-hotel-amenities">Amenities (comma-separated)</label>
                <input
                  id="reg-hotel-amenities"
                  type="text"
                  value={amenitiesText}
                  onChange={(e) => setAmenitiesText(e.target.value)}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="reg-std-price">Standard Room ($/night)</label>
                  <input
                    id="reg-std-price"
                    type="number"
                    min="20"
                    value={stdPrice}
                    onChange={(e) => setStdPrice(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="reg-std-count">Standard Rooms Available</label>
                  <input
                    id="reg-std-count"
                    type="number"
                    min="1"
                    value={stdCount}
                    onChange={(e) => setStdCount(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="reg-dlx-price">Deluxe Suite ($/night)</label>
                  <input
                    id="reg-dlx-price"
                    type="number"
                    min="30"
                    value={dlxPrice}
                    onChange={(e) => setDlxPrice(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="reg-dlx-count">Deluxe Suites Available</label>
                  <input
                    id="reg-dlx-count"
                    type="number"
                    min="1"
                    value={dlxCount}
                    onChange={(e) => setDlxCount(e.target.value)}
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setActiveTab('directory')}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Register Hotel Property
                </button>
              </div>
            </form>
          </section>
        )}
      </main>

      <footer className="site-footer">
        StayEthiopia • Super Admin Platform Control Center • AASTU Group 7
      </footer>
    </>
  );
}
