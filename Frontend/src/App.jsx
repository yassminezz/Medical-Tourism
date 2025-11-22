import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DoctorAuthProvider } from './context/DoctorAuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import DoctorProtectedRoute from './components/DoctorProtectedRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import MedicalProfilePage from './pages/MedicalProfilePage';
import DoctorsPage from './pages/DoctorsPage';
import HotelsPage from './pages/HotelsPage';
import TransportPage from './pages/TransportPage';
import BookAppointmentPage from './pages/BookAppointmentPage';
import BookHotelPage from './pages/BookHotelPage';
import BookTransportPage from './pages/BookTransportPage';
import ChatPage from './pages/ChatPage';
import MedicalRecordsPage from './pages/MedicalRecordsPage';
import ProfileSettingsPage from './pages/ProfileSettingsPage';
import AccountPage from './pages/AccountPage';
import DoctorLoginPage from './pages/doctor/DoctorLoginPage';
import DoctorRegisterPage from './pages/doctor/DoctorRegisterPage';
import DoctorDashboardPage from './pages/doctor/DoctorDashboardPage';
import DoctorProfileSettingsPage from './pages/doctor/DoctorProfileSettingsPage';

function App() {
  return (
    <AuthProvider>
      <DoctorAuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            
            <Route path="/doctor/login" element={<DoctorLoginPage />} />
            <Route path="/doctor/register" element={<DoctorRegisterPage />} />
            <Route
              path="/doctor/dashboard"
              element={
                <DoctorProtectedRoute>
                  <DoctorDashboardPage />
                </DoctorProtectedRoute>
              }
            />
            <Route
              path="/doctor/profile-settings"
              element={
                <DoctorProtectedRoute>
                  <DoctorProfileSettingsPage />
                </DoctorProtectedRoute>
              }
            />
            <Route
              path="/doctor/chat/:userId"
              element={
                <DoctorProtectedRoute>
                  <ChatPage />
                </DoctorProtectedRoute>
              }
            />
            <Route
              path="/doctor/chat"
              element={
                <DoctorProtectedRoute>
                  <ChatPage />
                </DoctorProtectedRoute>
              }
            />
            
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <MedicalProfilePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/account"
              element={
                <ProtectedRoute>
                  <AccountPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile-settings"
              element={
                <ProtectedRoute>
                  <ProfileSettingsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/doctors"
              element={
                <ProtectedRoute>
                  <DoctorsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/hotels"
              element={
                <ProtectedRoute>
                  <HotelsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/transport"
              element={
                <ProtectedRoute>
                  <TransportPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/book-appointment"
              element={
                <ProtectedRoute>
                  <BookAppointmentPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/book-hotel"
              element={
                <ProtectedRoute>
                  <BookHotelPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/book-transport"
              element={
                <ProtectedRoute>
                  <BookTransportPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/chat/:userId"
              element={
                <ProtectedRoute>
                  <ChatPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/chat"
              element={
                <ProtectedRoute>
                  <ChatPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/medical-records"
              element={
                <ProtectedRoute>
                  <MedicalRecordsPage />
                </ProtectedRoute>
              }
            />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </BrowserRouter>
      </DoctorAuthProvider>
    </AuthProvider>
  );
}

export default App;

