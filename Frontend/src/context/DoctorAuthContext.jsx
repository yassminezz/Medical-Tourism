import { createContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';

export const DoctorAuthContext = createContext();

export const DoctorAuthProvider = ({ children }) => {
  const [doctor, setDoctor] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem('doctorToken');
    const storedDoctor = localStorage.getItem('doctor');
    
    if (storedToken) {
      try {
        const decoded = jwtDecode(storedToken);
        if (decoded.exp * 1000 > Date.now()) {
          setToken(storedToken);

          if (storedDoctor) {
            const doctorData = JSON.parse(storedDoctor);
            setDoctor(doctorData);
          } else {

            setDoctor({
              id: decoded['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'],
              email: decoded['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'],
              name: decoded['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'],
              role: decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role']
            });
          }
        } else {
          localStorage.removeItem('doctorToken');
          localStorage.removeItem('doctor');
        }
      } catch (error) {
        localStorage.removeItem('doctorToken');
        localStorage.removeItem('doctor');
      }
    }
    setIsLoading(false);
  }, []);

  const login = (doctorData) => {
    const doctor = {
      id: doctorData.id,
      email: doctorData.email,
      name: `Dr. ${doctorData.firstName} ${doctorData.lastName}`,
      firstName: doctorData.firstName,
      lastName: doctorData.lastName,
      specialty: doctorData.specialty,
      hospital: doctorData.hospital,
      imageUrl: doctorData.imageUrl || 'https://avatar.iran.liara.run/public/10'
    };
    
    setDoctor(doctor);
    setToken(doctorData.token);
    localStorage.setItem('doctorToken', doctorData.token);
    localStorage.setItem('doctor', JSON.stringify(doctor));
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const logout = () => {
    setDoctor(null);
    setToken(null);
    localStorage.removeItem('doctorToken');
    localStorage.removeItem('doctor');
  };

  return (
    <DoctorAuthContext.Provider value={{ doctor, token, isLoading, login, logout }}>
      {children}
    </DoctorAuthContext.Provider>
  );
};


