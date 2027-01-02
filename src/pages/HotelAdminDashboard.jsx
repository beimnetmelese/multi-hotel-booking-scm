import { useEffect, useMemo, useState } from 'react';
import ThemeToggle from '../components/ThemeToggle.jsx';
import {
  DistributionDonutChart,
  RevenueBarChart,
  StatPad,
} from '../components/AnalyticsCharts.jsx';
import {
  getBookings,
  getHotels,
  updateBookingStatus,
  updateHotel,
} from '../utils/storage.js';

/**
 * Hotel Admin Portal:
 * - Revenue & Occupancy Analytics Dashboard (Stat Pads + Bar & Donut Charts)
 * - Hotel-specific Bookings Management Table
 * - Live Hotel & Room Pricing Editor (persisted to localStorage)
 */
export default function HotelAdminDashboard({ user, onLogout }) {
  const [hotels, setHotels] = useState(() => getHotels());
  const [bookings, setBookings] = useState(() => getBookings());
  const managedHotelId = user.hotelId || hotels[0]?.id || 'HTL-001';
  const [activeTab, setActiveTab] = useState('analytics');
  const [statusFilter, setStatusFilter] = useState('All');
  const [bookingSearch, setBookingSearch] = useState('');
  const [notice, setNotice] = useState('');

  const hotel = useMemo(
    () => hotels.find((h) => h.id === managedHotelId) || hotels[0],
    [hotels, managedHotelId]
  );

  // Editable Hotel Form State
  const [editName, setEditName] = useState('');
  const [editCity, setEditCity] = useState('');
  const [editLocation, setEditLocation] = useState('');
  const [editTagline, setEditTagline] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editAmenities, setEditAmenities] = useState('');
  const [editRooms, setEditRooms] = useState([]);

  useEffect(() => {
    if (!hotel) return;
    setEditName(hotel.name || '');
    setEditCity(hotel.city || '');
    setEditLocation(hotel.location || '');
    setEditTagline(hotel.tagline || '');
    setEditDescription(hotel.description || '');
    setEditAmenities((hotel.amenities || []).join(', '));
    setEditRooms(hotel.rooms.map((r) => ({ ...r })));
  }, [hotel]);

  const hotelBookings = useMemo(
    () => bookings.filter((b) => b.hotelId === hotel?.id),
    [bookings, hotel?.id]
  );

  const activeBookings = useMemo(
    () => hotelBookings.filter((b) => b.status !== 'Cancelled'),
    [hotelBookings]
  );

  const totalRevenue = useMemo(
    () => activeBookings.reduce((sum, b) => sum + Number(b.totalPrice || 0), 0),
    [activeBookings]
  );

  const totalRoomsAvailable = useMemo(
    () =>
      (hotel?.rooms || []).reduce((sum, r) => sum + Number(r.availableCount || 0), 0),
    [hotel]
  );

  const avgBookingValue =
    activeBookings.length > 0 ? Math.round(totalRevenue / activeBookings.length) : 0;

  // Monthly Revenue Trend Chart Data (derived dynamically from bookings + historical baseline)
  const monthlyRevenueData = useMemo(() => {
    const base = [
      { label: 'Aug', value: 1450 },
      { label: 'Sep', value: 1920 },
      { label: 'Oct', value: 2380 },
      { label: 'Nov', value: 2150 },
      { label: 'Dec', value: 2890 },
      { label: 'Jan', value: Math.max(totalRevenue, 450) },
    ];
    return base;
  }, [totalRevenue]);

  // Revenue by Room Tier Donut Chart
  const roomTierSegments = useMemo(() => {
    const map = new Map();
    for (const b of activeBookings) {
      map.set(b.roomType, (map.get(b.roomType) || 0) + Number(b.totalPrice || 0));
    }
    return Array.from(map.entries()).map(([label, value]) => ({
      label,
      value,
      displayValue: `$${value.toLocaleString()}`,
    }));
  }, [activeBookings]);

  const filteredBookings = useMemo(() => {
    const q = bookingSearch.trim().toLowerCase();
    return hotelBookings.filter((b) => {
      const matchesStatus = statusFilter === 'All' || (b.status || 'Confirmed') === statusFilter;
      const matchesSearch =
        !q ||
        b.guestName.toLowerCase().includes(q) ||
        b.id.toLowerCase().includes(q) ||
        b.roomType.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [hotelBookings, statusFilter, bookingSearch]);

  const handleStatusChange = (bookingId, nextStatus) => {
    const updated = updateBookingStatus(bookingId, nextStatus);
    setBookings(updated);
    setNotice(`Booking ${bookingId} marked as ${nextStatus}.`);
  };

  const handleRoomFieldChange = (index, field, val) => {
    setEditRooms((prev) =>
      prev.map((r, idx) =>
        idx === index
          ? { ...r, [field]: field === 'type' || field === 'capacity' ? val : Number(val) }
          : r
      )
    );
  };

  const handleSaveHotel = (e) => {
    e.preventDefault();
    if (!hotel) return;
    const amenitiesList = editAmenities
      .split(',')
      .map((a) => a.trim())
      .filter(Boolean);
    const updated = updateHotel(hotel.id, {
      name: editName.trim() || hotel.name,
      city: editCity.trim() || hotel.city,
      location: editLocation.trim() || hotel.location,
      tagline: editTagline.trim(),
      description: editDescription.trim(),
      amenities: amenitiesList,
      rooms: editRooms,
    });
    setHotels(updated);
    setNotice(`Saved updates for ${editName.trim() || hotel.name}. Changes are now live across the platform.`);
  };

  return (
    <>
      <header className="top-navbar">
        <div className="top-navbar-inner">
          <div className="brand-mark">
            <span className="brand-emblem" aria-hidden="true">
              H
            </span>
            <div>
              <div>{hotel?.name || 'Hotel Admin'}</div>
              <div className="field-hint">Hotel Manager Portal</div>
            </div>
          </div>

          <div className="nav-tabs" role="tablist" aria-label="Hotel Admin sections">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'analytics'}
              className="nav-tab"
              onClick={() => setActiveTab('analytics')}
            >
              Revenue &amp; Stats
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'bookings'}
              className="nav-tab"
              onClick={() => setActiveTab('bookings')}
            >
              <span>Hotel Bookings</span>
              <span className="count-pill">{hotelBookings.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'edit'}
              className="nav-tab"
              onClick={() => setActiveTab('edit')}
            >
              Edit Hotel Info
            </button>
          </div>

          <div className="nav-actions">
            <div className="user-chip" title={`Signed in as ${user.email}`}>
              <span className="user-dot" aria-hidden="true" />
              <span>{user.name || 'Hotel Manager'}</span>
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
                <h2>{hotel?.name} — Revenue &amp; Performance</h2>
                <p className="field-hint">{hotel?.location || hotel?.city}</p>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setActiveTab('edit')}
              >
                Edit Hotel &amp; Rates
              </button>
            </div>

            <section className="stat-grid" aria-label="Hotel KPIs">
              <StatPad
                label="Hotel Revenue (Live)"
                value={`$${totalRevenue.toLocaleString()}`}
                badge={`${activeBookings.length} active`}
                subtext="Confirmed & checked-in stays"
                icon="💰"
                tone="brand"
              />
              <StatPad
                label="Total Bookings"
                value={hotelBookings.length}
                badge="LocalStorage Sync"
                subtext={`${hotelBookings.filter((b) => b.status === 'Checked In').length} checked in`}
                icon="🛎️"
                tone="gold"
              />
              <StatPad
                label="Available Room Inventory"
                value={totalRoomsAvailable}
                badge={`${hotel?.rooms?.length || 0} tiers`}
                subtext="Across active room categories"
                icon="🛏️"
                tone="blue"
              />
              <StatPad
                label="Avg Booking Value"
                value={`$${avgBookingValue}`}
                badge={`★ ${Number(hotel?.rating || 4.8).toFixed(1)}`}
                subtext={`${hotel?.reviewCount || 0} guest reviews`}
                icon="📈"
                tone="purple"
              />
            </section>

            <section className="charts-grid" aria-label="Hotel revenue charts">
              <RevenueBarChart
                title="6-Month Revenue Trend"
                subtitle="Historical baseline + live bookings for this property"
                data={monthlyRevenueData}
              />
              <DistributionDonutChart
                title="Revenue by Room Tier"
                subtitle="Distribution across active reservations"
                segments={roomTierSegments}
                centerLabel={`$${totalRevenue.toLocaleString()}`}
              />
            </section>
          </>
        )}

        {activeTab === 'bookings' && (
          <section className="bookings-panel" aria-label="Hotel bookings management">
            <div className="section-heading">
              <h2>Bookings for {hotel?.name}</h2>
              <span className="section-count">{filteredBookings.length} records</span>
            </div>

            <div className="filter-controls" style={{ marginBlockEnd: '1.15rem' }}>
              <input
                type="search"
                aria-label="Search hotel bookings"
                placeholder="Search guest name, booking ID, or room tier..."
                value={bookingSearch}
                onChange={(e) => setBookingSearch(e.target.value)}
              />
              <select
                aria-label="Filter booking status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Checked In">Checked In</option>
                <option value="Cancelled">Cancelled</option>
              </select>
              <div />
            </div>

            {filteredBookings.length === 0 ? (
              <div className="empty-state">No bookings found for the current filter.</div>
            ) : (
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="hotel-bookings-caption"
                className="table-wrapper"
              >
                <table className="data-table hotel-bookings-table">
                  <caption id="hotel-bookings-caption" className="visually-hidden">
                    Reservations for {hotel?.name}
                  </caption>
                  <thead>
                    <tr>
                      <th>Booking ID</th>
                      <th>Guest</th>
                      <th>Room Tier</th>
                      <th>Dates</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Actions</th>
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
                        <td>
                          <div className="table-actions">
                            {b.status !== 'Checked In' && b.status !== 'Cancelled' && (
                              <button
                                type="button"
                                className="btn btn-primary btn-sm"
                                onClick={() => handleStatusChange(b.id, 'Checked In')}
                              >
                                Check In
                              </button>
                            )}
                            {b.status !== 'Cancelled' && (
                              <button
                                type="button"
                                className="btn btn-danger btn-sm"
                                onClick={() => handleStatusChange(b.id, 'Cancelled')}
                              >
                                Cancel
                              </button>
                            )}
                            {b.status === 'Cancelled' && (
                              <button
                                type="button"
                                className="btn btn-secondary btn-sm"
                                onClick={() => handleStatusChange(b.id, 'Confirmed')}
                              >
                                Restore
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {activeTab === 'edit' && (
          <section className="bookings-panel" aria-label="Edit hotel details">
            <div className="section-heading">
              <h2>Edit Hotel Profile &amp; Room Pricing</h2>
              <span className="section-count">Hotel ID: {hotel?.id}</span>
            </div>

            <form onSubmit={handleSaveHotel} className="admin-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="edit-hotel-name">Hotel Name</label>
                  <input
                    id="edit-hotel-name"
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="edit-hotel-city">City</label>
                  <input
                    id="edit-hotel-city"
                    type="text"
                    required
                    value={editCity}
                    onChange={(e) => setEditCity(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="edit-hotel-location">Full Address / District</label>
                  <input
                    id="edit-hotel-location"
                    type="text"
                    value={editLocation}
                    onChange={(e) => setEditLocation(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="edit-hotel-tagline">Tagline</label>
                  <input
                    id="edit-hotel-tagline"
                    type="text"
                    value={editTagline}
                    onChange={(e) => setEditTagline(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="edit-hotel-desc">Property Description</label>
                <textarea
                  id="edit-hotel-desc"
                  rows={3}
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="edit-hotel-amenities">Amenities (comma-separated)</label>
                <input
                  id="edit-hotel-amenities"
                  type="text"
                  value={editAmenities}
                  onChange={(e) => setEditAmenities(e.target.value)}
                />
              </div>

              <div className="form-group">
                <span className="group-label">Room Tiers &amp; Pricing</span>
                <div className="room-editor-list">
                  {editRooms.map((room, idx) => (
                    <div key={idx} className="room-editor-row">
                      <div className="form-group">
                        <label>Tier Name</label>
                        <input
                          type="text"
                          value={room.type}
                          onChange={(e) => handleRoomFieldChange(idx, 'type', e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label>Price ($/night)</label>
                        <input
                          type="number"
                          min="10"
                          value={room.pricePerNight}
                          onChange={(e) =>
                            handleRoomFieldChange(idx, 'pricePerNight', e.target.value)
                          }
                        />
                      </div>
                      <div className="form-group">
                        <label>Available Rooms</label>
                        <input
                          type="number"
                          min="0"
                          value={room.availableCount}
                          onChange={(e) =>
                            handleRoomFieldChange(idx, 'availableCount', e.target.value)
                          }
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="modal-actions">
                <button type="submit" className="btn btn-primary">
                  Save Hotel Changes
                </button>
              </div>
            </form>
          </section>
        )}
      </main>

      <footer className="site-footer">
        StayEthiopia • Hotel Admin Portal • Managed Property: {hotel?.name}
      </footer>
    </>
  );
}
