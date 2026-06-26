import { createContext, useContext, useState, useEffect } from 'react';
import { generateAntrianNumber } from '../utils/helpers';

const AntrianContext = createContext();

export const useAntrian = () => {
  const context = useContext(AntrianContext);
  if (!context) {
    throw new Error('useAntrian must be used within AntrianProvider');
  }
  return context;
};

export const AntrianProvider = ({ children }) => {
  const [antrianList, setAntrianList] = useState([]);

  useEffect(() => {
    // Load antrian from localStorage
    const stored = localStorage.getItem('antrianList');
    if (stored) {
      setAntrianList(JSON.parse(stored));
    }
  }, []);

  const saveToStorage = (list) => {
    localStorage.setItem('antrianList', JSON.stringify(list));
  };

  const createAntrian = (data) => {
    const nomorAntrian = generateAntrianNumber(data.room, data.booking);
    
    const newAntrian = {
      id: Date.now().toString(),
      ...data,
      nomorAntrian,
      status: 'register', // register, waiting, ready, payment, completed
      createdAt: new Date().toISOString(),
      spareparts: [],
      totalBiaya: 0
    };

    const updatedList = [...antrianList, newAntrian];
    setAntrianList(updatedList);
    saveToStorage(updatedList);

    return newAntrian;
  };

  const updateAntrianStatus = (id, status) => {
    const updatedList = antrianList.map(a => 
      a.id === id ? { ...a, status } : a
    );
    setAntrianList(updatedList);
    saveToStorage(updatedList);
  };

  const updateAntrianSpareparts = (id, spareparts, totalBiaya) => {
    const updatedList = antrianList.map(a => 
      a.id === id ? { ...a, spareparts, totalBiaya } : a
    );
    setAntrianList(updatedList);
    saveToStorage(updatedList);
  };

  const completePayment = (id, paymentMethod) => {
    const antrian = antrianList.find(a => a.id === id);
    if (!antrian) return;

    // Add to history
    const riwayat = JSON.parse(localStorage.getItem('riwayat') || '[]');
    riwayat.push({
      ...antrian,
      status: 'completed',
      paymentMethod,
      completedAt: new Date().toISOString()
    });
    localStorage.setItem('riwayat', JSON.stringify(riwayat));

    // Remove from antrian list
    const updatedList = antrianList.filter(a => a.id !== id);
    setAntrianList(updatedList);
    saveToStorage(updatedList);
  };

  const getAntrianByRoom = (room) => {
    return antrianList.filter(a => a.room === room);
  };

  const getAntrianByStatus = (status) => {
    return antrianList.filter(a => a.status === status);
  };

  const getCurrentUserAntrian = (userId) => {
    return antrianList.find(a => a.userId === userId && a.status !== 'completed');
  };

  const value = {
    antrianList,
    createAntrian,
    updateAntrianStatus,
    updateAntrianSpareparts,
    completePayment,
    getAntrianByRoom,
    getAntrianByStatus,
    getCurrentUserAntrian
  };

  return (
    <AntrianContext.Provider value={value}>
      {children}
    </AntrianContext.Provider>
  );
};
