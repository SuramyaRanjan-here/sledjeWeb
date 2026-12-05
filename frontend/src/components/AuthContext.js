import React, { createContext, useState, useContext, useEffect } from "react";

const AuthContext = createContext();

// ====== TOGGLE THIS FLAG FOR TEST MODE ======
const TEST_MODE = true; // Set to true to bypass login locally, false for live backend mode
// ============================================

export const isTestMode = () => TEST_MODE;

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  // Check authentication status on app load
  useEffect(() => {
    if (isTestMode()) {
      setIsAuthenticated(true);
      setUser({ name: "Test User", email: "test@example.com" }); // Fake user data for testing pages
    } else {
      const storedAuth = localStorage.getItem("isAuthenticated");
      const storedUser = localStorage.getItem("user");
      setIsAuthenticated(storedAuth === "true");
      setUser(storedUser ? JSON.parse(storedUser) : null);
    }
  }, []);

  const login = (data) => {
    setIsAuthenticated(true);
    if (isTestMode()) {
      setUser({ name: "Test User", email: "test@example.com" });
    } else {
      setUser(data.user);
      localStorage.setItem("token", data.user.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("isAuthenticated", "true");
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    if (!isTestMode()) {
      localStorage.removeItem("isAuthenticated");
      localStorage.removeItem("user");
      localStorage.removeItem("token");
    }
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);