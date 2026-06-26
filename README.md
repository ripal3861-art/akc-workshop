# 🔥 AKC Workshop - Aplikasi Service Motor

Aplikasi web lengkap untuk manajemen service motor dengan React, Tailwind CSS, dan Framer Motion. Mobile-first responsive design (375px - 1440px).

## ✨ Fitur Utama

### Customer Features
- 🔐 Login & Register dengan validasi
- 📝 Booking service motor dengan pilihan tanggal & waktu
- 📊 Dashboard dengan status real-time (Register → Waiting → Ready → Payment)
- 💳 Payment dengan QRIS/Cash + Download Struk PDF
- 📜 Riwayat service lengkap
- 👤 Profile management
- 📱 Menu navigasi (Bantuan, Kebijakan, Ketentuan, Layanan)

### Admin Features
- 🎯 Dashboard Admin dengan statistik
- ✅ Terima & Kelola Antrian (Room 1 & Room 2)
- 🔧 Input Sparepart & Hitung Total Biaya
- ✔️ Konfirmasi Motor Ready
- 📊 Data Customer dengan filter & search

### Technical Features
- 🎨 Tailwind CSS dengan custom color scheme
- ✨ Framer Motion untuk animasi smooth
- 💾 LocalStorage untuk state persistence
- 📱 Fully responsive (mobile-first)
- 🚀 Fast & optimized dengan Vite

## 🎨 Design System

### Colors
- **Primary**: #4F46E5 (Indigo)
- **Dark**: #1E3A8A (Blue Dark)
- **Success**: #10B981 (Green)
- **Warning**: #F59E0B (Amber)
- **Danger**: #EF4444 (Red)
- **Background**: #F8FAFC (Light Gray)

### Typography
- **Font**: Inter
- **H1**: 32px Bold
- **H2**: 24px Semibold
- **Body**: 16px Regular

## 📦 Installation

### Prerequisites
- Node.js v18 atau lebih tinggi
- npm atau yarn

### Steps

1. **Clone atau extract project**
```bash
cd "d:\code\pkl\implementasi\4"
```

2. **Install dependencies**
```bash
npm install
```

3. **Run development server**
```bash
npm run dev
```

4. **Open browser**
```
http://localhost:3000
```

## 🔑 Login Credentials

### Admin:
- Email: `admin@akcworkshop.com`
- Password: `12345678`

### Customer
- Register akun baru atau gunakan dummy data yang tersedia

## 📂 Project Structure

```
src/
├── App.jsx                 # Main Router & Routes
├── main.jsx               # Entry point
├── index.css              # Tailwind + Custom CSS
├── components/            # Reusable Components
│   ├── Button.jsx
│   ├── Card.jsx
│   ├── Input.jsx
│   ├── Modal.jsx
│   ├── Navbar.jsx
│   └── Timeline.jsx
├── context/               # State Management
│   ├── AuthContext.jsx    # Authentication
│   └── AntrianContext.jsx # Queue Management
├── pages/
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── ForgotPassword.jsx
│   ├── customer/          # Customer Pages
│   │   ├── DashboardCustomer.jsx
│   │   ├── RegisterForm.jsx
│   │   ├── Waiting.jsx
│   │   ├── Ready.jsx
│   │   ├── Payment.jsx
│   │   ├── Profile.jsx
│   │   └── Riwayat.jsx
│   ├── admin/             # Admin Pages
│   │   ├── DashboardAdmin.jsx
│   │   ├── TerimaKelola.jsx
│   │   ├── InputSparepart.jsx
│   │   ├── MotorReady.jsx
│   │   └── DataCustomer.jsx
│   └── info/              # Info Pages
│       ├── Bantuan.jsx
│       ├── Kebijakan.jsx
│       ├── Ketentuan.jsx
│       └── LayananService.jsx
├── data/
│   └── dummy.js           # Dummy Data & Constants
└── utils/
    └── helpers.js         # Utility Functions
```

## 🚀 Build for Production

```bash
npm run build
```

Build output akan ada di folder `dist/`.

## 🎯 User Flow

### Customer Flow
1. Login/Register
2. Dashboard → Lihat status atau klik REGISTER
3. Register Form → Pilih booking, isi data motor
4. Waiting → Status antrian sedang dikerjakan
5. Ready → Motor selesai di-service
6. Payment → Bayar & download struk
7. Riwayat → Lihat history service

### Admin Flow
1. Login sebagai admin
2. Dashboard Admin → Pilih menu
3. Terima Kelola → START antrian
4. Input Sparepart → Tambah sparepart & hitung total
5. Motor Ready → CONFIRM motor selesai
6. Data Customer → Lihat riwayat semua customer

## 📱 Responsive Breakpoints

- **Mobile**: 375px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px - 1440px+

## 🛠 Tech Stack

- **React 18.3** - UI Library
- **React Router 6** - Routing
- **Tailwind CSS 3.4** - Styling
- **Framer Motion 11** - Animations
- **Vite 5** - Build Tool
- **html2canvas** - Screenshot for PDF
- **jsPDF** - PDF Generation

## 📝 Features Detail

### Context API
- **AuthContext**: Manage user authentication & profile
- **AntrianContext**: Manage queue system & status

### LocalStorage
- `user` - Current logged in user
- `customers` - List of registered customers
- `antrianList` - Active queue list
- `currentAntrian` - Current user's active queue
- `riwayat` - Service history

### Validations
- Email format validation
- Phone number (10-13 digits)
- License plate format (B1234TAH)
- Password minimum 8 characters

## 🎨 Custom Components

All components support:
- Framer Motion animations
- Tailwind CSS styling
- Responsive design
- Accessibility

## 🔧 Configuration Files

- `vite.config.js` - Vite configuration
- `tailwind.config.js` - Tailwind customization
- `postcss.config.js` - PostCSS plugins
- `package.json` - Dependencies & scripts

## 📄 License

Private project - AKC Workshop

## 👨‍💻 Developer

Dibuat dengan ❤️ menggunakan React + Tailwind CSS + Framer Motion

---

**Happy Coding! 🚀**

Untuk pertanyaan atau issue, silakan buat issue baru atau hubungi developer.
