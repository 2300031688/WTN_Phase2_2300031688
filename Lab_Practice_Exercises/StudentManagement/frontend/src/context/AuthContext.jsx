import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

function readUser() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const email = localStorage.getItem("email");
  const userId = localStorage.getItem("userId");
  const fullName = localStorage.getItem("fullName") || "";
  return token && email ? { token, role, email, userId, fullName } : null;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readUser());

  const login = (data) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("role", data.role);
    localStorage.setItem("email", data.email);
    localStorage.setItem("userId", data.userId);
    if (data.fullName) localStorage.setItem("fullName", data.fullName);
    setUser(data);
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
