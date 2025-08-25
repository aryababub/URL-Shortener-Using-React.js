// src/components/Logout.js
import { useAuth } from "../context/AuthContext";

const Logout = () => {
  const { logout } = useAuth();
  return <button onClick={logout}>Logout</button>;
};
