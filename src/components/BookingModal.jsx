import { useMemo, useState } from 'react';

/**
 * Room Booking Interaction Component (CI: SRC-004).
 * Implements room selection, CR-002 check-in/check-out date validation,
 * live total price calculation, and booking confirmation.
 */
export default function BookingModal({ hotel, onClose, onConfirm }) {
  const [guestName, setGuestName] = useState('');
  const [roomType, setRoomType] = useState(hotel.rooms[0]?.type || 'Standard');
  const [checkIn, setCheckIn] = useState('2026-12-28');
  const [checkOut, setCheckOut] = useState('2026-12-30');
  const [error, setError] = useState('');

  const selectedRoom = useMemo(
    () => hotel.rooms.find((room) => room.type === roomType) || hotel.rooms[0],
    [hotel.rooms, roomType]
  );

  // CR-002: Live night count and total calculation
  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffDays = Math.round((end - start) / (1000 * 60 * 60 * 24));
    return diffDays;
  }, [checkIn, checkOut]);

  const totalPrice = nights > 0 && selectedRoom ? nights * selectedRoom.pricePerNight : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setError('Please enter the guest full name.');
      return;
    }
    if (!checkIn || !checkOut || nights <= 0) {
      setError('Check-out date must be at least one day after check-in date.');
      return;
    }
    setError('');
    onConfirm({
      hotelId: hotel.id,
      hotelName: hotel.name,
      city: hotel.city,
      roomType,
      pricePerNight: selectedRoom.pricePerNight,
      checkIn,
      checkOut,
      nights,
      totalPrice,
      guestName: guestName.trim(),
    });
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-card">
        <div className="modal-header">
          <h2 id="modal-title">Book Room — {hotel.name}</h2>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            ✕
          </button>
        </div>

        {error && (
          <div className="alert alert-error" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="booking-form" noValidate>
          <div className="form-group">
            <label htmlFor="guest-name">Guest Full Name</label>
            <input
              id="guest-name"
              type="text"
              placeholder="e.g., Abebe Kebede"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="room-type">Room Type</label>
            <select
              id="room-type"
              value={roomType}
              onChange={(e) => setRoomType(e.target.value)}
            >
              {hotel.rooms.map((room) => (
                <option key={room.type} value={room.type}>
                  {room.type} (${room.pricePerNight}/night — {room.availableCount} available)
                </option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="check-in">Check-in Date</label>
              <input
                id="check-in"
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="check-out">Check-out Date</label>
              <input
                id="check-out"
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </div>
          </div>

          <div className="price-summary">
            {nights > 0
              ? `Estimated Total: $${totalPrice} (${nights} ${nights === 1 ? 'night' : 'nights'} × $${selectedRoom?.pricePerNight}/night)`
              : 'Select valid check-in and check-out dates to calculate total.'}
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Confirm Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
