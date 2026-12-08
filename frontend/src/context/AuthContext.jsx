import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Restore session from localStorage so page refresh keeps the user logged in
  const [token, setToken] = useState(() => localStorage.getItem('sp_token') || null);
  const [customer, setCustomer] = useState(() => {
    const saved = localStorage.getItem('sp_customer');
    return saved ? JSON.parse(saved) : null;
  });

  const role = customer ? customer.role : null;

  const login = (newToken, customerData) => {
    setToken(newToken);
    setCustomer(customerData);
    localStorage.setItem('sp_token', newToken);
    localStorage.setItem('sp_customer', JSON.stringify(customerData));
  };

  const logout = () => {
    setToken(null);
    setCustomer(null);
    localStorage.removeItem('sp_token');
    localStorage.removeItem('sp_customer');
  };

  return (
    <AuthContext.Provider value={{ customer, token, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
