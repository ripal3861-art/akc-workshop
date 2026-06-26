export const formatRupiah = (number) => {
  if (!number) return 'Rp0';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(number);
};

export const formatDate = (date) => {
  const days = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  
  const d = new Date(date);
  const dayName = days[d.getDay()];
  const day = d.getDate();
  const month = months[d.getMonth()];
  const year = d.getFullYear();
  
  return `${dayName}, ${day} ${month} ${year}`;
};

export const formatTime = (time) => {
  return time.replace('-', ':');
};

export const generateAntrianNumber = (room, booking) => {
  const existingAntrian = JSON.parse(localStorage.getItem('antrianList') || '[]');
  // Filter by room and booking date (not time)
  const bookingDate = booking.split(' ')[0];
  const roomAntrian = existingAntrian.filter(a => 
    a.room === room && 
    a.booking.split(' ')[0] === bookingDate &&
    a.status !== 'completed'
  );
  // Sort by createdAt to ensure proper ordering
  roomAntrian.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  return roomAntrian.length + 1;
};

export const isSlotAvailable = (room, booking) => {
  const existingAntrian = JSON.parse(localStorage.getItem('antrianList') || '[]');
  // Check if exact booking slot is already taken
  const slotTaken = existingAntrian.some(a => 
    a.room === room && 
    a.booking === booking &&
    a.status !== 'completed'
  );
  return !slotTaken;
};

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePhone = (phone) => {
  const re = /^[0-9]{10,13}$/;
  return re.test(phone);
};

export const validatePlat = (plat) => {
  const re = /^[A-Z]{1,2}\s?\d{1,4}\s?[A-Z]{1,3}$/i;
  return re.test(plat);
};
