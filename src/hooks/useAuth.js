import { useState, useEffect } from 'react';
// Placeholder Firebase auth
// import { auth } from '../config/firebase';

const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Placeholder: simulate auth check
    setTimeout(() => {
      setUser(null); // No user logged in
      setLoading(false);
    }, 1000);
  }, []);

  const login = (email, password) => {
    // Placeholder login
    console.log('Login:', email, password);
    setUser({ email });
  };

  const logout = () => {
    setUser(null);
  };

  return { user, loading, login, logout };
};

export default useAuth;