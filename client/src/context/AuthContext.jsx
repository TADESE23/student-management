import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
} from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const savedRole = localStorage.getItem("role");
    const savedUserId = localStorage.getItem("user_id");
    const savedUsername = localStorage.getItem("username");

    if (savedToken && savedRole && savedUserId) {
      setToken(savedToken);
      setRole(savedRole);
      setUser({ user_id: savedUserId, username: savedUsername });
    }
    setLoading(false);
  }, []);

  const login = ({ token, role, user_id, username }) => {
    localStorage.setItem("token", token);
    localStorage.setItem("role", role);
    localStorage.setItem("user_id", user_id);
    localStorage.setItem("username", username);

    setToken(token);
    setRole(role);
    setUser({ user_id, username });
  };

  const logout = () => {
    localStorage.clear();
    setToken(null);
    setRole(null);
    setUser(null);
  };

  const value = useMemo(
    () => ({ token, user, role, login, logout, loading }),
    [token, user, role, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
