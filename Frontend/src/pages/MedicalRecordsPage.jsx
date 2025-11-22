import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { getMedicalRecords, uploadMedicalRecord, deleteMedicalRecord } from '../services/medicalRecordService';

const MedicalRecordsPage = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [file, setFile] = useState(null);
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Lab Results');
  const [filterCategory, setFilterCategory] = useState("All");


  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    try {
      const data = await getMedicalRecords();
      setRecords(data);
    } catch (error) {
      console.error('Failed to fetch records:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    setUploading(true);
    try {
      await uploadMedicalRecord(file, description, category);
      setFile(null);
      setDescription('');
      setCategory('Lab Results');
      fetchRecords();
      alert('File uploaded successfully!');
    } catch (error) {
      alert('Failed to upload file');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return;

    try {
      await deleteMedicalRecord(id);
      fetchRecords();
    } catch (error) {
      alert('Failed to delete record');
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };
const filteredRecords =
  filterCategory === "All"
    ? records
    : records.filter((r) => r.category === filterCategory);

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h2 className="mb-4">Medical Records</h2>

        <div className="row">
          <div className="col-md-4">
            <div className="card mb-4">
              <div className="card-header">
                <h5 className="mb-0">Upload New Record</h5>
              </div>
              <div className="card-body">
                <form onSubmit={handleUpload}>
                  <div className="mb-3">
                    <label className="form-label">File</label>
                    <input
                      type="file"
                      className="form-control"
                      onChange={handleFileChange}
                      accept=".pdf,.jpg,.jpeg,.png"
                      required
                    />
                    <small className="form-text text-muted">
                      Accepted: PDF, JPG, PNG (Max 10MB)
                    </small>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Category</label>
                    <select
                      className="form-select"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                    >
                      <option value="Lab Results">Lab Results</option>
                      <option value="X-Ray">X-Ray</option>
                      <option value="MRI/CT Scan">MRI/CT Scan</option>
                      <option value="Prescription">Prescription</option>
                      <option value="Report">Medical Report</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Description <span className="text-danger">*</span></label>
                    <textarea
                      className="form-control"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows="2"
                      placeholder="Brief description..."
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-100"
                    disabled={uploading || !file || !description.trim()}
                  >
                    {uploading ? 'Uploading...' : 'Upload'}
                  </button>
                </form>
              </div>
            </div>
          </div>

          <div className="col-md-8">
            <div className="card">
              <div className="card-header">
                <h5 className="mb-0">My Records</h5>
              </div>
              <div className="card-body">
                {loading ? (
                  <div className="text-center">
                    <div className="spinner-border" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                  </div>
                ) : records.length === 0 ? (
                  <p className="text-muted">No medical records uploaded yet</p>
                ) : (
                  
                  <div className="table-responsive">
                  <div className="mb-3">
                    <label className="form-label">Filter By Category</label>
                    <select
                      className="form-select w-50"
                      value={filterCategory}
                      onChange={(e) => setFilterCategory(e.target.value)}
                    >
                      <option value="All">All</option>
                      <option value="Lab Results">Lab Results</option>
                      <option value="X-Ray">X-Ray</option>
                      <option value="MRI/CT Scan">MRI/CT Scan</option>
                      <option value="Prescription">Prescription</option>
                      <option value="Report">Medical Report</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                    <table className="table">
                      <thead>
                        <tr>
                          <th>Category</th>
                          <th>Uploaded</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                      {filteredRecords.map((record) => (
    <tr key={record.id}>
      <td>
        <span className="badge bg-info">{record.category}</span>
      </td>
      <td>{new Date(record.uploadedAt).toLocaleDateString()}</td>
      <td>
        <a
          href={`http://localhost:5000${record.fileUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-sm btn-primary me-1"
        >
          View
        </a>
        <button
          className="btn btn-sm btn-danger"
          onClick={() => handleDelete(record.id)}
        >
          Delete
        </button>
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
    </>
  );
};

export default MedicalRecordsPage;


