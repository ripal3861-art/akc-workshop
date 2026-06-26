import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/Navbar';
import Card from '../../components/Card';
import Modal from '../../components/Modal';
import { formatRupiah, formatDate } from '../../utils/helpers';
import { WORKSHOP_INFO } from '../../data/dummy';

const Riwayat = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [riwayat, setRiwayat] = useState([]);
  const [selectedRiwayat, setSelectedRiwayat] = useState(null);
  const [showDetail, setShowDetail] = useState(false);

  useEffect(() => {
    if (!user || user.type !== 'customer') {
      navigate('/login');
    }

    // Load riwayat from localStorage
    const stored = JSON.parse(localStorage.getItem('riwayat') || '[]');
    const userRiwayat = stored.filter(r => r.userId === user?.id);
    setRiwayat(userRiwayat);
  }, [user, navigate]);

  const handleViewDetail = (item) => {
    setSelectedRiwayat(item);
    setShowDetail(true);
  };

  return (
    <div className="min-h-screen bg-bgLight">
      <Navbar title="Riwayat Service" showMenu={true} />

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-primary mb-6 hover:underline"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Kembali
        </button>

        <div className="flex items-center gap-4 mb-6">
          <h1>Riwayat Service</h1>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        {riwayat.length === 0 ? (
          <Card className="text-center">
            <p className="text-gray-600">Belum ada riwayat service</p>
          </Card>
        ) : (
          <div className="space-y-4">
            {riwayat.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover onClick={() => handleViewDetail(item)}>
                  <div className="flex items-start gap-4">
                    <div className="bg-primary p-3 rounded-xl">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 15.5A3.5 3.5 0 0 1 8.5 12 3.5 3.5 0 0 1 12 8.5a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 1-3.5 3.5m7.43-2.53c.04-.32.07-.64.07-.97 0-.33-.03-.65-.07-.97l2.11-1.63c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.31-.61-.22l-2.49 1c-.52-.39-1.06-.73-1.69-.98l-.37-2.65A.506.506 0 0 0 14 2h-4c-.25 0-.46.18-.5.42l-.37 2.65c-.63.25-1.17.59-1.69.98l-2.49-1c-.22-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64L4.57 11c-.04.32-.07.65-.07.97 0 .33.03.65.07.97l-2.11 1.66c-.19.15-.25.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1.01c.52.4 1.06.74 1.69.99l.37 2.65c.04.24.25.42.5.42h4c.25 0 .46-.18.5-.42l.37-2.65c.63-.26 1.17-.59 1.69-.99l2.49 1.01c.22.08.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.66z"/>
                      </svg>
                    </div>

                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-semibold">Riwayat Service</p>
                          <p className="text-sm text-gray-600">{item.jenisMotor}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-primary">{formatRupiah(item.totalBiaya)}</p>
                          <p className="text-xs text-gray-600">{formatDate(item.completedAt)}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>No. Plat: {item.noPlat}</span>
                        <span>•</span>
                        <span>Room {item.room}</span>
                      </div>
                    </div>

                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <Modal
        isOpen={showDetail}
        onClose={() => setShowDetail(false)}
        title="Detail Riwayat Service"
        size="lg"
      >
        {selectedRiwayat && (
          <div className="space-y-4">
            {/* Workshop Info */}
            <div className="text-center border-b pb-4">
              <h3 className="font-bold">{WORKSHOP_INFO.nama}</h3>
              <p className="text-sm text-gray-600">{WORKSHOP_INFO.alamat}</p>
              <p className="text-sm text-gray-600">{WORKSHOP_INFO.telepon}</p>
            </div>

            {/* Customer Info */}
            <div className="grid grid-cols-2 gap-3 text-sm border-b pb-4">
              <div>
                <p className="text-gray-600">Nama</p>
                <p className="font-semibold">{selectedRiwayat.nama}</p>
              </div>
              <div>
                <p className="text-gray-600">No. HP</p>
                <p className="font-semibold">{selectedRiwayat.noTelepon}</p>
              </div>
              <div>
                <p className="text-gray-600">No. Plat</p>
                <p className="font-semibold">{selectedRiwayat.noPlat}</p>
              </div>
              <div>
                <p className="text-gray-600">Motor</p>
                <p className="font-semibold">{selectedRiwayat.jenisMotor}</p>
              </div>
            </div>

            {/* Items */}
            <div className="border-b pb-4">
              <h4 className="font-semibold mb-2">Detail Service</h4>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2">Item</th>
                    <th className="text-right py-2">Harga</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedRiwayat.spareparts?.map((sp, index) => (
                    <tr key={index}>
                      <td className="py-1">{sp.nama}</td>
                      <td className="text-right">{formatRupiah(sp.harga)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Total */}
            <div className="flex justify-between items-center font-bold text-lg">
              <span>TOTAL</span>
              <span className="text-primary">{formatRupiah(selectedRiwayat.totalBiaya)}</span>
            </div>

            {/* Payment Method */}
            <div className="text-center text-sm text-gray-600">
              <p>Metode Pembayaran: {selectedRiwayat.paymentMethod}</p>
              <p>Tanggal: {formatDate(selectedRiwayat.completedAt)}</p>
            </div>

            {/* Close Button */}
            <button
              onClick={() => setShowDetail(false)}
              className="w-full bg-primary text-white py-3 rounded-full font-semibold hover:bg-primary/90 transition-colors mt-4"
            >
              Tutup
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Riwayat;
