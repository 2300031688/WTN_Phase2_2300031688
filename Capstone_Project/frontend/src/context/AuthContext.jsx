import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

function readUserFromStorage() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const email = localStorage.getItem("email");
  const userId = localStorage.getItem("userId");
  const fullName = localStorage.getItem("fullName") || "";
  const savedProfile = JSON.parse(localStorage.getItem("userProfile") || "{}");
  if (token && email) {
    return {
      token,
      role,
      email,
      userId,
      fullName: fullName || savedProfile.fullName || "",
    };
  }
  return null;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readUserFromStorage());

  useEffect(() => {
    setUser(readUserFromStorage());
  }, []);

  const login = (data) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("role", data.role);
    localStorage.setItem("email", data.email);
    localStorage.setItem("userId", data.userId);
    if (data.fullName) {
      localStorage.setItem("fullName", data.fullName);
    }
    setUser({
      ...data,
      fullName: data.fullName || localStorage.getItem("fullName") || "",
    });
  };

  const updateProfileName = (name) => {
    if (name) localStorage.setItem("fullName", name);
    setUser((prev) => (prev ? { ...prev, fullName: name } : prev));
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProfileName }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
