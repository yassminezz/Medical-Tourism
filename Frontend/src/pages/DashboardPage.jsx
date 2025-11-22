import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { getDashboard } from '../services/dashboardService';
import { getUserAppointments, deleteAppointment, getUserHotelBookings, deleteHotelBooking, getUserTransportBookings, deleteTransportBooking } from '../services/bookingService';
import fileUploadService from '../services/fileUploadService';

const DashboardPage = () => {
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState(null);
  const [allAppointments, setAllAppointments] = useState([]);
  const [hotelBookings, setHotelBookings] = useState([]);
  const [transportBookings, setTransportBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const data = await getDashboard();
        setDashboard(data);

        const appointments = await getUserAppointments();
        console.log('All appointments:', appointments);
        setAllAppointments(appointments);

        const hotels = await getUserHotelBookings();
        console.log('Hotel bookings:', hotels);
        setHotelBookings(hotels);

        const transports = await getUserTransportBookings();
        console.log('Transport bookings:', transports);
        setTransportBookings(transports);
      } catch (error) {
        console.error('Failed to fetch dashboard:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const handleDeleteAppointment = async (appointmentId) => {
    if (!window.confirm('Are you sure you want to delete this appointment?')) {
      return;
    }

    try {
      setDeleting(appointmentId);
      await deleteAppointment(appointmentId);

      const appointments = await getUserAppointments();
      setAllAppointments(appointments);

      const data = await getDashboard();
      setDashboard(data);
    } catch (error) {
      console.error('Failed to delete appointment:', error);
      alert('Failed to delete appointment. Please try again.');
    } finally {
      setDeleting(null);
    }
  };

  const handleDeleteHotelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to delete this hotel booking?')) {
      return;
    }

    try {
      setDeleting(`hotel-${bookingId}`);
      await deleteHotelBooking(bookingId);

      const hotels = await getUserHotelBookings();
      setHotelBookings(hotels);
    } catch (error) {
      console.error('Failed to delete hotel booking:', error);
      alert('Failed to delete hotel booking. Please try again.');
    } finally {
      setDeleting(null);
    }
  };

  const handleDeleteTransportBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to delete this transport booking?')) {
      return;
    }

    try {
      setDeleting(`transport-${bookingId}`);
      await deleteTransportBooking(bookingId);

      const transports = await getUserTransportBookings();
      setTransportBookings(transports);
    } catch (error) {
      console.error('Failed to delete transport booking:', error);
      alert('Failed to delete transport booking. Please try again.');
    } finally {
      setDeleting(null);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="container mt-5 text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <div className="row">
          <div className="col-12">
            <div className="d-flex align-items-center mb-4">
              <img 
                src={fileUploadService.getImageUrl(dashboard?.user?.profilePicture)} 
                alt="Profile" 
                className="rounded-circle me-3"
                style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                onError={(e) => { e.target.src = 'https://avatar.iran.liara.run/public/10'; }}
              />
              <h1 className="mb-0">Welcome back, {dashboard?.user?.firstName}!</h1>
            </div>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">Medical Profile</h5>
                {dashboard?.medicalProfile ? (
                  <>
                    <p className="card-text">
                      <strong>Condition:</strong> {dashboard.medicalProfile.medicalConditions}
                    </p>
                    <p className="card-text">
                      <strong>Accessibility:</strong> {dashboard.medicalProfile.accessibilityNeeds}
                    </p>
                    <Link to="/profile" className="btn btn-primary">View Profile</Link>
                  </>
                ) : (
                  <>
                    <p className="card-text text-muted">Complete your medical profile for personalized recommendations</p>
                    <Link to="/profile" className="btn btn-primary">Complete Profile</Link>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="col-md-8">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">Upcoming Appointments</h5>
                {dashboard?.upcomingAppointments?.length > 0 ? (
                  <div className="list-group">
                    {dashboard.upcomingAppointments.map((apt) => (
                      <div key={apt.id} className="list-group-item">
                        <div className="d-flex justify-content-between align-items-center">
                          <div className="flex-grow-1">
                            <h6 className="mb-1">
                              {apt.doctorName}
                              {!apt.doctorId && <span className="badge bg-secondary ms-2">External</span>}
                            </h6>
                            <p className="mb-1 text-muted">{apt.specialty} - {apt.hospital}</p>
                            <small>{new Date(apt.appointmentDate).toLocaleDateString()}</small>
                          </div>
                          <div className="d-flex gap-2 align-items-center">
                            <span className="badge bg-success">{apt.status}</span>
                            {apt.doctorId && (
                              <button 
                                className="btn btn-sm btn-outline-primary"
                                onClick={() => navigate('/chat', { state: { doctorId: apt.doctorId, doctorName: apt.doctorName } })}
                              >
                                Chat
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted">No upcoming appointments</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="row mt-4">
          <div className="col-12">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">All My Appointments</h5>
                {allAppointments.length > 0 ? (
                  <div className="table-responsive">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Doctor</th>
                          <th>Phone</th>
                          <th>Date & Time</th>
                          <th>Type</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {allAppointments.map((apt) => (
                          <tr key={apt.id}>
                            <td>
                              <div>
                                <strong>{apt.doctorName}</strong>
                                {!apt.doctorId && <span className="badge bg-secondary ms-2">External</span>}
                                <br />
                                <small className="text-muted">{apt.specialty}</small>
                              </div>
                            </td>
                            <td>
                              {apt.doctorPhoneNumber ? (
                                <a href={`tel:${apt.doctorPhoneNumber}`}>{apt.doctorPhoneNumber}</a>
                              ) : (
                                <span className="text-muted">N/A</span>
                              )}
                            </td>
                            <td>{new Date(apt.appointmentDate).toLocaleString()}</td>
                            <td>{apt.appointmentType}</td>
                            <td>
                              <span className={`badge bg-${apt.status === 'Pending' ? 'warning' : 'success'}`}>
                                {apt.status}
                              </span>
                            </td>
                            <td>
                              {apt.doctorId ? (
                                <div className="d-flex gap-2">
                                  <button 
                                    className="btn btn-sm btn-primary"
                                    onClick={() => navigate('/chat', { state: { doctorId: apt.doctorId, doctorName: apt.doctorName } })}
                                  >
                                    <i className="bi bi-chat-dots me-1"></i>
                                    Chat
                                  </button>
                                  <button 
                                    className="btn btn-sm btn-danger"
                                    onClick={() => handleDeleteAppointment(apt.id)}
                                    disabled={deleting === apt.id}
                                  >
                                    {deleting === apt.id ? (
                                      <span className="spinner-border spinner-border-sm"></span>
                                    ) : (
                                      <i className="bi bi-trash"></i>
                                    )}
                                  </button>
                                </div>
                              ) : (
                                <div className="d-flex gap-2 align-items-center">
                                  <span className="text-muted small">
                                    <i className="bi bi-info-circle me-1"></i>
                                    External doctor - No chat
                                  </span>
                                  <button 
                                    className="btn btn-sm btn-danger"
                                    onClick={() => handleDeleteAppointment(apt.id)}
                                    disabled={deleting === apt.id}
                                  >
                                    {deleting === apt.id ? (
                                      <span className="spinner-border spinner-border-sm"></span>
                                    ) : (
                                      <i className="bi bi-trash"></i>
                                    )}
                                  </button>
                                </div>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-muted">No appointments yet. Book your first appointment!</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="row mt-4">
          <div className="col-12">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">My Hotel Bookings</h5>
                {hotelBookings.length > 0 ? (
                  <div className="table-responsive">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Hotel</th>
                          <th>Check-In</th>
                          <th>Check-Out</th>
                          <th>Guests</th>
                          <th>Room Type</th>
                          <th>Total Price</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {hotelBookings.map((booking) => (
                          <tr key={booking.id}>
                            <td><strong>{booking.hotelName}</strong></td>
                            <td>{new Date(booking.checkInDate).toLocaleDateString()}</td>
                            <td>{new Date(booking.checkOutDate).toLocaleDateString()}</td>
                            <td>{booking.numberOfGuests}</td>
                            <td>{booking.roomType}</td>
                            <td>${booking.totalPrice}</td>
                            <td>
                              <span className="badge bg-success">{booking.status}</span>
                            </td>
                            <td>
                              <button 
                                className="btn btn-sm btn-danger"
                                onClick={() => handleDeleteHotelBooking(booking.id)}
                                disabled={deleting === `hotel-${booking.id}`}
                              >
                                {deleting === `hotel-${booking.id}` ? (
                                  <span className="spinner-border spinner-border-sm"></span>
                                ) : (
                                  <i className="bi bi-trash"></i>
                                )}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-muted">No hotel bookings yet.</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="row mt-4">
          <div className="col-12">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">My Transport Bookings</h5>
                {transportBookings.length > 0 ? (
                  <div className="table-responsive">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Vehicle Type</th>
                          <th>Pickup Date</th>
                          <th>Pickup Location</th>
                          <th>Dropoff Location</th>
                          <th>Passengers</th>
                          <th>Total Price</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {transportBookings.map((booking) => (
                          <tr key={booking.id}>
                            <td><strong>{booking.vehicleType}</strong></td>
                            <td>{new Date(booking.pickupDateTime).toLocaleString()}</td>
                            <td>{booking.pickupLocation}</td>
                            <td>{booking.dropoffLocation}</td>
                            <td>{booking.numberOfPassengers}</td>
                            <td>${booking.totalPrice}</td>
                            <td>
                              <span className="badge bg-success">{booking.status}</span>
                            </td>
                            <td>
                              <button 
                                className="btn btn-sm btn-danger"
                                onClick={() => handleDeleteTransportBooking(booking.id)}
                                disabled={deleting === `transport-${booking.id}`}
                              >
                                {deleting === `transport-${booking.id}` ? (
                                  <span className="spinner-border spinner-border-sm"></span>
                                ) : (
                                  <i className="bi bi-trash"></i>
                                )}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-muted">No transport bookings yet.</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="row mt-4">
          <div className="col-12">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Quick Actions</h5>
                <div className="d-flex gap-2 flex-wrap">
                  <Link to="/doctors" className="btn btn-outline-primary">Find Specialists</Link>
                  <Link to="/hotels" className="btn btn-outline-primary">Book Accommodation</Link>
                  <Link to="/transport" className="btn btn-outline-primary">Arrange Transport</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardPage;


