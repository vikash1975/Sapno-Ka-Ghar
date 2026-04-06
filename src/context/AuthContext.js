import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored user on mount
    const storedUser = localStorage.getItem('sapnoghar_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock user data
      const userData = {
        id: 1,
        name: 'Alexandra Sterling',
        email: email,
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBIaZUcZtcQc6tNrFRKKBRUVLvLRDNQNRcAAn98SU_Wxtoa8sQO_puNYS3-WhqG2sQWYeGmGvLI5D3lpnNBY8PGc71Omq7yugckg2Y3HfozeNJkXxHhIWs6IBwQk6SgzffHseAAUWHc9gDYisJakICnjtVIp6b9kbUevavXHQRRonbbdBZH7pBugn8HgQ83xDPuCfJshwWFV7PNEeX-XRy7L6ePz9IbotXPiXBVy03ZI9n55zeoVIRDKnzjzElow4uCazBVSdRn17M',
        membershipType: 'Premium',
        joinedAt: new Date().toISOString()
      };
      
      setUser(userData);
      localStorage.setItem('sapnoghar_user', JSON.stringify(userData));
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Login failed' };
    }
  };

  const register = async (userData) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newUser = {
        id: Date.now(),
        name: `${userData.firstName} ${userData.lastName}`,
        email: userData.email,
        avatar: `https://ui-avatars.com/api/?name=${userData.firstName}+${userData.lastName}&background=f2ca50&color=131313&size=128`,
        membershipType: 'Standard',
        joinedAt: new Date().toISOString()
      };
      
      setUser(newUser);
      localStorage.setItem('sapnoghar_user', JSON.stringify(newUser));
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Registration failed' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sapnoghar_user');
  };

  const updateUser = (userData) => {
    setUser(userData);
    localStorage.setItem('sapnoghar_user', JSON.stringify(userData));
  };

  const value = {
    user,
    login,
    register,
    logout,
    updateUser,
    loading,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
