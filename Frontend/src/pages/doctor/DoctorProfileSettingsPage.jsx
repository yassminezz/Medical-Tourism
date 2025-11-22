import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DoctorNavbar from '../../components/DoctorNavbar';
import api from '../../services/api';

function DoctorProfileSettingsPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    imageUrl: '',
    specialty: '',
    hospital: '',
    bio: '',
    consultationFee: 0,
    languages: '',
    specialtyTags: '',
    education: '',
    experience: '',
    availableFrom: '',
    availableTo: ''
  });

  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await api.get('/doctor/profile', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('doctorToken')}`
        }
      });
      const data = response.data;
      setFormData({
        firstName: data.firstName || '',
        lastName: data.lastName || '',
        phoneNumber: data.phoneNumber || '',
        imageUrl: data.imageUrl || '',
        specialty: data.specialty || '',
        hospital: data.hospital || '',
        bio: data.bio || '',
        consultationFee: data.consultationFee || 0,
        languages: data.languages || '',
        specialtyTags: data.specialtyTags || '',
        education: data.education || '',
        experience: data.experience || '',
        availableFrom: data.availableFrom || '',
        availableTo: data.availableTo || ''
      });
      setImagePreview(data.imageUrl || 'https://avatar.iran.liara.run/public/10');
    } catch (err) {
      console.error('Failed to load profile:', err);
      setError('Failed to load profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) : value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setFormData(prev => ({ ...prev, imageUrl: base64String }));
        setImagePreview(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const requiredFields = [
      'firstName', 'lastName', 'phoneNumber', 'specialty', 
      'hospital', 'bio', 'languages', 'specialtyTags'
    ];
    
    for (const field of requiredFields) {
      if (!formData[field]) {
        setError(`${field.replace(/([A-Z])/g, ' $1').trim()} is required.`);
        return;
      }
    }

    try {
      setSaving(true);
      await api.put('/doctor/profile', formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('doctorToken')}`
        }
      });
      setSuccess('Profile updated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Failed to update profile:', err);
      setError(err.response?.data?.message || 'Failed to update profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAccount = async () => {
    try {
      setDeleting(true);
      await api.delete('/doctor/profile', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('doctorToken')}`
        }
      });
      localStorage.removeItem('doctorToken');
      localStorage.removeItem('doctor');
      navigate('/doctor/login');
    } catch (err) {
      console.error('Failed to delete account:', err);
      setError('Failed to delete account. Please try again.');
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <>
        <DoctorNavbar />
        <div className="container mt-5">
          <div className="text-center">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <DoctorNavbar />
      <div className="container mt-4">
        <div className="row justify-content-center">
          <div className="col-md-10 col-lg-8">
            <div className="card shadow">
              <div className="card-header bg-success text-white">
                <h4 className="mb-0">Doctor Profile Settings</h4>
              </div>
              <div className="card-body">
                {error && (
                  <div className="alert alert-danger alert-dismissible fade show" role="alert">
                    {error}
                    <button type="button" className="btn-close" onClick={() => setError('')}></button>
                  </div>
                )}
                {success && (
                  <div className="alert alert-success alert-dismissible fade show" role="alert">
                    {success}
                    <button type="button" className="btn-close" onClick={() => setSuccess('')}></button>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="text-center mb-4">
                    <img
                      src={imagePreview}
                      alt="Profile"
                      className="rounded-circle"
                      style={{ width: '150px', height: '150px', objectFit: 'cover' }}
                      onError={(e) => e.target.src = 'https://avatar.iran.liara.run/public/10'}
                    />
                    <div className="mt-3">
                      <label htmlFor="profilePictureInput" className="btn btn-outline-success btn-sm">
                        Change Picture
                      </label>
                      <input
                        type="file"
                        id="profilePictureInput"
                        accept="image/*"
                        onChange={handleImageChange}
                        style={{ display: 'none' }}
                      />
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="firstName" className="form-label">
                        First Name <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label htmlFor="lastName" className="form-label">
                        Last Name <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="phoneNumber" className="form-label">
                      Phone Number <span className="text-danger">*</span>
                    </label>
                    <input
                      type="tel"
                      className="form-control"
                      id="phoneNumber"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="specialty" className="form-label">
                        Specialty <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="specialty"
                        name="specialty"
                        value={formData.specialty}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label htmlFor="hospital" className="form-label">
                        Hospital <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="hospital"
                        name="hospital"
                        value={formData.hospital}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="bio" className="form-label">
                      Bio <span className="text-danger">*</span>
                    </label>
                    <textarea
                      className="form-control"
                      id="bio"
                      name="bio"
                      rows="4"
                      value={formData.bio}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="consultationFee" className="form-label">
                        Consultation Fee ($)
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        id="consultationFee"
                        name="consultationFee"
                        value={formData.consultationFee}
                        onChange={handleChange}
                        min="0"
                        step="0.01"
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label htmlFor="languages" className="form-label">
                        Languages <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="languages"
                        name="languages"
                        value={formData.languages}
                        onChange={handleChange}
                        placeholder="e.g., English, Arabic, French"
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="specialtyTags" className="form-label">
                      Specialty Tags <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="specialtyTags"
                      name="specialtyTags"
                      value={formData.specialtyTags}
                      onChange={handleChange}
                      placeholder="e.g., Cardiology, Heart Surgery, Preventive Care"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="education" className="form-label">
                      Education
                    </label>
                    <textarea
                      className="form-control"
                      id="education"
                      name="education"
                      rows="2"
                      value={formData.education}
                      onChange={handleChange}
                      placeholder="Medical degrees, certifications"
                    ></textarea>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="experience" className="form-label">
                      Experience
                    </label>
                    <textarea
                      className="form-control"
                      id="experience"
                      name="experience"
                      rows="2"
                      value={formData.experience}
                      onChange={handleChange}
                      placeholder="Years of practice, previous positions"
                    ></textarea>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="availableFrom" className="form-label">
                        Available From (Time)
                      </label>
                      <input
                        type="time"
                        className="form-control"
                        id="availableFrom"
                        name="availableFrom"
                        value={formData.availableFrom}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label htmlFor="availableTo" className="form-label">
                        Available To (Time)
                      </label>
                      <input
                        type="time"
                        className="form-control"
                        id="availableTo"
                        name="availableTo"
                        value={formData.availableTo}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="d-grid gap-2">
                    <button
                      type="submit"
                      className="btn btn-success"
                      disabled={saving}
                    >
                      {saving ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Saving...
                        </>
                      ) : 'Save Changes'}
                    </button>

                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => navigate('/doctor/dashboard')}
                    >
                      Cancel
                    </button>
                  </div>
                </form>

                <hr className="my-4" />

                <div className="danger-zone">
                  <h5 className="text-danger mb-3">Danger Zone</h5>
                  {!showDeleteConfirm ? (
                    <button
                      type="button"
                      className="btn btn-outline-danger"
                      onClick={() => setShowDeleteConfirm(true)}
                    >
                      Delete Account
                    </button>
                  ) : (
                    <div className="alert alert-warning">
                      <p className="mb-2">
                        <strong>Are you sure?</strong> This action cannot be undone.
                        All your data including appointments and patient records will be permanently deleted.
                      </p>
                      <div className="d-flex gap-2">
                        <button
                          type="button"
                          className="btn btn-danger"
                          onClick={handleDeleteAccount}
                          disabled={deleting}
                        >
                          {deleting ? 'Deleting...' : 'Yes, Delete My Account'}
                        </button>
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={() => setShowDeleteConfirm(false)}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default DoctorProfileSettingsPage;

