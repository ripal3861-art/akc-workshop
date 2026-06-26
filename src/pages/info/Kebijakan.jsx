import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../../components/Navbar';
import Card from '../../components/Card';

const Kebijakan = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-bgLight">
      <Navbar title="Kebijakan Privasi" showMenu={true} />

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
          <h1>Kebijakan Privasi</h1>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card>
            <div className="prose max-w-none">
              <p><em>Terakhir diperbarui: 7 Desember 2025</em></p>

              <h2>1. Informasi yang Kami Kumpulkan</h2>
              <p>
                AKC Workshop mengumpulkan informasi pribadi yang Anda berikan saat mendaftar dan menggunakan layanan kami, termasuk:
              </p>
              <ul>
                <li>Nama lengkap</li>
                <li>Alamat email</li>
                <li>Nomor telepon</li>
                <li>Alamat tempat tinggal</li>
                <li>Informasi kendaraan (nomor plat, jenis motor)</li>
                <li>Riwayat transaksi service</li>
              </ul>

              <h2>2. Penggunaan Informasi</h2>
              <p>
                Informasi yang kami kumpulkan digunakan untuk:
              </p>
              <ul>
                <li>Menyediakan dan mengelola layanan service motor</li>
                <li>Memproses booking dan pembayaran</li>
                <li>Mengirim notifikasi terkait status service</li>
                <li>Meningkatkan kualitas layanan kami</li>
                <li>Komunikasi pelanggan dan dukungan teknis</li>
                <li>Analisis data untuk pengembangan layanan</li>
              </ul>

              <h2>3. Keamanan Data</h2>
              <p>
                Kami menerapkan langkah-langkah keamanan yang sesuai untuk melindungi data pribadi Anda dari akses yang tidak sah, pengungkapan, perubahan, atau penghancuran. Data Anda disimpan dengan enkripsi dan hanya dapat diakses oleh personel yang berwenang.
              </p>

              <h2>4. Pembagian Informasi</h2>
              <p>
                AKC Workshop tidak akan menjual, menyewakan, atau membagikan informasi pribadi Anda kepada pihak ketiga tanpa persetujuan Anda, kecuali:
              </p>
              <ul>
                <li>Diwajibkan oleh hukum</li>
                <li>Untuk melindungi hak dan keamanan AKC Workshop</li>
                <li>Dengan penyedia layanan pihak ketiga yang membantu operasional kami (dengan perjanjian kerahasiaan)</li>
              </ul>

              <h2>5. Cookie dan Teknologi Pelacakan</h2>
              <p>
                Aplikasi kami menggunakan teknologi penyimpanan lokal (localStorage) untuk menyimpan preferensi dan informasi sesi Anda. Ini membantu meningkatkan pengalaman pengguna dan fungsionalitas aplikasi.
              </p>

              <h2>6. Hak Pengguna</h2>
              <p>
                Anda memiliki hak untuk:
              </p>
              <ul>
                <li>Mengakses dan melihat data pribadi Anda</li>
                <li>Memperbarui atau mengoreksi informasi yang tidak akurat</li>
                <li>Menghapus akun dan data pribadi Anda</li>
                <li>Menarik persetujuan penggunaan data</li>
                <li>Mengajukan keluhan tentang penanganan data</li>
              </ul>

              <h2>7. Penyimpanan Data</h2>
              <p>
                Kami menyimpan data pribadi Anda selama akun Anda aktif dan untuk periode yang diperlukan sesuai dengan kewajiban hukum. Riwayat transaksi disimpan untuk keperluan arsip dan audit.
              </p>

              <h2>8. Perubahan Kebijakan</h2>
              <p>
                AKC Workshop dapat memperbarui kebijakan privasi ini dari waktu ke waktu. Kami akan memberitahu Anda tentang perubahan signifikan melalui aplikasi atau email. Penggunaan layanan setelah perubahan berarti Anda menyetujui kebijakan yang diperbarui.
              </p>

              <h2>9. Kontak</h2>
              <p>
                Jika Anda memiliki pertanyaan tentang kebijakan privasi ini, silakan hubungi kami:
              </p>
              <p>
                <strong>Email:</strong> info@akcworkshop.com<br/>
                <strong>Telepon:</strong> 0895412933586<br/>
                <strong>Alamat:</strong> Jl. Manunggal XVII No. 61a, Jakarta Selatan
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Kebijakan;
