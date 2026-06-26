import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { useAuth } from '../../context/AuthContext';
import { useAntrian } from '../../context/AntrianContext';
import Navbar from '../../components/Navbar';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Modal from '../../components/Modal';
import { formatRupiah } from '../../utils/helpers';
import { WORKSHOP_INFO, JASA_SERVICE } from '../../data/dummy';

const Payment = () => {
  const { user } = useAuth();
  const { getCurrentUserAntrian, completePayment, updateAntrianStatus } = useAntrian();
  const navigate = useNavigate();
  const strukRef = useRef(null);

  const [paymentMethod, setPaymentMethod] = useState('CASH');
  const [showSuccess, setShowSuccess] = useState(false);

  const antrian = getCurrentUserAntrian(user?.id);

  useEffect(() => {
    if (!user || user.type !== 'customer') {
      navigate('/login');
      return;
    }

    if (!antrian) {
      navigate('/dashboard');
      return;
    }

    // If status is 'ready', auto update to 'payment'
    if (antrian.status === 'ready') {
      updateAntrianStatus(antrian.id, 'payment');
    }

    // Only redirect if status is not ready or payment
    if (antrian.status !== 'ready' && antrian.status !== 'payment') {
      navigate('/dashboard');
    }
  }, [user, navigate, antrian, updateAntrianStatus]);

  if (!antrian) {
    return null;
  }

  const jasaBiaya = antrian.room === 1 ? JASA_SERVICE.ringan.harga : JASA_SERVICE.berat.harga;
  const sparepartTotal = antrian.spareparts?.reduce((sum, sp) => sum + sp.harga, 0) || 0;
  const totalBiaya = jasaBiaya + sparepartTotal;

  const handlePayment = () => {
    completePayment(antrian.id, paymentMethod);
    setShowSuccess(true);
    
    setTimeout(() => {
      navigate('/riwayat');
    }, 3000);
  };

  const downloadStruk = async () => {
    if (!strukRef.current) return;

    try {
      const canvas = await html2canvas(strukRef.current, {
        scale: 2,
        backgroundColor: '#ffffff'
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width / 2, canvas.height / 2]
      });

      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width / 2, canvas.height / 2);
      pdf.save(`struk-${antrian.id}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
    }
  };

  return (
    <div className="min-h-screen bg-bgLight">
      <Navbar title="Service AKC Workshop" showMenu={true} />

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <motion.h1
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          PAYMENT
        </motion.h1>

        {/* Struk */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card>
            <div ref={strukRef} className="space-y-4 p-4 bg-white">
              {/* Header */}
              <div className="text-center border-b-2 border-dashed pb-4">
                <h2 className="font-bold">{WORKSHOP_INFO.nama}</h2>
                <p className="text-sm text-gray-600">{WORKSHOP_INFO.alamat}</p>
                <p className="text-sm text-gray-600">{WORKSHOP_INFO.telepon}</p>
              </div>

              {/* Customer Info */}
              <div className="border-b-2 border-dashed pb-4">
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <p className="text-gray-600">Nama:</p>
                  <p className="font-semibold">{antrian.nama}</p>
                  
                  <p className="text-gray-600">HP:</p>
                  <p className="font-semibold">{antrian.noTelepon}</p>
                  
                  <p className="text-gray-600">No. Plat:</p>
                  <p className="font-semibold">{antrian.noPlat}</p>
                  
                  <p className="text-gray-600">Motor:</p>
                  <p className="font-semibold">{antrian.jenisMotor}</p>
                </div>
              </div>

              {/* Items */}
              <div className="border-b-2 border-dashed pb-4">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Item</th>
                      <th className="text-right py-2">Harga</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* Jasa Service */}
                    <tr>
                      <td className="py-1">
                        {antrian.room === 1 ? JASA_SERVICE.ringan.nama : JASA_SERVICE.berat.nama}
                      </td>
                      <td className="text-right">{formatRupiah(jasaBiaya)}</td>
                    </tr>

                    {/* Spareparts */}
                    {antrian.spareparts?.map((sp, index) => (
                      <tr key={index}>
                        <td className="py-1">{sp.nama}</td>
                        <td className="text-right">{formatRupiah(sp.harga)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Total */}
              <div className="space-y-2">
                <div className="flex justify-between font-bold text-lg">
                  <span>TOTAL</span>
                  <span>{formatRupiah(totalBiaya)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Bayar</span>
                  <span>{formatRupiah(totalBiaya)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Kembali</span>
                  <span>{formatRupiah(0)}</span>
                </div>
              </div>

              {/* Footer */}
              <div className="text-center text-xs text-gray-600 pt-4 border-t-2 border-dashed">
                <p>Terima kasih atas kepercayaan Anda</p>
                <p>Silakan datang kembali</p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Download Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-4"
        >
          <Button onClick={downloadStruk} variant="secondary" className="w-full">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download Struk
          </Button>
        </motion.div>

        {/* Payment Method */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6"
        >
          <Card>
            <h3 className="font-semibold mb-4">Metode Pembayaran</h3>
            <div className="flex gap-4">
              <button
                onClick={() => setPaymentMethod('QRIS')}
                className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
                  paymentMethod === 'QRIS'
                    ? 'bg-primary text-white border-primary'
                    : 'bg-white border-borderGray hover:border-primary'
                }`}
              >
                QRIS
              </button>
              <button
                onClick={() => setPaymentMethod('CASH')}
                className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
                  paymentMethod === 'CASH'
                    ? 'bg-primary text-white border-primary'
                    : 'bg-white border-borderGray hover:border-primary'
                }`}
              >
                CASH
              </button>
            </div>
          </Card>
        </motion.div>

        {/* Pay Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6"
        >
          <Button onClick={handlePayment} className="w-full" variant="success">
            BAYAR
          </Button>
        </motion.div>
      </div>

      {/* Success Modal */}
      <Modal isOpen={showSuccess} onClose={() => {}}>
        <motion.div
          className="text-center py-8"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
        >
          <div className="bg-success rounded-full p-8 inline-flex mb-4">
            <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-success mb-2">Pembayaran Berhasil!</h2>
          <p className="text-gray-600">Terima kasih telah menggunakan layanan kami</p>
        </motion.div>
      </Modal>
    </div>
  );
};

export default Payment;
