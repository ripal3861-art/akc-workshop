import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useAntrian } from '../../context/AntrianContext';
import Navbar from '../../components/Navbar';
import Button from '../../components/Button';
import Modal from '../../components/Modal';
import { TIME_SLOTS } from '../../data/dummy';
import { validatePhone, validatePlat, isSlotAvailable } from '../../utils/helpers';

const RegisterForm = () => {
  const { user } = useAuth();
  const { createAntrian } = useAntrian();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    booking: '',
    room: '',
    nama: user?.nama || '',
    noTelepon: user?.noTelepon || '',
    noPlat: '',
    jenisMotor: ''
  });

  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [error, setError] = useState('');

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleBookingSelect = () => {
    if (selectedDate && selectedTime) {
      // Determine room based on time slot duration
      const timeParts = selectedTime.split('-');
      const duration = parseInt(timeParts[1]) - parseInt(timeParts[0]);
      const room = duration === 1 ? 1 : 2; // 1 hour = Room 1, 2 hours = Room 2
      
      setFormData({
        ...formData,
        booking: `${selectedDate} ${selectedTime}`,
        room: room
      });
      setShowBookingModal(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.booking || !formData.room) {
      setError('Silakan pilih tanggal dan waktu booking');
      return;
    }

    // Check slot availability
    if (!isSlotAvailable(formData.room, formData.booking)) {
      setError('Slot waktu ini sudah terisi. Silakan pilih waktu lain.');
      return;
    }

    if (!formData.nama) {
      setError('Nama harus diisi');
      return;
    }

    if (!formData.noTelepon) {
      setError('Nomor telepon harus diisi');
      return;
    }

    if (!formData.noPlat) {
      setError('Nomor plat harus diisi');
      return;
    }

    if (!formData.jenisMotor) {
      setError('Jenis motor harus diisi');
      return;
    }

    if (!validatePhone(formData.noTelepon)) {
      setError('Format nomor telepon tidak valid (10-13 digit)');
      return;
    }

    if (!validatePlat(formData.noPlat)) {
      setError('Format nomor plat tidak valid (contoh: B1234TAH)');
      return;
    }

    // Create antrian
    const antrianData = {
      userId: user.id,
      ...formData,
      status: 'register'
    };

    const antrian = createAntrian(antrianData);
    
    // Navigate to waiting
    setTimeout(() => {
      navigate('/waiting');
    }, 500);
  };

  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  return (
    <div className="min-h-screen bg-bgLight">
      <Navbar title="Service AKC Workshop" showMenu={true} />

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-primary mb-6 hover:underline"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Kembali
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="mb-8 text-center">REGISTER</h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Booking */}
            <div
              onClick={() => setShowBookingModal(true)}
              className="bg-white rounded-full px-6 py-4 flex items-center justify-between cursor-pointer hover:shadow-lg transition-all"
            >
              <span className="text-gray-600">
                {formData.booking || 'Pilih Booking'}
              </span>
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>

            {/* Nama */}
            <input
              type="text"
              value={formData.nama}
              onChange={(e) => handleChange('nama', e.target.value)}
              placeholder="Nama"
              className="input-field"
            />

            {/* No Telepon */}
            <input
              type="tel"
              value={formData.noTelepon}
              onChange={(e) => handleChange('noTelepon', e.target.value)}
              placeholder="No. Telepon"
              className="input-field"
            />

            {/* No Plat */}
            <input
              type="text"
              value={formData.noPlat}
              onChange={(e) => handleChange('noPlat', e.target.value.toUpperCase())}
              placeholder="No. Plat (contoh: B1234TAH)"
              className="input-field"
            />

            {/* Jenis Motor */}
            <input
              type="text"
              value={formData.jenisMotor}
              onChange={(e) => handleChange('jenisMotor', e.target.value)}
              placeholder="Jenis Motor"
              className="input-field"
            />

            {/* Error Message */}
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <Button type="submit" className="w-full mt-6">
              DAFTAR
            </Button>
          </form>
        </motion.div>
      </div>

      {/* Booking Modal */}
      <Modal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        title="Pilih Booking"
        size="lg"
      >
        <div className="space-y-6">
          {/* Date Picker */}
          <div>
            <label className="block text-sm font-semibold mb-2">Pilih Tanggal</label>
            <input
              type="date"
              min={getTodayDate()}
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-4 py-3 border-2 border-borderGray rounded-lg focus:outline-none focus:border-primary"
            />
          </div>

          {/* Room 1 - Service Ringan */}
          <div>
            <h3 className="font-semibold mb-3 text-primary">Room 1 - Service Ringan</h3>
            <div className="grid grid-cols-3 gap-2">
              {TIME_SLOTS.room1.map((time) => {
                const booking = `${selectedDate} ${time}`;
                const isBooked = selectedDate && !isSlotAvailable(1, booking);
                return (
                  <button
                    key={time}
                    type="button"
                    onClick={() => !isBooked && setSelectedTime(time)}
                    disabled={isBooked}
                    className={`py-2 px-4 rounded-lg border-2 transition-all ${
                      isBooked
                        ? 'bg-gray-200 text-gray-400 border-gray-300 cursor-not-allowed'
                        : selectedTime === time
                        ? 'bg-primary text-white border-primary'
                        : 'bg-white border-borderGray hover:border-primary'
                    }`}
                  >
                    {time.replace('-', ' - ')}
                    {isBooked && <span className="ml-1">🔒</span>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Room 2 - Service Berat */}
          <div>
            <h3 className="font-semibold mb-3 text-danger">Room 2 - Service Berat</h3>
            <div className="grid grid-cols-3 gap-2">
              {TIME_SLOTS.room2.map((time) => {
                const booking = `${selectedDate} ${time}`;
                const isBooked = selectedDate && !isSlotAvailable(2, booking);
                return (
                  <button
                    key={time}
                    type="button"
                    onClick={() => !isBooked && setSelectedTime(time)}
                    disabled={isBooked}
                    className={`py-2 px-4 rounded-lg border-2 transition-all ${
                      isBooked
                        ? 'bg-gray-200 text-gray-400 border-gray-300 cursor-not-allowed'
                        : selectedTime === time
                        ? 'bg-danger text-white border-danger'
                        : 'bg-white border-borderGray hover:border-danger'
                    }`}
                  >
                    {time.replace('-', ' - ')}
                    {isBooked && <span className="ml-1">🔒</span>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Simpan Button */}
          <Button
            onClick={handleBookingSelect}
            disabled={!selectedDate || !selectedTime}
            className="w-full"
          >
            SIMPAN
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default RegisterForm;
