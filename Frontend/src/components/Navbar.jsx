import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import fileUploadService from '../services/fileUploadService';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/dashboard" style={{ color: '#2B6CB0' }}>
          <i className="fas fa-heartbeat" style={{ fontSize: '1.5rem' }}></i>
          <span>NileCare</span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          onClick={toggleMenu}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item">
              <Link className="nav-link" to="/dashboard" onClick={closeMenu}>Dashboard</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/doctors" onClick={closeMenu}>Find Doctors</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/hotels" onClick={closeMenu}>Hotels</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/transport" onClick={closeMenu}>Transport</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/profile" onClick={closeMenu}>Medical Profile</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/medical-records" onClick={closeMenu}>Records</Link>
            </li>
            <li className="nav-item d-flex align-items-center mt-2 mt-lg-0 ms-lg-3">
              <Link to="/account" onClick={closeMenu} className="text-decoration-none">
                <img 
                  src={fileUploadService.getImageUrl(user?.profilePicture)} 
                  alt="Profile" 
                  className="rounded-circle me-2"
                  style={{ width: '32px', height: '32px', objectFit: 'cover' }}
                  onError={(e) => { e.target.src = 'https://avatar.iran.liara.run/public/10'; }}
                />
                <span className="text-muted small">{user?.firstName} {user?.lastName}</span>
              </Link>
            </li>
            <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
              <button className="btn btn-outline-primary btn-sm" onClick={handleLogout}>
                <i className="fas fa-sign-out-alt me-1"></i> Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;


