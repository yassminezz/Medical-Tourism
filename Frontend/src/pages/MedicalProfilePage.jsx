import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { getMedicalProfile, saveMedicalProfile } from '../services/medicalProfileService';

const MedicalProfilePage = () => {
  const [profile, setProfile] = useState({
    medicalConditions: '',
    accessibilityNeeds: '',
    treatmentHistory: '',
    consentGiven: false
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getMedicalProfile();
        setProfile(data);
      } catch (error) {
        if (error.response?.status !== 404) {
          console.error('Failed to fetch profile:', error);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProfile({ ...profile, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!profile.consentGiven) {
      setError('You must provide consent to save your medical profile');
      return;
    }

    setError('');
    setSaving(true);

    try {
      await saveMedicalProfile(profile);
      setSuccess('Profile saved successfully!');
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (err) {
      setError('Failed to save profile');
    } finally {
      setSaving(false);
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
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card">
              <div className="card-body p-4">
                <h2 className="mb-4">My Medical Profile</h2>

                <div className="alert alert-info">
                  <strong>Privacy Notice:</strong> This information is used solely to personalize your recommendations and is not a substitute for professional medical advice.
                </div>

                {error && <div className="alert alert-danger">{error}</div>}
                {success && <div className="alert alert-success">{success}</div>}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Medical Conditions</label>
                    <input
                      type="text"
                      className="form-control"
                      name="medicalConditions"
                      value={profile.medicalConditions}
                      onChange={handleChange}
                      placeholder="e.g., Atrial Fibrillation"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Accessibility Needs</label>
                    <input
                      type="text"
                      className="form-control"
                      name="accessibilityNeeds"
                      value={profile.accessibilityNeeds}
                      onChange={handleChange}
                      placeholder="e.g., Wheelchair access required"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Treatment History</label>
                    <textarea
                      className="form-control"
                      name="treatmentHistory"
                      value={profile.treatmentHistory}
                      onChange={handleChange}
                      rows="3"
                      placeholder="Brief history of your treatment"
                    ></textarea>
                  </div>

                  <div className="mb-3 form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="consentGiven"
                      name="consentGiven"
                      checked={profile.consentGiven}
                      onChange={handleChange}
                    />
                    <label className="form-check-label" htmlFor="consentGiven">
                      I consent to using this data for personalized recommendations on the platform and understand it is not a substitute for professional medical advice.
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={saving}
                  >
                    {saving ? 'Saving...' : 'Save Profile'}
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

export default MedicalProfilePage;


