import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useAntrian } from '../../context/AntrianContext';
import Navbar from '../../components/Navbar';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { formatRupiah } from '../../utils/helpers';
import { DUMMY_SPAREPARTS, JASA_SERVICE } from '../../data/dummy';

const InputSparepart = () => {
  const { user } = useAuth();
  const { antrianList, updateAntrianSpareparts } = useAntrian();
  const navigate = useNavigate();

  const [selectedAntrian, setSelectedAntrian] = useState(null);
  const [spareparts, setSpareparts] = useState([]);
  const [newSparepart, setNewSparepart] = useState({ nama: '', harga: 0 });
  const [waitingList, setWaitingList] = useState([]);

  useEffect(() => {
    if (!user || user.type !== 'admin') {
      navigate('/login');
    }

    // Get all waiting antrian sorted by queue number
    const waiting = antrianList
      .filter(a => a.status === 'waiting')
      .sort((a, b) => {
        if (a.room !== b.room) return a.room - b.room;
        return a.nomorAntrian - b.nomorAntrian;
      });
    
    setWaitingList(waiting);
    
    // Select first one by default if none selected
    if (!selectedAntrian && waiting.length > 0) {
      setSelectedAntrian(waiting[0]);
      setSpareparts(waiting[0].spareparts || []);
    }
  }, [user, navigate, antrianList]);

  const handleSelectAntrian = (antrianId) => {
    const antrian = waitingList.find(a => a.id === antrianId);
    if (antrian) {
      setSelectedAntrian(antrian);
      setSpareparts(antrian.spareparts || []);
    }
  };

  const handleAddRow = () => {
    if (newSparepart.nama && newSparepart.harga > 0) {
      setSpareparts([...spareparts, { ...newSparepart }]);
      setNewSparepart({ nama: '', harga: 0 });
    }
  };

  const handleRemoveRow = (index) => {
    setSpareparts(spareparts.filter((_, i) => i !== index));
  };

  const handleSelectFromList = (sparepart) => {
    setNewSparepart({ nama: sparepart.nama, harga: sparepart.harga });
  };

  const calculateTotal = () => {
    const jasaBiaya = selectedAntrian?.room === 1 ? JASA_SERVICE.ringan.harga : JASA_SERVICE.berat.harga;
    const sparepartTotal = spareparts.reduce((sum, sp) => sum + sp.harga, 0);
    return jasaBiaya + sparepartTotal;
  };

  const handleSave = () => {
    if (selectedAntrian) {
      const total = calculateTotal();
      updateAntrianSpareparts(selectedAntrian.id, spareparts, total);
      navigate('/admin/motor-ready');
    }
  };

  if (waitingList.length === 0) {
    return (
      <div className="min-h-screen bg-bgLight">
        <Navbar title="Input Sparepart" />
        <div className="container mx-auto px-4 py-8">
          <Card className="text-center">
            <p className="text-gray-600">Tidak ada antrian yang sedang dikerjakan</p>
            <button
              onClick={() => navigate('/admin')}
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
      <Navbar title="Input Sparepart" />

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
          INPUT SPAREPART
        </motion.h1>

        {/* Motor Selection */}
        {waitingList.length > 1 && (
          <Card className="mb-6">
            <label className="block text-sm font-semibold mb-2">Pilih Motor yang Akan Dikerjakan</label>
            <select
              value={selectedAntrian?.id || ''}
              onChange={(e) => handleSelectAntrian(e.target.value)}
              className="w-full px-4 py-3 border-2 border-borderGray rounded-lg focus:outline-none focus:border-primary"
            >
              {waitingList.map((antrian) => (
                <option key={antrian.id} value={antrian.id}>
                  Antrian {antrian.nomorAntrian} - Room {antrian.room} - {antrian.noPlat} ({antrian.jenisMotor})
                </option>
              ))}
            </select>
          </Card>
        )}

        {/* Customer Info */}
        {selectedAntrian && (
          <Card className="mb-6">
            <h2 className="mb-4">Data Customer</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-gray-600">Nama</p>
                <p className="font-semibold">{selectedAntrian.nama}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">No. Plat</p>
                <p className="font-semibold">{selectedAntrian.noPlat}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Motor</p>
                <p className="font-semibold">{selectedAntrian.jenisMotor}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Room</p>
                <p className="font-semibold">Room {selectedAntrian.room}</p>
              </div>
            </div>
          </Card>
        )}

        {/* Sparepart List (Quick Select) */}
        {selectedAntrian && (
          <>
            <Card className="mb-6">
              <h3 className="font-semibold mb-4">Pilih Sparepart</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {DUMMY_SPAREPARTS.map((sp) => (
                  <button
                    key={sp.id}
                    onClick={() => handleSelectFromList(sp)}
                    className="bg-gray-50 border-2 border-gray-200 hover:border-primary p-3 rounded-lg text-left transition-all"
                  >
                    <p className="font-semibold text-sm">{sp.nama}</p>
                    <p className="text-primary font-bold">{formatRupiah(sp.harga)}</p>
                  </button>
                ))}
              </div>
            </Card>

            {/* Sparepart Table */}
            <Card>
          <div className="flex items-center justify-between mb-4">
            <h2>Daftar Sparepart</h2>
            <button
              onClick={() => navigate('/admin/motor-ready')}
              className="bg-primary text-white px-6 py-2 rounded-full font-semibold hover:scale-105 transition-all"
            >
              Ready
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4">No</th>
                  <th className="text-left py-3 px-4">Nama Barang</th>
                  <th className="text-left py-3 px-4">Harga</th>
                  <th className="text-center py-3 px-4">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {/* Jasa Service */}
                <tr className="border-b bg-blue-50">
                  <td className="py-3 px-4">-</td>
                  <td className="py-3 px-4 font-semibold">
                    {selectedAntrian.room === 1 ? JASA_SERVICE.ringan.nama : JASA_SERVICE.berat.nama}
                  </td>
                  <td className="py-3 px-4 text-primary font-bold">
                    {formatRupiah(selectedAntrian.room === 1 ? JASA_SERVICE.ringan.harga : JASA_SERVICE.berat.harga)}
                  </td>
                  <td className="py-3 px-4 text-center text-sm text-gray-500">Jasa</td>
                </tr>

                {/* Spareparts */}
                {spareparts.map((sp, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">{index + 1}</td>
                    <td className="py-3 px-4">{sp.nama}</td>
                    <td className="py-3 px-4 text-primary font-bold">{formatRupiah(sp.harga)}</td>
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => handleRemoveRow(index)}
                        className="text-danger hover:underline"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}

                {/* Add New Row */}
                <tr className="border-b bg-gray-50">
                  <td className="py-3 px-4">{spareparts.length + 1}</td>
                  <td className="py-3 px-4">
                    <input
                      type="text"
                      value={newSparepart.nama}
                      onChange={(e) => setNewSparepart({ ...newSparepart, nama: e.target.value })}
                      placeholder="Nama Barang"
                      className="w-full px-3 py-2 border-2 border-borderGray rounded-lg focus:outline-none focus:border-primary"
                    />
                  </td>
                  <td className="py-3 px-4">
                    <input
                      type="number"
                      value={newSparepart.harga || ''}
                      onChange={(e) => setNewSparepart({ ...newSparepart, harga: parseInt(e.target.value) || 0 })}
                      placeholder="Harga"
                      className="w-full px-3 py-2 border-2 border-borderGray rounded-lg focus:outline-none focus:border-primary"
                    />
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={handleAddRow}
                      className="bg-success text-white px-4 py-2 rounded-lg hover:scale-105 transition-all"
                    >
                      Tambah
                    </button>
                  </td>
                </tr>

                {/* Total */}
                <tr className="bg-primary text-white font-bold">
                  <td colSpan="2" className="py-4 px-4 text-right">TOTAL BIAYA</td>
                  <td className="py-4 px-4 text-2xl">{formatRupiah(calculateTotal())}</td>
                  <td></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex gap-4">
            <Button onClick={handleSave} className="flex-1">
              Simpan & Lanjutkan
            </Button>
          </div>
        </Card>
          </>
        )}
      </div>
    </div>
  );
};

export default InputSparepart;
