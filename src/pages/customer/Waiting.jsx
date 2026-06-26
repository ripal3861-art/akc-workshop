import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useAntrian } from '../../context/AntrianContext';
import Navbar from '../../components/Navbar';
import Card from '../../components/Card';
import Button from '../../components/Button';

const Waiting = () => {
  const { user } = useAuth();
  const { getCurrentUserAntrian, getAntrianByRoom } = useAntrian();
  const navigate = useNavigate();

  const antrian = getCurrentUserAntrian(user?.id);

  useEffect(() => {
    if (!user || user.type !== 'customer') {
      navigate('/login');
    }

    // Auto redirect when status changes to ready
    if (antrian?.status === 'ready') {
      navigate('/ready');
    }
  }, [user, navigate, antrian]);
  const roomAntrian = antrian ? getAntrianByRoom(antrian.room) : [];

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
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          WAITING
        </motion.h1>

        {/* Antrian Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8"
        >
          <Card>
            <div className="flex items-start gap-4">
              <div className="bg-primary p-4 rounded-xl">
                <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 15.5A3.5 3.5 0 0 1 8.5 12 3.5 3.5 0 0 1 12 8.5a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 1-3.5 3.5m7.43-2.53c.04-.32.07-.64.07-.97 0-.33-.03-.65-.07-.97l2.11-1.63c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.31-.61-.22l-2.49 1c-.52-.39-1.06-.73-1.69-.98l-.37-2.65A.506.506 0 0 0 14 2h-4c-.25 0-.46.18-.5.42l-.37 2.65c-.63.25-1.17.59-1.69.98l-2.49-1c-.22-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64L4.57 11c-.04.32-.07.65-.07.97 0 .33.03.65.07.97l-2.11 1.66c-.19.15-.25.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1.01c.52.4 1.06.74 1.69.99l.37 2.65c.04.24.25.42.5.42h4c.25 0 .46-.18.5-.42l.37-2.65c.63-.26 1.17-.59 1.69-.99l2.49 1.01c.22.08.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.66z"/>
                </svg>
              </div>
              
              <div className="flex-1 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold">Service</p>
                    <p className="text-sm text-gray-600">Room {antrian.room}</p>
                  </div>
                  <div className="bg-danger text-white px-4 py-1 rounded-full">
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

        {/* Kolom Antrean */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <h2 className="mb-4">Kolom Antrean</h2>
            
            <div className="space-y-4">
              {/* Room 1 - Ringan */}
              <div>
                <p className="font-semibold text-primary mb-2">Service Ringan</p>
                <div className="flex gap-2 flex-wrap">
                  {[1, 2, 3, 4, 5].map((num) => {
                    const isActive = roomAntrian.some(
                      (a) => a.room === 1 && a.nomorAntrian === num && a.status === 'waiting'
                    );
                    return (
                      <div
                        key={`ringan-${num}`}
                        className={`w-16 h-16 rounded-lg flex items-center justify-center font-bold ${
                          isActive
                            ? 'bg-danger text-white'
                            : 'bg-gray-200 text-gray-400'
                        }`}
                      >
                        {String(num).padStart(2, '0')}
                        {isActive && (
                          <span className="ml-1">🔴</span>
                        )}
                        {!isActive && (
                          <span className="ml-1">⚫</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Room 2 - Berat */}
              <div>
                <p className="font-semibold text-danger mb-2">Service Berat</p>
                <div className="flex gap-2 flex-wrap">
                  {[1, 2, 3, 4, 5].map((num) => {
                    const isActive = roomAntrian.some(
                      (a) => a.room === 2 && a.nomorAntrian === num && a.status === 'waiting'
                    );
                    return (
                      <div
                        key={`berat-${num}`}
                        className={`w-16 h-16 rounded-lg flex items-center justify-center font-bold ${
                          isActive
                            ? 'bg-danger text-white'
                            : 'bg-gray-200 text-gray-400'
                        }`}
                      >
                        {String(num).padStart(2, '0')}
                        {isActive && (
                          <span className="ml-1">🔴</span>
                        )}
                        {!isActive && (
                          <span className="ml-1">⚫</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Status Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-center"
        >
          <p className="text-gray-600">
            Silakan menunggu, motor Anda sedang dalam proses service...
          </p>
          <Button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="mt-4 inline-flex"
          >
            Ke Dashboard
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default Waiting;
