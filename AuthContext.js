import React, { createContext, useState, useContext, useEffect } from "react";

// Step 1: Create the context
const AuthContext = createContext();

// Step 2: Create the provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Load user from local storage on refresh
  useEffect(() => {
    const storedUser = localStorage.getItem("authUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Login function
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("authUser", JSON.stringify(userData));
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem("authUser");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Step 3: Shortcut to use the context easily
export const useAuth = () => useContext(AuthContext);
