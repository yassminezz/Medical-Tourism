import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { bookAppointment } from '../services/bookingService';
import { sendMessage } from '../services/chatService';

const BookAppointmentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const doctor = location.state?.doctor;

  const [formData, setFormData] = useState({
    appointmentDate: '',
    appointmentTime: '',
    appointmentType: 'In-Person',
    patientNotes: ''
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
      const appointmentDateTime = new Date(`${formData.appointmentDate}T${formData.appointmentTime}`);
      
      const bookingData = {
        appointmentDate: appointmentDateTime.toISOString(),
        patientNotes: formData.patientNotes,
        appointmentType: formData.appointmentType
      };

      let doctorId = null;

      if (doctor.doctorUserId) {
        bookingData.doctorUserId = doctor.doctorUserId;
        doctorId = doctor.doctorUserId;
      } else if (doctor.id != null && doctor.id !== 0) {
        bookingData.legacyDoctorId = doctor.id;
      } else {
        setError('Invalid doctor information');
        setLoading(false);
        return;
      }
      
      const appointment = await bookAppointment(bookingData);

      if (doctorId) {
        try {
          const welcomeMessage = `Hello Dr. ${doctor.firstName || ''} ${doctor.lastName || ''}! I've just booked an appointment with you on ${appointmentDateTime.toLocaleDateString()} at ${appointmentDateTime.toLocaleTimeString()}. ${formData.patientNotes ? 'Notes: ' + formData.patientNotes : ''}`;
          
          await sendMessage({
            recipientId: doctorId,
            message: welcomeMessage
          });
        } catch (chatError) {
          console.error('Failed to send initial message:', chatError);

        }
      }

      const successMessage = doctorId 
        ? 'Appointment booked successfully! You can now chat with your doctor from the dashboard.'
        : 'Appointment booked successfully! Note: This is an external doctor, so chat is not available.';
      
      alert(successMessage);
      navigate('/dashboard');
    } catch (err) {
      console.error('Booking error:', err);
      setError(err.response?.data?.message || 'Failed to book appointment');
    } finally {
      setLoading(false);
    }
  };

  if (!doctor) {
    return (
      <>
        <Navbar />
        <div className="container mt-5">
          <div className="alert alert-warning">No doctor selected</div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h2 className="mb-4">Book Appointment</h2>

        <div className="row">
          <div className="col-md-6">
            <div className="card mb-4">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <h5 className="card-title mb-0">{doctor.name || `Dr. ${doctor.firstName} ${doctor.lastName}`}</h5>
                  {doctor.doctorUserId ? (
                    <span className="badge bg-primary">
                      <i className="bi bi-check-circle me-1"></i>
                      Verified
                    </span>
                  ) : (
                    <span className="badge bg-secondary">External</span>
                  )}
                </div>
                <p className="card-text">
                  <strong>Specialty:</strong> {doctor.specialty}<br />
                  <strong>Hospital:</strong> {doctor.hospital}<br />
                  <strong>Languages:</strong> {doctor.languages}<br />
                  <strong>Experience:</strong> {doctor.yearsOfExperience} years<br />
                  <strong>Fee:</strong> ${doctor.consultationFee}
                </p>
                {doctor.doctorUserId ? (
                  <div className="alert alert-info small mb-0">
                    <i className="bi bi-chat-dots me-1"></i>
                    Chat will be available after booking
                  </div>
                ) : (
                  <div className="alert alert-warning small mb-0">
                    <i className="bi bi-info-circle me-1"></i>
                    External doctor - Chat not available
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Appointment Details</h5>
                {error && <div className="alert alert-danger">{error}</div>}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Date</label>
                    <input
                      type="date"
                      className="form-control"
                      name="appointmentDate"
                      value={formData.appointmentDate}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Time</label>
                    <input
                      type="time"
                      className="form-control"
                      name="appointmentTime"
                      value={formData.appointmentTime}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Appointment Type</label>
                    <select
                      className="form-select"
                      name="appointmentType"
                      value={formData.appointmentType}
                      onChange={handleChange}
                    >
                      <option value="In-Person">In-Person</option>
                      <option value="Video">Video Call</option>
                      <option value="Phone">Phone Call</option>
                    </select>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Notes</label>
                    <textarea
                      className="form-control"
                      name="patientNotes"
                      value={formData.patientNotes}
                      onChange={handleChange}
                      rows="3"
                      placeholder="Any specific concerns or questions..."
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                    {loading ? 'Booking...' : 'Book Appointment'}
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

export default BookAppointmentPage;


