import { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ADMIN_CREDENTIALS } from '../data/dummy';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password, userType) => {
    // Admin login
    if (userType === 'admin') {
      if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
        const adminUser = {
          id: 'admin',
          email: email,
          type: 'admin',
          nama: 'Admin AKC'
        };
        setUser(adminUser);
        localStorage.setItem('user', JSON.stringify(adminUser));
        navigate('/admin');
        return { success: true };
      } else {
        return { success: false, error: 'Email atau password admin salah' };
      }
    }

    // Customer login
    const customers = JSON.parse(localStorage.getItem('customers') || '[]');
    const customer = customers.find(c => c.email === email && c.password === password);
    
    if (customer) {
      const customerUser = {
        ...customer,
        type: 'customer'
      };
      setUser(customerUser);
      localStorage.setItem('user', JSON.stringify(customerUser));
      navigate('/dashboard');
      return { success: true };
    } else {
      return { success: false, error: 'Email atau password salah' };
    }
  };

  const register = (data) => {
    const customers = JSON.parse(localStorage.getItem('customers') || '[]');
    
    // Check if email already exists
    if (customers.find(c => c.email === data.email)) {
      return { success: false, error: 'Email sudah terdaftar' };
    }

    const newCustomer = {
      id: Date.now().toString(),
      ...data,
      type: 'customer',
      createdAt: new Date().toISOString()
    };

    customers.push(newCustomer);
    localStorage.setItem('customers', JSON.stringify(customers));

    const customerUser = { ...newCustomer };
    delete customerUser.password;
    
    setUser(customerUser);
    localStorage.setItem('user', JSON.stringify(customerUser));
    navigate('/dashboard');
    
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    navigate('/login');
  };

  const updateProfile = (data) => {
    const customers = JSON.parse(localStorage.getItem('customers') || '[]');
    const index = customers.findIndex(c => c.id === user.id);
    
    if (index !== -1) {
      customers[index] = { ...customers[index], ...data };
      localStorage.setItem('customers', JSON.stringify(customers));
      
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      return { success: true };
    }
    
    return { success: false, error: 'Gagal update profile' };
  };

  const value = {
    user,
    login,
    register,
    logout,
    updateProfile,
    loading,
    isAdmin: user?.type === 'admin',
    isCustomer: user?.type === 'customer'
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
