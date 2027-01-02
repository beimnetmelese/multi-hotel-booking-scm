import { useMemo, useState } from 'react';

/**
 * Dedicated Hotel Detail & Direct Room Reservation Page.
 * Displays full property details, amenities, room tiers, and live CR-002 booking form.
 */
export default function HotelDetail({ hotel, user, onBack, onConfirmBooking }) {
  const [guestName, setGuestName] = useState(user?.name || '');
  const [roomType, setRoomType] = useState(hotel.rooms[0]?.type || 'Standard');
  const [checkIn, setCheckIn] = useState('2027-01-10');
  const [checkOut, setCheckOut] = useState('2027-01-13');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const selectedRoom = useMemo(
    () => hotel.rooms.find((r) => r.type === roomType) || hotel.rooms[0],
    [hotel.rooms, roomType]
  );

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    return Math.round((end - start) / (1000 * 60 * 60 * 24));
  }, [checkIn, checkOut]);

  const totalPrice = nights > 0 && selectedRoom ? nights * selectedRoom.pricePerNight : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setError('Please enter the guest full name.');
      return;
    }
    if (!checkIn || !checkOut || nights <= 0) {
      setError('Check-out date must be at least one night after check-in date.');
      return;
    }
    setError('');
    onConfirmBooking({
      hotelId: hotel.id,
      hotelName: hotel.name,
      city: hotel.city,
      roomType: selectedRoom.type,
      pricePerNight: selectedRoom.pricePerNight,
      checkIn,
      checkOut,
      nights,
      totalPrice,
      guestName: guestName.trim(),
      guestEmail: user?.email || 'guest@stayethiopia.edu',
      notes: notes.trim(),
    });
  };

  return (
    <div className="detail-page">
      <div className="detail-topbar">
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          ← Back to All Hotels
        </button>
        <span className="hotel-location">{hotel.location || hotel.city}</span>
      </div>

      {/* Hero Property Showcase */}
      <section className="detail-hero" aria-label={hotel.name}>
        <img
          src={hotel.image}
          alt={`${hotel.name} in ${hotel.city}`}
          className="detail-hero-img"
        />
        <div className="detail-hero-overlay">
          <div className="media-badges" style={{ position: 'static', marginBlockEnd: '0.65rem' }}>
            {hotel.featured && <span className="featured-pill">Featured Property</span>}
            <span className="rating-pill">
              ★ {Number(hotel.rating).toFixed(1)} ({hotel.reviewCount || 120} reviews)
            </span>
          </div>
          <h1>{hotel.name}</h1>
          <p>{hotel.tagline || hotel.location}</p>
        </div>
      </section>

      {/* Two-Column Detail + Reservation Layout */}
      <div className="detail-layout">
        <div className="detail-info-col">
          <section className="detail-card">
            <h2>About this Property</h2>
            <p className="detail-description">
              {hotel.description || hotel.tagline}
            </p>
            <div className="highlights-grid">
              <div className="highlight-box">
                <strong>Check-in / Check-out</strong>
                <span>2:00 PM / 11:00 AM</span>
              </div>
              <div className="highlight-box">
                <strong>Cancellation</strong>
                <span>Flexible demo cancellation</span>
              </div>
              <div className="highlight-box">
                <strong>Location</strong>
                <span>{hotel.city}, Ethiopia</span>
              </div>
            </div>
          </section>

          <section className="detail-card">
            <h2>Included Amenities</h2>
            <div className="amenity-list">
              {hotel.amenities.map((amenity) => (
                <span key={amenity} className="amenity-tag">
                  ✓ {amenity}
                </span>
              ))}
            </div>
          </section>

          <section className="detail-card">
            <h2>Available Room Categories</h2>
            <div className="room-options" role="group" aria-label="Choose room tier">
              {hotel.rooms.map((room) => (
                <button
                  key={room.type}
                  type="button"
                  className="room-option"
                  aria-pressed={roomType === room.type}
                  onClick={() => setRoomType(room.type)}
                >
                  <div>
                    <div className="room-option-name">{room.type}</div>
                    <div className="room-option-meta">
                      {room.capacity || '2 Guests'} • {room.availableCount} rooms available
                    </div>
                  </div>
                  <span className="room-option-price">${room.pricePerNight} / night</span>
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Sticky Reservation Form Card */}
        <aside className="detail-booking-col">
          <section className="detail-card sticky-booking-card" aria-labelledby="reserve-heading">
            <div className="reserve-header">
              <div>
                <h2 id="reserve-heading">Reserve a Room</h2>
                <p className="field-hint">Instant confirmation to your bookings</p>
              </div>
              <div className="price-block">
                <strong>${selectedRoom?.pricePerNight}</strong> <span>/ night</span>
              </div>
            </div>

            {error && (
              <div className="alert alert-error" role="alert" style={{ marginBlock: '0.85rem' }}>
                <span aria-hidden="true">❌</span>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="booking-form" noValidate>
              <div className="form-group">
                <label htmlFor="detail-guest-name">Guest Full Name</label>
                <input
                  id="detail-guest-name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Enter guest full name"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="detail-room-select">Selected Room</label>
                <select
                  id="detail-room-select"
                  value={roomType}
                  onChange={(e) => setRoomType(e.target.value)}
                >
                  {hotel.rooms.map((room) => (
                    <option key={room.type} value={room.type}>
                      {room.type} — ${room.pricePerNight}/night
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="detail-checkin">Check-in</label>
                  <input
                    id="detail-checkin"
                    type="date"
                    required
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="detail-checkout">Check-out</label>
                  <input
                    id="detail-checkout"
                    type="date"
                    required
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="detail-notes">Special Requests (Optional)</label>
                <input
                  id="detail-notes"
                  type="text"
                  placeholder="Airport pickup, late arrival..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div className="price-breakdown">
                {nights > 0 && selectedRoom ? (
                  <>
                    <div className="price-line">
                      <span>
                        ${selectedRoom.pricePerNight} × {nights}{' '}
                        {nights === 1 ? 'night' : 'nights'}
                      </span>
                      <span>${totalPrice}</span>
                    </div>
                    <div className="price-line">
                      <span>Service &amp; Local Tax (Demo)</span>
                      <span>$0</span>
                    </div>
                    <div className="price-total-line">
                      <span>Total Price</span>
                      <span>${totalPrice}</span>
                    </div>
                  </>
                ) : (
                  <div className="price-line">
                    <span>Select valid check-out date after check-in.</span>
                  </div>
                )}
              </div>

              <button type="submit" className="btn btn-primary btn-full">
                Confirm &amp; Book Room
              </button>
            </form>
          </section>
        </aside>
      </div>
    </div>
  );
}
