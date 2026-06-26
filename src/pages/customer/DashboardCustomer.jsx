import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useAntrian } from '../../context/AntrianContext';
import Navbar from '../../components/Navbar';
import Card from '../../components/Card';

const DashboardCustomer = () => {
  const { user } = useAuth();
  const { getCurrentUserAntrian } = useAntrian();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.type !== 'customer') {
      navigate('/login');
    }
  }, [user, navigate]);

  const antrian = getCurrentUserAntrian(user?.id);

  const getStatusStep = () => {
    if (!antrian) return -1;
    const statusMap = {
      'register': 0,
      'waiting': 1,
      'ready': 2,
      'payment': 3
    };
    return statusMap[antrian.status] || -1;
  };

  const statusStep = getStatusStep();

  return (
    <div className="min-h-screen bg-bgLight">
      <Navbar title="Service AKC Workshop" showMenu={true} />

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {antrian && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Card className="text-center">
              <h2 className="mb-2">ROOM {antrian.room}</h2>
              <div className="bg-danger text-white rounded-full py-2 px-6 inline-block">
                <p className="text-3xl font-bold">NOMOR ANTRIAN: {antrian.nomorAntrian}</p>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Timeline Flow */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {['REGISTER', 'WAITING', 'READY', 'PAYMENT'].map((status, index) => (
            <motion.div
              key={status}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                hover={true}
                onClick={() => {
                  if (status === 'REGISTER') navigate('/register-form');
                  if (status === 'WAITING' && antrian) navigate('/waiting');
                  if (status === 'READY' && antrian) navigate('/ready');
                  if (status === 'PAYMENT' && antrian) navigate('/payment');
                }}
                className={`text-center cursor-pointer ${
                  index <= statusStep
                    ? 'bg-primary text-white'
                    : index === statusStep + 1
                    ? 'bg-warning text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                <div className="flex flex-col items-center">
                  {status === 'REGISTER' && (
                    <svg className="w-12 h-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  )}
                  {status === 'WAITING' && (
                    <svg className="w-12 h-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                  {status === 'READY' && (
                    <svg className="w-12 h-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                  {status === 'PAYMENT' && (
                    <svg className="w-12 h-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                  )}
                  <h3 className="font-bold">{status}</h3>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Info Cards */}
        {!antrian && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="text-center">
              <p className="text-gray-600 mb-4">Anda belum memiliki service aktif</p>
              <button
                onClick={() => navigate('/register-form')}
                className="bg-primary text-white py-3 px-6 rounded-full font-semibold hover:scale-105 transition-all"
              >
                Daftar Service Sekarang
              </button>
            </Card>
          </motion.div>
        )}

        {/* Icon Motor */}
        <motion.div
          className="fixed bottom-8 right-8 opacity-20"
          animate={{ 
            y: [0, -10, 0],
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        >
          <svg className="w-24 h-24 text-primary" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.5 10c-.03 0-.05.01-.08.01L13.5 6.5l.95-1c1-.83 2.55-.99 4 .28l-1.45.49zm-9.42 4c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1zM19 12c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm0 4c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zM5 12c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm0 4c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm5.32-7.99l2.18-2.18L14.68 8H11l1.32-1.99M12 5l-3 4h3l-2 4 6-6h-3l3-2z"/>
          </svg>
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardCustomer;
