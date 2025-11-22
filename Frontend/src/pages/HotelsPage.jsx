import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { searchHotels } from '../services/hotelService';
import fileUploadService from '../services/fileUploadService';

const HotelsPage = () => {
  const [hotels, setHotels] = useState([]);
  const [filters, setFilters] = useState({ city: '', wheelchairAccessible: false });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    handleSearch();
  }, []);

  const handleSearch = async () => {
    setLoading(true);
    try {
      const params = {
        city: filters.city || undefined,
        wheelchairAccessible: filters.wheelchairAccessible || undefined
      };
      const data = await searchHotels(params);
      setHotels(data);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFilters({ ...filters, [name]: type === 'checkbox' ? checked : value });
  };

  const handleBookHotel = (hotel) => {
    navigate('/book-hotel', { state: { hotel } });
  };

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h1 className="mb-4">Find Accommodation</h1>

        <div className="card mb-4">
          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control"
                  name="city"
                  placeholder="City"
                  value={filters.city}
                  onChange={handleFilterChange}
                />
              </div>
              <div className="col-md-6">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    name="wheelchairAccessible"
                    id="wheelchairAccessible"
                    checked={filters.wheelchairAccessible}
                    onChange={handleFilterChange}
                  />
                  <label className="form-check-label" htmlFor="wheelchairAccessible">
                    Wheelchair Accessible Only
                  </label>
                </div>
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
            {hotels.map((hotel) => (
              <div key={hotel.id} className="col-md-6">
                <div className="card h-100">
                  <div className="row g-0">
                    <div className="col-md-5">
                      <img 
                        src={fileUploadService.getImageUrl(hotel.imageUrl)} 
                        className="img-fluid rounded-start h-100 w-100" 
                        alt={hotel.name}
                        style={{ objectFit: 'cover', minHeight: '250px' }}
                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400'; }}
                      />
                    </div>
                    <div className="col-md-7">
                      <div className="card-body">
                        {hotel.wheelchairAccessible && (
                          <span className="badge bg-success mb-2">Accessibility Friendly</span>
                        )}
                        <h5 className="card-title">{hotel.name}</h5>
                        <p className="card-text">
                          {hotel.address}, {hotel.city}<br />
                          Rating: {hotel.rating}/5.0
                        </p>
                        <p className="card-text">{hotel.description}</p>
                        <div className="mb-2">
                          <small className="text-muted">
                            {hotel.wheelchairAccessible && '✓ Wheelchair Access | '}
                            {hotel.rollInShower && '✓ Roll-in Shower | '}
                            {hotel.elevatorAccess && '✓ Elevator | '}
                            {hotel.grabBars && '✓ Grab Bars'}
                          </small>
                        </div>
                        <p className="card-text">
                          <strong>${hotel.pricePerNight}</strong> per night
                        </p>
                        <button 
                          className="btn btn-primary w-100"
                          onClick={() => handleBookHotel(hotel)}
                        >
                          Book Hotel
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

export default HotelsPage;


