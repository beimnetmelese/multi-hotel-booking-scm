import { useEffect, useId, useMemo, useRef, useState } from 'react';

/**
 * Room Booking Native Modal Dialog (CI: SRC-004).
 * Uses native <dialog>.showModal(), closedby="any" + pointer fallback,
 * CR-002 date validation, and live itemized price breakdown.
 */
export default function BookingModal({ hotel, onClose, onConfirm }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const [guestName, setGuestName] = useState('');
  const [roomType, setRoomType] = useState('');
  const [checkIn, setCheckIn] = useState('2027-01-10');
  const [checkOut, setCheckOut] = useState('2027-01-12');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  // Reset form state and open modal cleanly when a hotel is selected
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (hotel) {
      setGuestName('');
      setRoomType(hotel.rooms[0]?.type || 'Standard');
      setCheckIn('2027-01-10');
      setCheckOut('2027-01-12');
      setNotes('');
      setError('');
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [hotel]);

  // Mandatory light-dismiss fallback for browsers without closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const selectedRoom = useMemo(() => {
    if (!hotel) return null;
    return hotel.rooms.find((room) => room.type === roomType) || hotel.rooms[0];
  }, [hotel, roomType]);

  // CR-002: Live night count and total calculation
  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    return Math.round((end - start) / (1000 * 60 * 60 * 24));
  }, [checkIn, checkOut]);

  const totalPrice = nights > 0 && selectedRoom ? nights * selectedRoom.pricePerNight : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!hotel || !selectedRoom) return;

    if (!guestName.trim()) {
      setError('Please enter the guest full name.');
      return;
    }
    if (!checkIn || !checkOut || nights <= 0) {
      setError('Check-out date must be at least one night after check-in date.');
      return;
    }

    setError('');
    onConfirm({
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
      notes: notes.trim(),
    });
  };

  const handleDialogClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = '';
    }
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="booking-dialog"
      closedby="any"
      aria-labelledby={titleId}
      onClose={handleDialogClose}
    >
      {hotel && (
        <>
          <div className="dialog-hero">
            <img src={hotel.image} alt={`${hotel.name} preview`} />
            <button
              type="button"
              className="dialog-close-btn"
              aria-label="Close booking dialog"
              onClick={() => dialogRef.current?.close()}
            >
              ✕
            </button>
            <div className="dialog-hero-content">
              <div>
                <h1 id={titleId}>{hotel.name}</h1>
                <p>{hotel.location || hotel.city} • ★ {hotel.rating.toFixed(1)}</p>
              </div>
            </div>
          </div>

          <div className="dialog-body">
            {error && (
              <div className="alert alert-error" role="alert" style={{ marginBlockEnd: '1rem' }}>
                <span aria-hidden="true">❌</span>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="booking-form" noValidate>
              <div className="form-group">
                <label htmlFor="guest-name">Guest Full Name</label>
                <input
                  id="guest-name"
                  name="guestName"
                  type="text"
                  autoComplete="name"
                  autoFocus
                  required
                  placeholder="e.g., Abebe Kebede"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <span className="group-label">Select Room Tier</span>
                <div className="room-options" role="group" aria-label="Room tier options">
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
                          {room.capacity || `${room.availableCount} rooms available`} •{' '}
                          {room.availableCount} left
                        </div>
                      </div>
                      <span className="room-option-price">${room.pricePerNight}/night</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="check-in">Check-in Date</label>
                  <input
                    id="check-in"
                    name="checkIn"
                    type="date"
                    required
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="check-out">Check-out Date</label>
                  <input
                    id="check-out"
                    name="checkOut"
                    type="date"
                    required
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="booking-notes">Special Requests (Optional)</label>
                <input
                  id="booking-notes"
                  name="notes"
                  type="text"
                  placeholder="Late check-in, high floor, airport pickup..."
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
                        {nights === 1 ? 'night' : 'nights'} ({selectedRoom.type})
                      </span>
                      <span>${totalPrice}</span>
                    </div>
                    <div className="price-line">
                      <span>Local Reservation Fee (Demo)</span>
                      <span>$0</span>
                    </div>
                    <div className="price-total-line">
                      <span>Estimated Total</span>
                      <span>${totalPrice}</span>
                    </div>
                  </>
                ) : (
                  <div className="price-line">
                    <span>Select a check-out date after check-in to calculate total.</span>
                  </div>
                )}
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => dialogRef.current?.close()}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </>
      )}
    </dialog>
  );
}
