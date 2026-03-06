import { useContext } from "react";
import { AuthContext } from "../auth.context";
import { register, login, getMe } from "../services/auth.api";

export const useAuth = () => {
  const context = useContext(AuthContext);
  const { user, setUser, loading, setLoading } = context;

  async function handleRegister({ email, username, password }) {
    setLoading(true);
    const data = await register({ email, username, password });
    setUser(data.user);
    setLoading(false);
  }

  async function handleLogin(username, password) {
    setLoading(true);
    const data = await login({ username, password });
    setUser(data.user);
    setLoading(false);
  }

  async function handleGetMe() {
    setLoading(true);
    const data = await getMe();
    setUser(data.user);
    setLoading(false);
  }

  return {
    handleRegister,
    handleLogin,
    handleGetMe,
    user,
    loading,
  };
};
