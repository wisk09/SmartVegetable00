import { createContext, useContext, useState, ReactNode } from "react";

export type UserRole = "guest" | "user" | "admin";

interface AuthContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  userName: string;
  setUserName: (name: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  // Default to guest for demo purposes
  const [role, setRole] = useState<UserRole>("guest");
  const [userName, setUserName] = useState("");

  return (
    <AuthContext.Provider value={{ role, setRole, userName, setUserName }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
