import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../../components/Navbar';
import Card from '../../components/Card';

const Ketentuan = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-bgLight">
      <Navbar title="Ketentuan Layanan" showMenu={true} />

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
          <h1>Ketentuan Layanan</h1>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card>
            <div className="prose max-w-none">
              <p><em>Terakhir diperbarui: 7 Desember 2025</em></p>

              <h2>1. Penerimaan Ketentuan</h2>
              <p>
                Dengan mengakses dan menggunakan aplikasi AKC Workshop, Anda menyetujui untuk terikat dengan ketentuan layanan ini. Jika Anda tidak setuju dengan ketentuan ini, harap tidak menggunakan layanan kami.
              </p>

              <h2>2. Pendaftaran Akun</h2>
              <ul>
                <li>Anda harus berusia minimal 17 tahun untuk membuat akun</li>
                <li>Informasi yang Anda berikan harus akurat dan lengkap</li>
                <li>Anda bertanggung jawab menjaga kerahasiaan password</li>
                <li>Anda bertanggung jawab atas semua aktivitas yang terjadi di akun Anda</li>
                <li>AKC Workshop berhak menangguhkan atau menghapus akun yang melanggar ketentuan</li>
              </ul>

              <h2>3. Layanan Booking dan Service</h2>
              <ul>
                <li>Booking dapat dilakukan melalui aplikasi dengan memilih tanggal dan jam yang tersedia</li>
                <li>Pelanggan wajib datang tepat waktu sesuai jadwal booking</li>
                <li>Keterlambatan lebih dari 15 menit dapat mengakibatkan pembatalan otomatis</li>
                <li>Pembatalan booking harus dilakukan minimal 2 jam sebelum jadwal</li>
                <li>Motor yang akan di-service harus dalam kondisi dapat dinyalakan</li>
              </ul>

              <h2>4. Pembayaran</h2>
              <ul>
                <li>Harga service dan sparepart sesuai dengan yang tertera di struk</li>
                <li>Pembayaran dapat dilakukan secara tunai (CASH) atau melalui QRIS</li>
                <li>Pembayaran harus diselesaikan sebelum motor dapat diambil</li>
                <li>Struk pembayaran adalah bukti sah transaksi</li>
                <li>Tidak ada pengembalian dana setelah pembayaran selesai</li>
              </ul>

              <h2>5. Garansi Service</h2>
              <ul>
                <li>Service yang dilakukan memiliki garansi 7 hari untuk masalah yang sama</li>
                <li>Sparepart original memiliki garansi sesuai dengan ketentuan produsen</li>
                <li>Garansi tidak berlaku jika terjadi kesalahan penggunaan oleh pelanggan</li>
                <li>Klaim garansi harus disertai dengan struk pembayaran</li>
              </ul>

              <h2>6. Tanggung Jawab Pelanggan</h2>
              <ul>
                <li>Memberikan informasi akurat tentang kondisi motor</li>
                <li>Mengamankan barang-barang pribadi di dalam motor</li>
                <li>Melaporkan kerusakan atau kehilangan dalam 24 jam</li>
                <li>Mengambil motor maksimal 3 hari setelah service selesai</li>
                <li>Membayar biaya parkir jika motor tidak diambil lebih dari 3 hari</li>
              </ul>

              <h2>7. Batasan Tanggung Jawab AKC Workshop</h2>
              <ul>
                <li>AKC Workshop tidak bertanggung jawab atas barang pribadi yang hilang</li>
                <li>AKC Workshop tidak bertanggung jawab atas kerusakan akibat force majeure</li>
                <li>Estimasi waktu service dapat berubah tergantung tingkat kerusakan</li>
                <li>AKC Workshop berhak menolak service jika motor tidak memenuhi syarat</li>
              </ul>

              <h2>8. Hak Kekayaan Intelektual</h2>
              <p>
                Semua konten, logo, dan desain dalam aplikasi AKC Workshop adalah milik AKC Workshop dan dilindungi oleh hak cipta. Penggunaan tanpa izin dapat dikenakan sanksi hukum.
              </p>

              <h2>9. Perubahan Ketentuan</h2>
              <p>
                AKC Workshop berhak mengubah ketentuan layanan ini kapan saja. Perubahan akan diberitahukan melalui aplikasi. Penggunaan layanan setelah perubahan berarti Anda menyetujui ketentuan yang baru.
              </p>

              <h2>10. Penyelesaian Sengketa</h2>
              <p>
                Setiap perselisihan yang timbul akan diselesaikan melalui musyawarah. Jika tidak tercapai kesepakatan, penyelesaian akan dilakukan sesuai dengan hukum yang berlaku di Indonesia.
              </p>

              <h2>11. Kontak</h2>
              <p>
                Untuk pertanyaan tentang ketentuan layanan ini, hubungi:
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

export default Ketentuan;
