import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/Navbar';
import Card from '../../components/Card';

const DashboardAdmin = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.type !== 'admin') {
      navigate('/login');
    }
  }, [user, navigate]);

  const menuItems = [
    {
      title: 'TERIMA KELOLA ANTREAN',
      description: 'Kelola dan mulai service',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
      path: '/admin/terima-kelola',
      color: 'bg-primary'
    },
    {
      title: 'MOTOR READY',
      description: 'Konfirmasi motor selesai',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      path: '/admin/motor-ready',
      color: 'bg-success'
    },
    {
      title: 'INPUT SPAREPART',
      description: 'Input sparepart dan biaya',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      ),
      path: '/admin/input-sparepart',
      color: 'bg-warning'
    },
    {
      title: 'DATA CUSTOMER',
      description: 'Lihat riwayat customer',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      path: '/admin/data-customer',
      color: 'bg-dark'
    }
  ];

  return (
    <div className="min-h-screen bg-bgLight">
      <Navbar title="Service AKC Workshop" />

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <motion.h1
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          DASHBOARD ADMIN
        </motion.h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {menuItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card hover onClick={() => navigate(item.path)}>
                <div className="flex items-center gap-6">
                  <div className={`${item.color} text-white p-4 rounded-xl`}>
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <h2 className="text-lg mb-1">{item.title}</h2>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                  <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <Card>
            <div className="text-center">
              <p className="text-gray-600 mb-2">Antrian Aktif</p>
              <p className="text-4xl font-bold text-primary">
                {JSON.parse(localStorage.getItem('antrianList') || '[]').filter(a => a.status !== 'completed').length}
              </p>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <p className="text-gray-600 mb-2">Service Hari Ini</p>
              <p className="text-4xl font-bold text-success">
                {JSON.parse(localStorage.getItem('riwayat') || '[]').filter(r => {
                  const today = new Date().toISOString().split('T')[0];
                  const rDate = new Date(r.completedAt).toISOString().split('T')[0];
                  return rDate === today;
                }).length}
              </p>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <p className="text-gray-600 mb-2">Total Customer</p>
              <p className="text-4xl font-bold text-dark">
                {JSON.parse(localStorage.getItem('customers') || '[]').length}
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardAdmin;
