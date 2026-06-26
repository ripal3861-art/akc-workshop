import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { AntrianProvider } from './context/AntrianContext'

// Auth Pages
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'

// Customer Pages
import DashboardCustomer from './pages/customer/DashboardCustomer'
import RegisterForm from './pages/customer/RegisterForm'
import Waiting from './pages/customer/Waiting'
import Ready from './pages/customer/Ready'
import Payment from './pages/customer/Payment'
import Profile from './pages/customer/Profile'
import Riwayat from './pages/customer/Riwayat'

// Admin Pages
import DashboardAdmin from './pages/admin/DashboardAdmin'
import TerimaKelola from './pages/admin/TerimaKelola'
import InputSparepart from './pages/admin/InputSparepart'
import MotorReady from './pages/admin/MotorReady'
import DataCustomer from './pages/admin/DataCustomer'

// Info Pages
import Bantuan from './pages/info/Bantuan'
import Kebijakan from './pages/info/Kebijakan'
import Ketentuan from './pages/info/Ketentuan'
import LayananService from './pages/info/LayananService'

function App() {
  return (
    <Router>
      <AuthProvider>
        <AntrianProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />

            {/* Customer Routes */}
            <Route path="/dashboard" element={<DashboardCustomer />} />
            <Route path="/register-form" element={<RegisterForm />} />
            <Route path="/waiting" element={<Waiting />} />
            <Route path="/ready" element={<Ready />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/riwayat" element={<Riwayat />} />

            {/* Admin Routes */}
            <Route path="/admin" element={<DashboardAdmin />} />
            <Route path="/admin/terima-kelola" element={<TerimaKelola />} />
            <Route path="/admin/input-sparepart" element={<InputSparepart />} />
            <Route path="/admin/motor-ready" element={<MotorReady />} />
            <Route path="/admin/data-customer" element={<DataCustomer />} />

            {/* Info Routes */}
            <Route path="/bantuan" element={<Bantuan />} />
            <Route path="/kebijakan" element={<Kebijakan />} />
            <Route path="/ketentuan" element={<Ketentuan />} />
            <Route path="/layanan" element={<LayananService />} />

            {/* Default Route */}
            <Route path="/" element={<Navigate to="/login" replace />} />
          </Routes>
        </AntrianProvider>
      </AuthProvider>
    </Router>
  )
}

export default App
