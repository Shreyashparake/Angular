import { createContext, useContext, useEffect, useState } from "react";
import { loginApi, registerApi, meApi, logoutApi } from "../api/auth";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Hydrate user on app load
  useEffect(() => {
    let isMounted = true;
    const token = localStorage.getItem("token");

    if (!token) {
      setLoading(false);
      return;
    }

    (async () => {
      try {
        const data = await meApi();
        if (isMounted) setUser(data);
      } catch (err) {
        console.error("Session expired");
        logoutApi(); // API-only (NO reload)
        localStorage.removeItem("token");
        if (isMounted) setUser(null);
      } finally {
        if (isMounted) setLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, []);

  // Register
  const register = async (userData) => {
    return await registerApi(userData);
  };

  // Login
  const login = async (credentials) => {
    const token = await loginApi(credentials);

    // IMPORTANT: token storage must happen here
    localStorage.setItem("token", token);

    const userData = await meApi();
    setUser(userData);

    return userData;
  };

  // Logout
  const logout = async () => {
    try {
      await logoutApi();
    } catch (err) {
      console.warn("Logout API failed");
    } finally {
      localStorage.removeItem("token");
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
