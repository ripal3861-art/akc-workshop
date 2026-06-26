import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useAntrian } from '../../context/AntrianContext';
import Navbar from '../../components/Navbar';
import Card from '../../components/Card';
import Button from '../../components/Button';

const TerimaKelola = () => {
  const { user } = useAuth();
  const { antrianList, updateAntrianStatus } = useAntrian();
  const navigate = useNavigate();
  const [selectedRoom, setSelectedRoom] = useState(1);

  useEffect(() => {
    if (!user || user.type !== 'admin') {
      navigate('/login');
    }
  }, [user, navigate]);

  const registerAntrianList = antrianList.filter(a => a.status === 'register' && a.room === selectedRoom);

  const handleStart = (antrianId) => {
    updateAntrianStatus(antrianId, 'waiting');
    // Navigate to input sparepart
    setTimeout(() => {
      navigate('/admin/input-sparepart');
    }, 500);
  };

  return (
    <div className="min-h-screen bg-bgLight">
      <Navbar title="Terima Kelola Antrean" />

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
          TERIMA KELOLA ANTREAN
        </motion.h1>

        {/* Room Selector */}
        <div className="flex gap-4 mb-8 justify-center">
          <button
            onClick={() => setSelectedRoom(1)}
            className={`px-6 py-3 rounded-full font-semibold transition-all ${
              selectedRoom === 1
                ? 'bg-primary text-white shadow-lg'
                : 'bg-white text-gray-600 hover:shadow-md'
            }`}
          >
            Room 1 - Service Ringan
          </button>
          <button
            onClick={() => setSelectedRoom(2)}
            className={`px-6 py-3 rounded-full font-semibold transition-all ${
              selectedRoom === 2
                ? 'bg-danger text-white shadow-lg'
                : 'bg-white text-gray-600 hover:shadow-md'
            }`}
          >
            Room 2 - Service Berat
          </button>
        </div>

        {/* Antrian Table */}
        {registerAntrianList.length === 0 ? (
          <Card className="text-center">
            <p className="text-gray-600">Tidak ada antrian baru di Room {selectedRoom}</p>
          </Card>
        ) : (
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-4 px-4">No</th>
                    <th className="text-left py-4 px-4">Antrian</th>
                    <th className="text-left py-4 px-4">Nama</th>
                    <th className="text-left py-4 px-4">No. Plat</th>
                    <th className="text-left py-4 px-4">Motor</th>
                    <th className="text-left py-4 px-4">Booking</th>
                    <th className="text-center py-4 px-4">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {registerAntrianList.map((antrian, index) => (
                    <motion.tr
                      key={antrian.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="border-b hover:bg-gray-50"
                    >
                      <td className="py-4 px-4">{index + 1}</td>
                      <td className="py-4 px-4">
                        <span className="bg-danger text-white px-3 py-1 rounded-full font-bold">
                          {antrian.nomorAntrian}
                        </span>
                      </td>
                      <td className="py-4 px-4 font-semibold">{antrian.nama}</td>
                      <td className="py-4 px-4">{antrian.noPlat}</td>
                      <td className="py-4 px-4">{antrian.jenisMotor}</td>
                      <td className="py-4 px-4 text-sm">
                        {antrian.booking?.split(' ')[0]}<br/>
                        {antrian.booking?.split(' ')[1]?.replace('-', ' - ')}
                      </td>
                      <td className="py-4 px-4 text-center">
                        <button
                          onClick={() => handleStart(antrian.id)}
                          className="bg-danger text-white px-6 py-2 rounded-full font-semibold hover:scale-105 transition-all"
                        >
                          START
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default TerimaKelola;
