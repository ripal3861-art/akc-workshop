import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/Navbar';
import Card from '../../components/Card';
import Button from '../../components/Button';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nama: '',
    jenisKelamin: '',
    tglLahir: '',
    noTelepon: '',
    email: '',
    alamat: ''
  });

  const [isEditing, setIsEditing] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!user || user.type !== 'customer') {
      navigate('/login');
    }

    if (user) {
      setFormData({
        nama: user.nama || '',
        jenisKelamin: user.jenisKelamin || '',
        tglLahir: user.tglLahir || '',
        noTelepon: user.noTelepon || '',
        email: user.email || '',
        alamat: user.alamat || ''
      });
    }
  }, [user, navigate]);

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = updateProfile(formData);
    
    if (result.success) {
      setSuccess(true);
      setIsEditing(false);
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-bgLight">
      <Navbar title="Profile" showMenu={true} />

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-primary mb-6 hover:underline"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Kembali
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card>
            {/* Profile Icon */}
            <div className="flex flex-col items-center mb-6">
              <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mb-3">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="text-primary hover:underline text-sm font-semibold"
              >
                {isEditing ? 'Batal' : 'Ubah'}
              </button>
            </div>

            {/* Success Message */}
            {success && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-success/10 border border-success text-success px-4 py-3 rounded-lg mb-4 text-center"
              >
                Profile berhasil diupdate!
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Nama */}
              <div className="flex items-center justify-between py-3 border-b">
                <span className="text-gray-600">Nama</span>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.nama}
                    onChange={(e) => handleChange('nama', e.target.value)}
                    className="px-3 py-2 border-2 border-borderGray rounded-lg focus:outline-none focus:border-primary"
                  />
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{formData.nama}</span>
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Jenis Kelamin */}
              <div className="flex items-center justify-between py-3 border-b">
                <span className="text-gray-600">Jenis Kelamin</span>
                {isEditing ? (
                  <select
                    value={formData.jenisKelamin}
                    onChange={(e) => handleChange('jenisKelamin', e.target.value)}
                    className="px-3 py-2 border-2 border-borderGray rounded-lg focus:outline-none focus:border-primary"
                  >
                    <option value="">Pilih</option>
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{formData.jenisKelamin || '-'}</span>
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Tanggal Lahir */}
              <div className="flex items-center justify-between py-3 border-b">
                <span className="text-gray-600">Tgl Lahir</span>
                {isEditing ? (
                  <input
                    type="date"
                    value={formData.tglLahir}
                    onChange={(e) => handleChange('tglLahir', e.target.value)}
                    className="px-3 py-2 border-2 border-borderGray rounded-lg focus:outline-none focus:border-primary"
                  />
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{formData.tglLahir || '-'}</span>
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>

              {/* No HP */}
              <div className="flex items-center justify-between py-3 border-b">
                <span className="text-gray-600">No. HP</span>
                {isEditing ? (
                  <input
                    type="tel"
                    value={formData.noTelepon}
                    onChange={(e) => handleChange('noTelepon', e.target.value)}
                    className="px-3 py-2 border-2 border-borderGray rounded-lg focus:outline-none focus:border-primary"
                  />
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{formData.noTelepon || '-'}</span>
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Email */}
              <div className="flex items-center justify-between py-3 border-b">
                <span className="text-gray-600">Email</span>
                {isEditing ? (
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className="px-3 py-2 border-2 border-borderGray rounded-lg focus:outline-none focus:border-primary"
                    disabled
                  />
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{formData.email}</span>
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Alamat */}
              <div className="flex items-center justify-between py-3 border-b">
                <span className="text-gray-600">Alamat</span>
                {isEditing ? (
                  <textarea
                    value={formData.alamat}
                    onChange={(e) => handleChange('alamat', e.target.value)}
                    rows="2"
                    className="px-3 py-2 border-2 border-borderGray rounded-lg focus:outline-none focus:border-primary w-1/2"
                  />
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-right">{formData.alamat || '-'}</span>
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Save Button */}
              {isEditing && (
                <Button type="submit" variant="secondary" className="w-full mt-6">
                  SIMPAN
                </Button>
              )}
            </form>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
