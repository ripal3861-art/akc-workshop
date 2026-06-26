import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/Navbar';
import Card from '../../components/Card';
import { formatRupiah, formatDate } from '../../utils/helpers';
import { DUMMY_RIWAYAT } from '../../data/dummy';

const DataCustomer = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [riwayat, setRiwayat] = useState([]);
  const [filteredRiwayat, setFilteredRiwayat] = useState([]);
  const [filterYear, setFilterYear] = useState('');
  const [filterMonth, setFilterMonth] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!user || user.type !== 'admin') {
      navigate('/login');
    }

    // Load all riwayat from localStorage
    let stored = JSON.parse(localStorage.getItem('riwayat') || '[]');
    
    // If empty, use dummy data and save it
    if (stored.length === 0) {
      stored = DUMMY_RIWAYAT;
      localStorage.setItem('riwayat', JSON.stringify(stored));
    }
    
    setRiwayat(stored);
    setFilteredRiwayat(stored);
  }, [user, navigate]);

  useEffect(() => {
    let filtered = [...riwayat];

    // Filter by year
    if (filterYear) {
      filtered = filtered.filter(r => {
        const year = new Date(r.completedAt).getFullYear().toString();
        return year === filterYear;
      });
    }

    // Filter by month
    if (filterMonth) {
      filtered = filtered.filter(r => {
        const month = (new Date(r.completedAt).getMonth() + 1).toString().padStart(2, '0');
        return month === filterMonth;
      });
    }

    // Search by name or plat
    if (searchQuery) {
      filtered = filtered.filter(r =>
        r.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.noPlat.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredRiwayat(filtered);
  }, [filterYear, filterMonth, searchQuery, riwayat]);

  const years = [...new Set(riwayat.map(r => new Date(r.completedAt).getFullYear()))].sort((a, b) => b - a);
  const months = [
    { value: '01', label: 'Januari' },
    { value: '02', label: 'Februari' },
    { value: '03', label: 'Maret' },
    { value: '04', label: 'April' },
    { value: '05', label: 'Mei' },
    { value: '06', label: 'Juni' },
    { value: '07', label: 'Juli' },
    { value: '08', label: 'Agustus' },
    { value: '09', label: 'September' },
    { value: '10', label: 'Oktober' },
    { value: '11', label: 'November' },
    { value: '12', label: 'Desember' }
  ];

  const totalRevenue = filteredRiwayat.reduce((sum, r) => sum + (r.totalBiaya || 0), 0);

  return (
    <div className="min-h-screen bg-bgLight">
      <Navbar title="Data Customer" />

      <div className="container mx-auto px-4 py-8 max-w-7xl">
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
          DATA CUSTOMER
        </motion.h1>

        {/* Filters */}
        <Card className="mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Year Filter */}
            <div>
              <label className="block text-sm font-semibold mb-2">Tahun</label>
              <select
                value={filterYear}
                onChange={(e) => setFilterYear(e.target.value)}
                className="w-full px-4 py-2 border-2 border-borderGray rounded-lg focus:outline-none focus:border-primary"
              >
                <option value="">Semua Tahun</option>
                {years.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>

            {/* Month Filter */}
            <div>
              <label className="block text-sm font-semibold mb-2">Bulan</label>
              <select
                value={filterMonth}
                onChange={(e) => setFilterMonth(e.target.value)}
                className="w-full px-4 py-2 border-2 border-borderGray rounded-lg focus:outline-none focus:border-primary"
              >
                <option value="">Semua Bulan</option>
                {months.map(month => (
                  <option key={month.value} value={month.value}>{month.label}</option>
                ))}
              </select>
            </div>

            {/* Search */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2">Cari</label>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama atau plat..."
                className="w-full px-4 py-2 border-2 border-borderGray rounded-lg focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          {/* Stats */}
          <div className="mt-4 pt-4 border-t">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Total Transaksi</p>
                <p className="text-2xl font-bold text-primary">{filteredRiwayat.length}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Pendapatan</p>
                <p className="text-2xl font-bold text-success">{formatRupiah(totalRevenue)}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Table */}
        {filteredRiwayat.length === 0 ? (
          <Card className="text-center py-12">
            <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-gray-600 text-lg mb-2">Tidak ada data transaksi</p>
            <p className="text-gray-400 text-sm">Data akan muncul setelah customer menyelesaikan pembayaran</p>
          </Card>
        ) : (
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-4 px-4">No</th>
                    <th className="text-left py-4 px-4">Tanggal</th>
                    <th className="text-left py-4 px-4">Nama</th>
                    <th className="text-left py-4 px-4">No. Plat</th>
                    <th className="text-left py-4 px-4">Motor</th>
                    <th className="text-left py-4 px-4">Room</th>
                    <th className="text-right py-4 px-4">Total Biaya</th>
                    <th className="text-center py-4 px-4">Payment</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRiwayat.map((item, index) => (
                    <motion.tr
                      key={item.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b hover:bg-gray-50"
                    >
                      <td className="py-3 px-4">{index + 1}</td>
                      <td className="py-3 px-4 text-sm">{formatDate(item.completedAt)}</td>
                      <td className="py-3 px-4 font-semibold">{item.nama}</td>
                      <td className="py-3 px-4">{item.noPlat}</td>
                      <td className="py-3 px-4 text-sm">{item.jenisMotor}</td>
                      <td className="py-3 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          item.room === 1 ? 'bg-primary/20 text-primary' : 'bg-danger/20 text-danger'
                        }`}>
                          Room {item.room}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right font-bold text-primary">
                        {formatRupiah(item.totalBiaya)}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className="text-xs bg-success/20 text-success px-2 py-1 rounded">
                          {item.paymentMethod}
                        </span>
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

export default DataCustomer;
