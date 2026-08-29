import { createContext, useState, useContext } from 'react';
import { profileData } from '../data/profileData';

const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(profileData);

  const updateUser = (newDetails) => {
    setUser((prev) => ({ ...prev, ...newDetails }));
  };

  return (
    <UserContext.Provider value={{ user, updateUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
