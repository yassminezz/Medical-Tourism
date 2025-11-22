import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { bookHotel } from '../services/bookingService';

const BookHotelPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const hotel = location.state?.hotel;

  const [formData, setFormData] = useState({
    checkInDate: '',
    checkOutDate: '',
    numberOfGuests: 1,
    roomType: 'Standard',
    specialRequests: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const calculateNights = () => {
    if (formData.checkInDate && formData.checkOutDate) {
      const checkIn = new Date(formData.checkInDate);
      const checkOut = new Date(formData.checkOutDate);
      const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
      return nights > 0 ? nights : 0;
    }
    return 0;
  };

  const calculateTotal = () => {
    return calculateNights() * hotel.pricePerNight;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await bookHotel({
        hotelId: hotel.id,
        checkInDate: new Date(formData.checkInDate).toISOString(),
        checkOutDate: new Date(formData.checkOutDate).toISOString(),
        numberOfGuests: parseInt(formData.numberOfGuests),
        roomType: formData.roomType,
        specialRequests: formData.specialRequests
      });

      alert('Hotel booked successfully!');
      navigate('/dashboard');
    } catch (err) {
      setError('Failed to book hotel');
    } finally {
      setLoading(false);
    }
  };

  if (!hotel) {
    return (
      <>
        <Navbar />
        <div className="container mt-5">
          <div className="alert alert-warning">No hotel selected</div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h2 className="mb-4">Book Hotel</h2>

        <div className="row">
          <div className="col-md-6">
            <div className="card mb-4">
              <div className="card-body">
                <h5 className="card-title">{hotel.name}</h5>
                <p className="card-text">
                  {hotel.address}, {hotel.city}<br />
                  <strong>Rating:</strong> {hotel.rating}/5.0<br />
                  <strong>Price:</strong> ${hotel.pricePerNight} per night<br />
                  {hotel.wheelchairAccessible && '✓ Wheelchair Accessible'}
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Booking Details</h5>
                {error && <div className="alert alert-danger">{error}</div>}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Check-in Date</label>
                    <input
                      type="date"
                      className="form-control"
                      name="checkInDate"
                      value={formData.checkInDate}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Check-out Date</label>
                    <input
                      type="date"
                      className="form-control"
                      name="checkOutDate"
                      value={formData.checkOutDate}
                      onChange={handleChange}
                      min={formData.checkInDate || new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Number of Guests</label>
                    <input
                      type="number"
                      className="form-control"
                      name="numberOfGuests"
                      value={formData.numberOfGuests}
                      onChange={handleChange}
                      min="1"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Room Type</label>
                    <select
                      className="form-select"
                      name="roomType"
                      value={formData.roomType}
                      onChange={handleChange}
                    >
                      <option value="Standard">Standard</option>
                      <option value="Deluxe">Deluxe</option>
                      <option value="Suite">Suite</option>
                    </select>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Special Requests</label>
                    <textarea
                      className="form-control"
                      name="specialRequests"
                      value={formData.specialRequests}
                      onChange={handleChange}
                      rows="2"
                    ></textarea>
                  </div>

                  {calculateNights() > 0 && (
                    <div className="alert alert-info">
                      <strong>Total:</strong> {calculateNights()} nights × ${hotel.pricePerNight} = ${calculateTotal()}
                    </div>
                  )}

                  <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                    {loading ? 'Booking...' : 'Book Hotel'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BookHotelPage;


