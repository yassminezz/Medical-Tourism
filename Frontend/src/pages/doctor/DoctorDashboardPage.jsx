import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { DoctorAuthContext } from '../../context/DoctorAuthContext';
import { getDoctorAppointments, updateAppointmentNotes, updateAppointmentStatus, deleteAppointment, getPatientMedicalRecords } from '../../services/doctorService';
import fileUploadService from '../../services/fileUploadService';

const DoctorDashboardPage = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [doctorNotes, setDoctorNotes] = useState('');
  const [savingNotes, setSavingNotes] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [medicalRecords, setMedicalRecords] = useState([]);
  const [loadingRecords, setLoadingRecords] = useState(false);
  const [acceptingAppointment, setAcceptingAppointment] = useState(null);
  const { doctor, logout } = useContext(DoctorAuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const data = await getDoctorAppointments();
        console.log('Doctor appointments:', data);
        setAppointments(data);
      } catch (error) {
        console.error('Failed to fetch appointments:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/doctor/login');
  };

  const handleViewDetails = (appointment) => {
    setSelectedAppointment(appointment);
    setDoctorNotes(appointment.doctorNotes || '');
    setShowDetailsModal(true);

    if (appointment.patientId) {
      loadPatientRecords(appointment.patientId);
    }
  };

  const loadPatientRecords = async (patientId) => {
    try {
      setLoadingRecords(true);
      console.log('Loading records for patient:', patientId);
      const records = await getPatientMedicalRecords(patientId);
      console.log('Received records:', records);
      setMedicalRecords(records);
    } catch (error) {
      console.error('Failed to load patient records:', error);
      console.error('Error response:', error.response?.data);
      console.error('Error status:', error.response?.status);
      setMedicalRecords([]);
    } finally {
      setLoadingRecords(false);
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedAppointment) return;
    
    setSavingNotes(true);
    try {
      await updateAppointmentNotes(selectedAppointment.id, { doctorNotes });

      setAppointments(appointments.map(apt => 
        apt.id === selectedAppointment.id 
          ? { ...apt, doctorNotes } 
          : apt
      ));
      
      setSelectedAppointment({ ...selectedAppointment, doctorNotes });
      alert('Notes saved successfully!');
    } catch (error) {
      console.error('Failed to save notes:', error);
      alert('Failed to save notes. Please try again.');
    } finally {
      setSavingNotes(false);
    }
  };

  const handleChatWithPatient = (patientId, patientName) => {
    navigate('/doctor/chat', { state: { patientId, patientName } });
  };

  const handleDeleteAppointment = async (appointmentId) => {
    if (!window.confirm('Are you sure you want to delete this appointment?')) {
      return;
    }

    try {
      setDeleting(appointmentId);
      await deleteAppointment(appointmentId);

      const data = await getDoctorAppointments();
      setAppointments(data);
    } catch (error) {
      console.error('Failed to delete appointment:', error);
      alert('Failed to delete appointment. Please try again.');
    } finally {
      setDeleting(null);
    }
  };

  const handleAcceptAppointment = async (appointmentId) => {
    try {
      setAcceptingAppointment(appointmentId);
      await updateAppointmentStatus(appointmentId, 'Confirmed');
      
      const data = await getDoctorAppointments();
      setAppointments(data);
      
      alert('Appointment accepted successfully!');
    } catch (error) {
      console.error('Failed to accept appointment:', error);
      alert('Failed to accept appointment. Please try again.');
    } finally {
      setAcceptingAppointment(null);
    }
  };

  const handleCompleteAppointment = async (appointmentId) => {
    try {
      setAcceptingAppointment(appointmentId);
      await updateAppointmentStatus(appointmentId, 'Completed');
      
      const data = await getDoctorAppointments();
      setAppointments(data);
      
      alert('Appointment marked as completed!');
    } catch (error) {
      console.error('Failed to complete appointment:', error);
      alert('Failed to complete appointment. Please try again.');
    } finally {
      setAcceptingAppointment(null);
    }
  };

  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
        <div className="container">
          <span className="navbar-brand fw-bold d-flex align-items-center gap-2" style={{ color: '#38A169' }}>
            <i className="fas fa-heartbeat" style={{ fontSize: '1.5rem' }}></i>
            <span>NileCare - Doctor Portal</span>
          </span>
          <div className="d-flex align-items-center">
            <img 
              src={fileUploadService.getImageUrl(doctor?.imageUrl)} 
              alt="Profile" 
              className="rounded-circle me-2"
              style={{ width: '32px', height: '32px', objectFit: 'cover' }}
              onError={(e) => { e.target.src = 'https://avatar.iran.liara.run/public/10'; }}
            />
            <span className="text-dark me-3">{doctor?.firstName} {doctor?.lastName}</span>
            <button className="btn btn-outline-primary btn-sm" onClick={handleLogout}>
              <i className="fas fa-sign-out-alt me-1"></i> Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        <div className="row">
          <div className="col-12">
            <div className="d-flex align-items-center mb-4">
              <img 
                src={fileUploadService.getImageUrl(doctor?.imageUrl)} 
                alt="Profile" 
                className="rounded-circle me-3"
                style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                onError={(e) => { e.target.src = 'https://avatar.iran.liara.run/public/10'; }}
              />
              <h1 className="mb-0">Welcome, Dr. {doctor?.firstName} {doctor?.lastName}!</h1>
            </div>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card">
              <div className="card-body text-center">
                <h3 className="display-4">{appointments.length}</h3>
                <p className="text-muted">Total Appointments</p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card">
              <div className="card-body text-center">
                <h3 className="display-4">{appointments.filter(a => a.status === 'Pending').length}</h3>
                <p className="text-muted">Pending</p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card">
              <div className="card-body text-center">
                <h3 className="display-4">{appointments.filter(a => a.status === 'Completed').length}</h3>
                <p className="text-muted">Completed</p>
              </div>
            </div>
          </div>
        </div>

        <div className="row mt-4">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h5 className="mb-0">Appointments</h5>
              </div>
              <div className="card-body">
                {appointments.length === 0 ? (
                  <p className="text-muted">No appointments yet</p>
                ) : (
                  <div className="table-responsive">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Patient</th>
                          <th>Date</th>
                          <th>Type</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {appointments.map((apt) => (
                          <tr key={apt.id}>
                            <td>{apt.patientName || 'Unknown Patient'}</td>
                            <td>{new Date(apt.appointmentDate).toLocaleString()}</td>
                            <td>{apt.appointmentType}</td>
                            <td>
                              <span className={`badge bg-${apt.status === 'Pending' ? 'warning' : 'success'}`}>
                                {apt.status}
                              </span>
                            </td>
                            <td>
                              <div className="d-flex gap-2">
                                <button 
                                  className="btn btn-sm btn-primary"
                                  onClick={() => handleViewDetails(apt)}
                                >
                                  View Details
                                </button>
                                {apt.status === 'Pending' && (
                                  <button 
                                    className="btn btn-sm btn-success"
                                    onClick={() => handleAcceptAppointment(apt.id)}
                                    disabled={acceptingAppointment === apt.id}
                                  >
                                    {acceptingAppointment === apt.id ? (
                                      <span className="spinner-border spinner-border-sm"></span>
                                    ) : (
                                      'Accept'
                                    )}
                                  </button>
                                )}
                                {apt.status === 'Confirmed' && (
                                  <button 
                                    className="btn btn-sm btn-info"
                                    onClick={() => handleCompleteAppointment(apt.id)}
                                    disabled={acceptingAppointment === apt.id}
                                  >
                                    {acceptingAppointment === apt.id ? (
                                      <span className="spinner-border spinner-border-sm"></span>
                                    ) : (
                                      'Complete'
                                    )}
                                  </button>
                                )}
                                {apt.patientId && (
                                  <button 
                                    className="btn btn-sm btn-outline-primary"
                                    onClick={() => handleChatWithPatient(apt.patientId, apt.patientName)}
                                  >
                                    Chat
                                  </button>
                                )}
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
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {}
      {showDetailsModal && selectedAppointment && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Appointment Details</h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => setShowDetailsModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row mb-3">
                  <div className="col-md-6">
                    <strong>Patient:</strong> {selectedAppointment.patientName}
                  </div>
                  <div className="col-md-6">
                    <strong>Patient Phone:</strong>{' '}
                    <a href={`tel:${selectedAppointment.patientPhoneNumber}`}>
                      {selectedAppointment.patientPhoneNumber || 'N/A'}
                    </a>
                  </div>
                </div>
                <div className="row mb-3">
                  <div className="col-md-6">
                    <strong>Status:</strong>{' '}
                    <span className={`badge bg-${selectedAppointment.status === 'Pending' ? 'warning' : 'success'}`}>
                      {selectedAppointment.status}
                    </span>
                  </div>
                  <div className="col-md-6">
                    <strong>Type:</strong> {selectedAppointment.appointmentType}
                  </div>
                </div>
                <div className="row mb-3">
                  <div className="col-md-6">
                    <strong>Date & Time:</strong><br />
                    {new Date(selectedAppointment.appointmentDate).toLocaleString()}
                  </div>
                  <div className="col-md-6">
                    <strong>Type:</strong> {selectedAppointment.appointmentType}
                  </div>
                </div>
                <div className="row mb-3">
                  <div className="col-12">
                    <strong>Consultation Fee:</strong> ${selectedAppointment.consultationFee}
                  </div>
                </div>
                <div className="mb-3">
                  <strong>Patient Notes:</strong>
                  <p className="border p-2 mt-2 bg-light">
                    {selectedAppointment.patientNotes || 'No notes provided'}
                  </p>
                </div>
                <div className="mb-3">
                  <strong>Doctor Notes:</strong>
                  <textarea 
                    className="form-control mt-2" 
                    rows="3"
                    value={doctorNotes}
                    onChange={(e) => setDoctorNotes(e.target.value)}
                    placeholder="Add your notes here..."
                  ></textarea>
                </div>

                {}
                <div className="mb-3">
                  <strong>Patient Medical Records:</strong>
                  {loadingRecords ? (
                    <div className="text-center mt-2">
                      <div className="spinner-border spinner-border-sm" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    </div>
                  ) : medicalRecords.length > 0 ? (
                    <div className="mt-2">
                      <div className="list-group">
                        {medicalRecords.map((record) => (
                          <div key={record.id} className="list-group-item">
                            <div className="d-flex justify-content-between align-items-start">
                              <div className="flex-grow-1">
                                <h6 className="mb-1">
                                  {record.description}
                                  <span className="badge bg-secondary ms-2">{record.category}</span>
                                </h6>
                                <p className="mb-1 small text-muted">
                                  Uploaded: {new Date(record.uploadedAt).toLocaleDateString()}
                                </p>
                                <p className="mb-0 small">
                                  <strong>File:</strong> {record.fileName}
                                </p>
                              </div>
                              <a 
                                href={`http://localhost:5000${record.fileUrl}`}
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="btn btn-sm btn-outline-primary ms-2"
                              >
                                <i className="bi bi-download me-1"></i>
                                View
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p className="text-muted mt-2">No medical records available for this patient.</p>
                  )}
                </div>
              </div>
              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={() => setShowDetailsModal(false)}
                >
                  Close
                </button>
                <button 
                  type="button" 
                  className="btn btn-success"
                  onClick={handleSaveNotes}
                  disabled={savingNotes}
                >
                  {savingNotes ? 'Saving...' : 'Save Notes'}
                </button>
                {selectedAppointment.patientId && (
                  <button 
                    type="button" 
                    className="btn btn-primary"
                    onClick={() => {
                      setShowDetailsModal(false);
                      handleChatWithPatient(selectedAppointment.patientId, selectedAppointment.patientName);
                    }}
                  >
                    Chat with Patient
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorDashboardPage;


