import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { bookTransport } from '../services/bookingService';

const BookTransportPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const transport = location.state?.transport;

  const [formData, setFormData] = useState({
    pickupDate: '',
    pickupTime: '',
    pickupLocation: '',
    dropoffLocation: '',
    numberOfPassengers: 1,
    specialRequests: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const pickupDateTime = new Date(`${formData.pickupDate}T${formData.pickupTime}`);
      
      await bookTransport({
        transportId: transport.id,
        pickupDateTime: pickupDateTime.toISOString(),
        pickupLocation: formData.pickupLocation,
        dropoffLocation: formData.dropoffLocation,
        numberOfPassengers: parseInt(formData.numberOfPassengers),
        specialRequests: formData.specialRequests
      });

      alert('Transport booked successfully!');
      navigate('/dashboard');
    } catch (err) {
      setError('Failed to book transport');
    } finally {
      setLoading(false);
    }
  };

  if (!transport) {
    return (
      <>
        <Navbar />
        <div className="container mt-5">
          <div className="alert alert-warning">No transport selected</div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h2 className="mb-4">Book Transport</h2>

        <div className="row">
          <div className="col-md-6">
            <div className="card mb-4">
              <div className="card-body">
                <h5 className="card-title">{transport.vehicleType}</h5>
                <p className="card-text">
                  {transport.description}<br />
                  <strong>Capacity:</strong> {transport.capacity} passengers<br />
                  <strong>Price:</strong> ${transport.pricePerTrip} per trip<br />
                  <strong>Features:</strong> {transport.features}
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Trip Details</h5>
                {error && <div className="alert alert-danger">{error}</div>}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Pickup Date</label>
                    <input
                      type="date"
                      className="form-control"
                      name="pickupDate"
                      value={formData.pickupDate}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Pickup Time</label>
                    <input
                      type="time"
                      className="form-control"
                      name="pickupTime"
                      value={formData.pickupTime}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Pickup Location</label>
                    <input
                      type="text"
                      className="form-control"
                      name="pickupLocation"
                      value={formData.pickupLocation}
                      onChange={handleChange}
                      placeholder="e.g., Cairo International Airport"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Dropoff Location</label>
                    <input
                      type="text"
                      className="form-control"
                      name="dropoffLocation"
                      value={formData.dropoffLocation}
                      onChange={handleChange}
                      placeholder="e.g., Nile Plaza Hotel"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Number of Passengers</label>
                    <input
                      type="number"
                      className="form-control"
                      name="numberOfPassengers"
                      value={formData.numberOfPassengers}
                      onChange={handleChange}
                      min="1"
                      max={transport.capacity}
                      required
                    />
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

                  <div className="alert alert-info">
                    <strong>Total:</strong> ${transport.pricePerTrip}
                  </div>

                  <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                    {loading ? 'Booking...' : 'Book Transport'}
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

export default BookTransportPage;


