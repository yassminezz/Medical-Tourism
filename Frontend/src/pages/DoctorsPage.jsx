import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { searchDoctors } from '../services/doctorService';
import fileUploadService from '../services/fileUploadService';

const DoctorsPage = () => {
  const [doctors, setDoctors] = useState([]);
  const [filters, setFilters] = useState({ city: '', specialty: '', language: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    handleSearch();
  }, []);

  const handleSearch = async () => {
    setLoading(true);
    try {
      const data = await searchDoctors(filters);
      setDoctors(data);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleBookAppointment = (doctor) => {
    navigate('/book-appointment', { state: { doctor } });
  };

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h1 className="mb-4">Find Specialists</h1>

        <div className="card mb-4">
          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-4">
                <input
                  type="text"
                  className="form-control"
                  name="city"
                  placeholder="City"
                  value={filters.city}
                  onChange={handleFilterChange}
                />
              </div>
              <div className="col-md-4">
                <input
                  type="text"
                  className="form-control"
                  name="specialty"
                  placeholder="Specialty"
                  value={filters.specialty}
                  onChange={handleFilterChange}
                />
              </div>
              <div className="col-md-4">
                <input
                  type="text"
                  className="form-control"
                  name="language"
                  placeholder="Language"
                  value={filters.language}
                  onChange={handleFilterChange}
                />
              </div>
              <div className="col-12">
                <button className="btn btn-primary" onClick={handleSearch}>
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <div className="row g-4">
            {doctors.map((doctor, index) => (
              <div key={doctor.doctorUserId || `legacy-${doctor.id}` || index} className="col-md-6">
                <div className="card h-100">
                  <div className="row g-0">
                    <div className="col-md-4">
                      <img 
                        src={fileUploadService.getImageUrl(doctor.imageUrl)} 
                        className="img-fluid rounded-start h-100 w-100" 
                        alt={doctor.name}
                        style={{ objectFit: 'cover', minHeight: '200px' }}
                        onError={(e) => { e.target.src = 'https://avatar.iran.liara.run/public/10'; }}
                      />
                    </div>
                    <div className="col-md-8">
                      <div className="card-body">
                        <div className="d-flex justify-content-between align-items-start mb-2">
                          <div>
                            {doctor.isRecommended && (
                              <span className="badge bg-success me-2">Recommended for you</span>
                            )}
                            {doctor.doctorUserId ? (
                              <span className="badge bg-primary">
                                <i className="bi bi-check-circle me-1"></i>
                                Verified on Platform
                              </span>
                            ) : (
                              <span className="badge bg-secondary">External Doctor</span>
                            )}
                          </div>
                        </div>
                        <h5 className="card-title">{doctor.name}</h5>
                        <p className="card-text">
                          <strong>{doctor.specialty}</strong><br />
                          {doctor.hospital}, {doctor.city}<br />
                          Languages: {doctor.languages}<br />
                          Experience: {doctor.yearsOfExperience} years<br />
                          Rating: {doctor.rating}/5.0
                        </p>
                        {doctor.doctorUserId && (
                          <p className="card-text text-success small">
                            <i className="bi bi-chat-dots me-1"></i>
                            Chat available after booking
                          </p>
                        )}
                        <p className="card-text">
                          <strong>Consultation Fee:</strong> ${doctor.consultationFee}
                        </p>
                        <button 
                          className="btn btn-primary w-100"
                          onClick={() => handleBookAppointment(doctor)}
                        >
                          Book Appointment
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default DoctorsPage;


