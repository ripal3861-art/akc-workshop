import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../../components/Navbar';
import Card from '../../components/Card';
import { formatRupiah } from '../../utils/helpers';

const LayananService = () => {
  const navigate = useNavigate();

  const services = [
    {
      title: 'Service Ringan (Room 1)',
      duration: '1 Jam',
      price: 50000,
      items: [
        'Ganti oli mesin',
        'Cek dan setel rantai',
        'Cek tekanan ban',
        'Cek dan bersihkan filter udara',
        'Cek lampu dan klakson',
        'Cek rem depan dan belakang',
        'Pelumasan kabel gas dan kopling',
        'Cuci motor'
      ]
    },
    {
      title: 'Service Berat (Room 2)',
      duration: '2 Jam',
      price: 150000,
      items: [
        'Semua item dari Service Ringan',
        'Bongkar dan bersihkan karburator/injector',
        'Setel klep',
        'Ganti busi',
        'Cek dan bersihkan CVT (matic)',
        'Cek bearing roda',
        'Cek suspensi depan dan belakang',
        'Tune up lengkap',
        'Cuci motor premium'
      ]
    }
  ];

  const additionalServices = [
    { name: 'Ganti Ban Depan', price: 'Mulai dari Rp150.000' },
    { name: 'Ganti Ban Belakang', price: 'Mulai dari Rp180.000' },
    { name: 'Ganti Kampas Rem', price: 'Mulai dari Rp50.000' },
    { name: 'Ganti Aki', price: 'Mulai dari Rp200.000' },
    { name: 'Ganti Bohlam Lampu', price: 'Mulai dari Rp30.000' },
    { name: 'Ganti Oli Gardan', price: 'Rp75.000' },
    { name: 'Spooring & Balancing', price: 'Rp100.000' },
    { name: 'Carbon Cleaning', price: 'Rp150.000' }
  ];

  return (
    <div className="min-h-screen bg-bgLight">
      <Navbar title="Layanan Service" showMenu={true} />

      <div className="container mx-auto px-4 py-8 max-w-6xl">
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
          <h1>Layanan Service</h1>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        {/* Main Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <Card className={`h-full ${index === 0 ? 'border-2 border-primary' : 'border-2 border-danger'}`}>
                <div className={`${index === 0 ? 'bg-primary' : 'bg-danger'} text-white rounded-lg p-4 mb-4`}>
                  <h2 className="mb-2">{service.title}</h2>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Durasi: {service.duration}</span>
                    <span className="text-2xl font-bold">{formatRupiah(service.price)}</span>
                  </div>
                </div>

                <h3 className="font-semibold mb-3 text-gray-700">Termasuk:</h3>
                <ul className="space-y-2">
                  {service.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-success flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Additional Services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <h2 className="mb-6">Layanan Tambahan</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {additionalServices.map((service, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all"
                >
                  <span className="font-semibold">{service.name}</span>
                  <span className="text-primary font-bold">{service.price}</span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8"
        >
          <Card>
            <h2 className="mb-6 text-center">Keunggulan AKC Workshop</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">Cepat & Tepat Waktu</h3>
                <p className="text-sm text-gray-600">Service selesai sesuai estimasi waktu</p>
              </div>

              <div className="text-center">
                <div className="bg-success/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">Mekanik Berpengalaman</h3>
                <p className="text-sm text-gray-600">Tim mekanik profesional dan tersertifikasi</p>
              </div>

              <div className="text-center">
                <div className="bg-warning/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">Sparepart Original</h3>
                <p className="text-sm text-gray-600">Menggunakan sparepart asli dan berkualitas</p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-8 text-center"
        >
          <Card className="bg-gradient-to-r from-primary to-dark text-white">
            <h2 className="mb-4">Siap untuk Service Motor Anda?</h2>
            <p className="mb-6">Booking sekarang dan dapatkan layanan terbaik dari kami!</p>
            <button
              onClick={() => navigate('/register-form')}
              className="bg-white text-primary px-8 py-3 rounded-full font-semibold hover:scale-105 transition-all shadow-lg"
            >
              Booking Sekarang
            </button>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default LayananService;
