import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../api/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const json = await AsyncStorage.getItem('user');
      if (json) setUser(JSON.parse(json));
      setLoading(false);
    };
    load();
  }, []);

  const register = async (name, email, password) => {
    const res = await api.post('/users', { name, email, password });
    setUser(res.data);
    await AsyncStorage.setItem('user', JSON.stringify(res.data));
    return res.data;
  };

  const login = async (email, password) => {
    const res = await api.get(`/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`);
    if (res.data.length > 0) {
      setUser(res.data[0]);
      await AsyncStorage.setItem('user', JSON.stringify(res.data[0]));
      return res.data[0];
    } else {
      throw new Error('Invalid credentials');
    }
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
