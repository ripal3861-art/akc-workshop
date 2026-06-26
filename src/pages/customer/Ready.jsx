import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useAntrian } from '../../context/AntrianContext';
import Navbar from '../../components/Navbar';
import Card from '../../components/Card';
import Button from '../../components/Button';

const Ready = () => {
  const { user } = useAuth();
  const { getCurrentUserAntrian, updateAntrianStatus } = useAntrian();
  const navigate = useNavigate();

  const antrian = getCurrentUserAntrian(user?.id);

  useEffect(() => {
    if (!user || user.type !== 'customer') {
      navigate('/login');
    }

    // Auto redirect to payment after 2 seconds
    if (antrian?.status === 'ready') {
      const timer = setTimeout(() => {
        updateAntrianStatus(antrian.id, 'payment');
        navigate('/payment');
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [user, navigate, antrian, updateAntrianStatus]);

  if (!antrian) {
    return (
      <div className="min-h-screen bg-bgLight">
        <Navbar title="Service AKC Workshop" showMenu={true} />
        <div className="container mx-auto px-4 py-8">
          <Card className="text-center">
            <p>Tidak ada antrian aktif</p>
            <button
              onClick={() => navigate('/dashboard')}
              className="mt-4 text-primary hover:underline"
            >
              Kembali ke Dashboard
            </button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bgLight">
      <Navbar title="Service AKC Workshop" showMenu={true} />

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <motion.h1
          className="text-center mb-8 text-success"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          READY
        </motion.h1>

        {/* Success Animation */}
        <motion.div
          className="flex justify-center mb-8"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.5 }}
        >
          <div className="bg-success rounded-full p-8">
            <svg className="w-24 h-24 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </motion.div>

        {/* Antrian Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <Card>
            <div className="flex items-start gap-4">
              <div className="bg-success p-4 rounded-xl">
                <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 15.5A3.5 3.5 0 0 1 8.5 12 3.5 3.5 0 0 1 12 8.5a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 1-3.5 3.5m7.43-2.53c.04-.32.07-.64.07-.97 0-.33-.03-.65-.07-.97l2.11-1.63c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.31-.61-.22l-2.49 1c-.52-.39-1.06-.73-1.69-.98l-.37-2.65A.506.506 0 0 0 14 2h-4c-.25 0-.46.18-.5.42l-.37 2.65c-.63.25-1.17.59-1.69.98l-2.49-1c-.22-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64L4.57 11c-.04.32-.07.65-.07.97 0 .33.03.65.07.97l-2.11 1.66c-.19.15-.25.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1.01c.52.4 1.06.74 1.69.99l.37 2.65c.04.24.25.42.5.42h4c.25 0 .46-.18.5-.42l.37-2.65c.63-.26 1.17-.59 1.69-.99l2.49 1.01c.22.08.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.66z"/>
                </svg>
              </div>
              
              <div className="flex-1 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold">Service Selesai</p>
                    <p className="text-sm text-gray-600">Room {antrian.room}</p>
                  </div>
                  <div className="bg-success text-white px-4 py-1 rounded-full">
                    <p className="font-bold">Antrian {antrian.nomorAntrian}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div>
                    <p className="text-sm text-gray-600">Tanggal</p>
                    <p className="font-semibold">{antrian.booking?.split(' ')[0]}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Jam</p>
                    <p className="font-semibold">{antrian.booking?.split(' ')[1]?.replace('-', ' - ')}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Nama</p>
                    <p className="font-semibold">{antrian.nama}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">No. Plat</p>
                    <p className="font-semibold">{antrian.noPlat}</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Info Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="text-center bg-success/10 border-2 border-success">
            <p className="text-success font-semibold text-lg">
              Motor Anda sudah selesai di-service!
            </p>
            <p className="text-gray-600 mt-2">
              Silakan lanjutkan ke pembayaran...
            </p>
          </Card>
        </motion.div>

        {/* Auto redirect info */}
        <motion.p
          className="text-center text-gray-500 text-sm mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Anda akan diarahkan ke halaman pembayaran dalam beberapa detik...
        </motion.p>
      </div>
    </div>
  );
};

export default Ready;
