import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../../components/Navbar';
import Card from '../../components/Card';

const Bantuan = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-bgLight">
      <Navbar title="Bantuan" showMenu={true} />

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
          <h1>Bantuan</h1>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card>
            <div className="prose max-w-none">
              <h2>Pusat Bantuan AKC Workshop</h2>
              
              <h3>Cara Melakukan Booking Service</h3>
              <ol>
                <li>Login ke aplikasi menggunakan akun Anda</li>
                <li>Pilih menu "Service" atau klik card "REGISTER" di dashboard</li>
                <li>Pilih tanggal dan jam booking yang tersedia</li>
                <li>Isi data lengkap motor Anda (Nama, No. Telepon, No. Plat, Jenis Motor)</li>
                <li>Klik tombol "DAFTAR" untuk menyelesaikan booking</li>
                <li>Anda akan mendapatkan nomor antrian otomatis</li>
              </ol>

              <h3>Cara Melihat Status Service</h3>
              <p>
                Status service Anda dapat dilihat di dashboard. Terdapat 4 tahap proses:
              </p>
              <ul>
                <li><strong>REGISTER:</strong> Booking Anda telah terdaftar</li>
                <li><strong>WAITING:</strong> Motor Anda sedang dalam proses service</li>
                <li><strong>READY:</strong> Service telah selesai</li>
                <li><strong>PAYMENT:</strong> Proses pembayaran</li>
              </ul>

              <h3>Cara Melakukan Pembayaran</h3>
              <ol>
                <li>Setelah motor ready, Anda akan diarahkan ke halaman pembayaran</li>
                <li>Lihat detail struk dan total biaya</li>
                <li>Pilih metode pembayaran (QRIS atau CASH)</li>
                <li>Klik tombol "BAYAR" untuk menyelesaikan transaksi</li>
                <li>Download struk sebagai bukti pembayaran</li>
              </ol>

              <h3>Jam Operasional</h3>
              <p>
                Senin - Jumat: 10:00 - 16:00 WIB<br/>
                Sabtu: 10:00 - 14:00 WIB<br/>
                Minggu & Hari Libur: Tutup
              </p>

              <h3>Hubungi Kami</h3>
              <p>
                <strong>Telepon:</strong> 0895412933586<br/>
                <strong>Email:</strong> info@akcworkshop.com<br/>
                <strong>Alamat:</strong> Jl. Manunggal XVII No. 61a, Jakarta Selatan
              </p>

              <h3>FAQ (Frequently Asked Questions)</h3>
              
              <h4>Q: Apakah saya bisa membatalkan booking?</h4>
              <p>A: Anda dapat menghubungi kami melalui telepon atau datang langsung untuk membatalkan booking.</p>

              <h4>Q: Berapa lama waktu service?</h4>
              <p>A: Service ringan (Room 1) memakan waktu sekitar 1 jam. Service berat (Room 2) memakan waktu 2 jam.</p>

              <h4>Q: Apakah tersedia sparepart asli?</h4>
              <p>A: Ya, kami menyediakan sparepart original dan berkualitas untuk semua jenis motor.</p>

              <h4>Q: Bagaimana cara melihat riwayat service?</h4>
              <p>A: Pilih menu "Riwayat Service" di sidebar untuk melihat semua transaksi service Anda.</p>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Bantuan;
