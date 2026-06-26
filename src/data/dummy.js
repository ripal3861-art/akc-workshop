export const ADMIN_CREDENTIALS = {
  email: 'admin@akcworkshop.com',
  password: '12345678'
};

export const DUMMY_CUSTOMERS = [
  {
    id: 1,
    nama: 'Nasab',
    email: 'nasab@example.com',
    noTelepon: '081234567890',
    noPlat: 'B1234TTD',
    jenisMotor: 'Honda Beat',
    jenisKelamin: 'Laki-laki',
    tglLahir: '1995-05-15',
    alamat: 'Jakarta Selatan'
  },
  {
    id: 2,
    nama: 'Danang',
    email: 'danang@example.com',
    noTelepon: '085877663452',
    noPlat: 'B2345TMD',
    jenisMotor: 'Yamaha Vixion',
    jenisKelamin: 'Laki-laki',
    tglLahir: '1992-08-20',
    alamat: 'Jakarta Pusat'
  },
  {
    id: 3,
    nama: 'Farhan',
    email: 'farhan@example.com',
    noTelepon: '087654321098',
    noPlat: 'B6754TAH',
    jenisMotor: 'Honda Vario',
    jenisKelamin: 'Laki-laki',
    tglLahir: '1998-03-10',
    alamat: 'Jakarta Barat'
  }
];

export const DUMMY_SPAREPARTS = [
  {
    id: 1,
    nama: 'Kampas Rem Belakang Honda Beat',
    harga: 51000,
    kategori: 'Rem'
  },
  {
    id: 2,
    nama: 'Oli Mesin Yamaha 1L',
    harga: 45000,
    kategori: 'Oli'
  },
  {
    id: 3,
    nama: 'Ban Depan IRC 80/90-14',
    harga: 180000,
    kategori: 'Ban'
  },
  {
    id: 4,
    nama: 'Busi NGK Iridium',
    harga: 75000,
    kategori: 'Busi'
  },
  {
    id: 5,
    nama: 'Filter Udara Honda',
    harga: 35000,
    kategori: 'Filter'
  }
];

export const JASA_SERVICE = {
  ringan: {
    nama: 'Service Ringan',
    harga: 50000
  },
  berat: {
    nama: 'Service Berat',
    harga: 150000
  }
};

export const TIME_SLOTS = {
  room1: ['10-11', '11-12', '12-13', '13-14', '15-16'],
  room2: ['10-12', '12-14', '14-16']
};

export const WORKSHOP_INFO = {
  nama: 'AKC Workshop',
  alamat: 'Jl. Manunggal XVII No. 61a, Jakarta Selatan',
  telepon: '0895412933586',
  email: 'info@akcworkshop.com'
};

export const DUMMY_RIWAYAT = [
  {
    id: '1701234567890',
    nomorAntrian: 1,
    room: 1,
    booking: '2024-12-01 10-11',
    nama: 'Nasab',
    noTelepon: '081234567890',
    noPlat: 'B1234TTD',
    jenisMotor: 'Honda Beat',
    spareparts: [
      { nama: 'Kampas Rem Belakang Honda Beat', harga: 51000, qty: 1 },
      { nama: 'Oli Mesin Yamaha 1L', harga: 45000, qty: 2 }
    ],
    jasaService: 50000,
    totalBiaya: 191000,
    paymentMethod: 'Transfer BCA',
    status: 'completed',
    completedAt: '2024-12-01T11:30:00.000Z',
    createdAt: '2024-12-01T10:00:00.000Z'
  },
  {
    id: '1701234567891',
    nomorAntrian: 2,
    room: 2,
    booking: '2024-12-05 10-12',
    nama: 'Danang',
    noTelepon: '085877663452',
    noPlat: 'B2345TMD',
    jenisMotor: 'Yamaha Vixion',
    spareparts: [
      { nama: 'Ban Depan IRC 80/90-14', harga: 180000, qty: 1 },
      { nama: 'Busi NGK Iridium', harga: 75000, qty: 2 }
    ],
    jasaService: 150000,
    totalBiaya: 480000,
    paymentMethod: 'QRIS',
    status: 'completed',
    completedAt: '2024-12-05T13:45:00.000Z',
    createdAt: '2024-12-05T10:00:00.000Z'
  },
  {
    id: '1701234567892',
    nomorAntrian: 3,
    room: 1,
    booking: '2024-12-07 13-14',
    nama: 'Farhan',
    noTelepon: '087654321098',
    noPlat: 'B6754TAH',
    jenisMotor: 'Honda Vario',
    spareparts: [
      { nama: 'Filter Udara Honda', harga: 35000, qty: 1 }
    ],
    jasaService: 50000,
    totalBiaya: 85000,
    paymentMethod: 'Cash',
    status: 'completed',
    completedAt: '2024-12-07T14:20:00.000Z',
    createdAt: '2024-12-07T13:00:00.000Z'
  }
];
