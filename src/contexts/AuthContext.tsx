"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { mockCurrentUser, mockStateAdmin } from "@/lib/mock";

type UserRole = "campus_admin" | "state_admin";

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  campusName?: string | null;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, role: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: async () => {},
  logout: async () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Mock initializing session from local storage
    const storedUser = localStorage.getItem("garuda_mock_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, roleRequested: string) => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    // Convert old UI role to new mock role format
    const isCampus = roleRequested === "Campus Admin" || roleRequested === "campus_admin";
    
    const mockUserSelected = isCampus ? mockCurrentUser : mockStateAdmin;
    
    const newUser: User = {
      id: mockUserSelected.id,
      name: mockUserSelected.name,
      email: email || mockUserSelected.email, // Use typed email or fallback to mock
      role: mockUserSelected.role,
      campusName: mockUserSelected.campus_name,
    };
    
    setUser(newUser);
    localStorage.setItem("garuda_mock_user", JSON.stringify(newUser));
    setLoading(false);
    
    // Role-based routing
    if (isCampus) {
      router.push("/dashboard");
    } else {
      router.push("/state-overview");
    }
  };

  const logout = async () => {
    setUser(null);
    localStorage.removeItem("garuda_mock_user");
    router.push("/login");
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
