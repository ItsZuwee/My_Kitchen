import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserRole } from './AuthContext';

export interface ManagedUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  createdAt: string;
}

interface UsersContextType {
  users: ManagedUser[];
  addUser: (user: Omit<ManagedUser, 'id' | 'createdAt'>) => boolean;
  updateUser: (id: string, updates: Partial<Omit<ManagedUser, 'id'>>) => void;
  deleteUser: (id: string) => boolean;
  getUserById: (id: string) => ManagedUser | undefined;
}

const UsersContext = createContext<UsersContextType | undefined>(undefined);

const initialUsers: ManagedUser[] = [
  {
    id: '1',
    name: 'مدیر سیستم',
    email: 'admin@recipe.ir',
    password: 'admin123',
    role: 'admin',
    createdAt: '۱۴۰۴/۱۱/۱۱',
  },
  {
    id: '2',
    name: 'کاربر نمونه',
    email: 'user@recipe.ir',
    password: 'user123',
    role: 'member',
    createdAt: '۱۴۰۴/۱۱/۱۱',
  },
];

export function UsersProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<ManagedUser[]>(() => {
    const saved = localStorage.getItem('users_data');
    return saved ? JSON.parse(saved) : initialUsers;
  });

  useEffect(() => {
    localStorage.setItem('users_data', JSON.stringify(users));
  }, [users]);

  const addUser = (user: Omit<ManagedUser, 'id' | 'createdAt'>): boolean => {
    if (users.some(u => u.email === user.email)) {
      return false;
    }
    
    const now = new Date();
    const persianDate = new Intl.DateTimeFormat('fa-IR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(now);
    
    const newUser: ManagedUser = {
      ...user,
      id: Date.now().toString(),
      createdAt: persianDate,
    };
    setUsers([...users, newUser]);
    return true;
  };

  const updateUser = (id: string, updates: Partial<Omit<ManagedUser, 'id'>>) => {
    setUsers(users.map(u => u.id === id ? { ...u, ...updates } : u));
  };

  const deleteUser = (id: string): boolean => {
    if (id === '1') return false; // Can't delete main admin
    setUsers(users.filter(u => u.id !== id));
    return true;
  };

  const getUserById = (id: string): ManagedUser | undefined => {
    return users.find(user => user.id === id);
  };

  return (
    <UsersContext.Provider
      value={{
        users,
        addUser,
        updateUser,
        deleteUser,
        getUserById,
      }}
    >
      {children}
    </UsersContext.Provider>
  );
}

export function useUsers() {
  const context = useContext(UsersContext);
  if (context === undefined) {
    throw new Error('useUsers must be used within a UsersProvider');
  }
  return context;
}
