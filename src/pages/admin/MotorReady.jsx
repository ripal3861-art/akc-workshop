import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useAntrian } from '../../context/AntrianContext';
import Navbar from '../../components/Navbar';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Modal from '../../components/Modal';
import { formatRupiah } from '../../utils/helpers';

const MotorReady = () => {
  const { user } = useAuth();
  const { antrianList, updateAntrianStatus } = useAntrian();
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedAntrian, setSelectedAntrian] = useState(null);

  useEffect(() => {
    if (!user || user.type !== 'admin') {
      navigate('/login');
    }
  }, [user, navigate]);

  const waitingAntrianList = antrianList.filter(a => a.status === 'waiting' && a.spareparts && a.spareparts.length >= 0);

  const handleConfirm = (antrian) => {
    setSelectedAntrian(antrian);
    setShowConfirm(true);
  };

  const handleReady = () => {
    if (selectedAntrian) {
      updateAntrianStatus(selectedAntrian.id, 'ready');
      setShowConfirm(false);
      setSelectedAntrian(null);
    }
  };

  return (
    <div className="min-h-screen bg-bgLight">
      <Navbar title="Motor Ready" />

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <button
          onClick={() => navigate('/admin')}
          className="flex items-center gap-2 text-primary mb-6 hover:underline"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Kembali
        </button>

        <motion.h1
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          MOTOR READY
        </motion.h1>

        {waitingAntrianList.length === 0 ? (
          <Card className="text-center">
            <p className="text-gray-600">Tidak ada motor yang siap dikonfirmasi</p>
          </Card>
        ) : (
          <div className="space-y-6">
            {waitingAntrianList.map((antrian, index) => (
              <motion.div
                key={antrian.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <div className="flex items-start gap-6">
                    <div className="bg-warning p-4 rounded-xl">
                      <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 15.5A3.5 3.5 0 0 1 8.5 12 3.5 3.5 0 0 1 12 8.5a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 1-3.5 3.5m7.43-2.53c.04-.32.07-.64.07-.97 0-.33-.03-.65-.07-.97l2.11-1.63c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.31-.61-.22l-2.49 1c-.52-.39-1.06-.73-1.69-.98l-.37-2.65A.506.506 0 0 0 14 2h-4c-.25 0-.46.18-.5.42l-.37 2.65c-.63.25-1.17.59-1.69.98l-2.49-1c-.22-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64L4.57 11c-.04.32-.07.65-.07.97 0 .33.03.65.07.97l-2.11 1.66c-.19.15-.25.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1.01c.52.4 1.06.74 1.69.99l.37 2.65c.04.24.25.42.5.42h4c.25 0 .46-.18.5-.42l.37-2.65c.63-.26 1.17-.59 1.69-.99l2.49 1.01c.22.08.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.66z"/>
                      </svg>
                    </div>

                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-bold text-lg">{antrian.nama}</h3>
                          <p className="text-sm text-gray-600">
                            {antrian.noPlat} • {antrian.jenisMotor} • Room {antrian.room}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">Total Biaya</p>
                          <p className="text-2xl font-bold text-primary">{formatRupiah(antrian.totalBiaya)}</p>
                        </div>
                      </div>

                      {/* Sparepart List */}
                      {antrian.spareparts && antrian.spareparts.length > 0 && (
                        <div className="bg-gray-50 rounded-lg p-4 mb-4">
                          <p className="font-semibold text-sm mb-2">Sparepart yang digunakan:</p>
                          <ul className="space-y-1">
                            {antrian.spareparts.map((sp, idx) => (
                              <li key={idx} className="text-sm flex justify-between">
                                <span>{sp.nama}</span>
                                <span className="font-semibold text-primary">{formatRupiah(sp.harga)}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="flex justify-between items-center">
                        <div className="bg-warning/20 text-warning px-4 py-2 rounded-full">
                          <p className="font-bold">Antrian {antrian.nomorAntrian}</p>
                        </div>
                        
                        <button
                          onClick={() => handleConfirm(antrian)}
                          className="bg-primary text-white px-8 py-3 rounded-full font-semibold hover:scale-105 transition-all shadow-lg"
                        >
                          CONFIRM
                        </button>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Confirmation Modal */}
      <Modal
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        title="Konfirmasi Motor Ready"
      >
        {selectedAntrian && (
          <div className="space-y-6">
            <p className="text-center text-lg">
              Apakah motor <strong>{selectedAntrian.nama}</strong> dengan plat <strong>{selectedAntrian.noPlat}</strong> sudah selesai di-service?
            </p>

            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-2">Detail:</p>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>Motor:</span>
                  <span className="font-semibold">{selectedAntrian.jenisMotor}</span>
                </div>
                <div className="flex justify-between">
                  <span>Room:</span>
                  <span className="font-semibold">Room {selectedAntrian.room}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Biaya:</span>
                  <span className="font-semibold text-primary">{formatRupiah(selectedAntrian.totalBiaya)}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <Button onClick={() => setShowConfirm(false)} variant="outline" className="flex-1">
                Batal
              </Button>
              <Button onClick={handleReady} className="flex-1">
                Ya, Konfirmasi
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default MotorReady;
