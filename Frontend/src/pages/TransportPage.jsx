import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { getTransports } from '../services/transportService';
import fileUploadService from '../services/fileUploadService';

const TransportPage = () => {
  const [transports, setTransports] = useState([]);
  const [filteredTransports, setFilteredTransports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [vehicleTypeFilter, setVehicleTypeFilter] = useState('');
  const [wheelchairOnly, setWheelchairOnly] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTransports = async () => {
      try {
        const data = await getTransports();
        setTransports(data);
        setFilteredTransports(data);
      } catch (error) {
        console.error('Failed to fetch transports:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTransports();
  }, []);

  useEffect(() => {
    let filtered = transports;

    if (searchTerm) {
      filtered = filtered.filter(t =>
        t.vehicleType.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.features.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (vehicleTypeFilter) {
      filtered = filtered.filter(t => t.vehicleType === vehicleTypeFilter);
    }

    if (wheelchairOnly) {
      filtered = filtered.filter(t => t.wheelchairAccessible);
    }

    setFilteredTransports(filtered);
  }, [searchTerm, vehicleTypeFilter, wheelchairOnly, transports]);

  const vehicleTypes = [...new Set(transports.map(t => t.vehicleType))];

  const handleBookTransport = (transport) => {
    navigate('/book-transport', { state: { transport } });
  };

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h1 className="mb-4">Arrange Transport</h1>

        {}
        <div className="card mb-4">
          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-4">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search transports..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="col-md-3">
                <select
                  className="form-select"
                  value={vehicleTypeFilter}
                  onChange={(e) => setVehicleTypeFilter(e.target.value)}
                >
                  <option value="">All Vehicle Types</option>
                  {vehicleTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div className="col-md-3">
                <div className="form-check mt-2">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="wheelchairCheck"
                    checked={wheelchairOnly}
                    onChange={(e) => setWheelchairOnly(e.target.checked)}
                  />
                  <label className="form-check-label" htmlFor="wheelchairCheck">
                    Wheelchair Accessible Only
                  </label>
                </div>
              </div>
              <div className="col-md-2">
                <button
                  className="btn btn-outline-secondary w-100"
                  onClick={() => {
                    setSearchTerm('');
                    setVehicleTypeFilter('');
                    setWheelchairOnly(false);
                  }}
                >
                  Clear Filters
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
        ) : filteredTransports.length === 0 ? (
          <div className="alert alert-info">
            No transports found matching your criteria.
          </div>
        ) : (
          <div className="row g-4">
            {filteredTransports.map((transport) => (
              <div key={transport.id} className="col-md-4">
                <div className="card h-100">
                  <img 
                    src={fileUploadService.getImageUrl(transport.imageUrl)} 
                    className="card-img-top" 
                    alt={transport.vehicleType}
                    style={{ height: '200px', objectFit: 'cover' }}
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400'; }}
                  />
                  <div className="card-body">
                    {transport.wheelchairAccessible && (
                      <span className="badge bg-success mb-2">Wheelchair Accessible</span>
                    )}
                    <h5 className="card-title">{transport.vehicleType}</h5>
                    <p className="card-text">{transport.description}</p>
                    <p className="card-text">
                      <small className="text-muted">
                        Capacity: {transport.capacity} passengers<br />
                        {transport.features}
                      </small>
                    </p>
                    <p className="card-text">
                      <strong>${transport.pricePerTrip}</strong> per trip
                    </p>
                    <button 
                      className="btn btn-primary w-100"
                      onClick={() => handleBookTransport(transport)}
                    >
                      Book Transport
                    </button>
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

export default TransportPage;


