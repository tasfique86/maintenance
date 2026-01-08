import { clearTokens, setRefreshToken, setToken } from "../utils/storage";
import api from "./api";

export interface LoginResponse {
  token: string; // Access Token
  refreshToken: string;
}

export const login = async (
  username: string,
  password: string
): Promise<LoginResponse> => {
  const response = await api.post("/auth/login", {
    username,
    password,
  });

  const { token, refreshToken } = response.data;
  await setToken(token);
  await setRefreshToken(refreshToken);

  return response.data;
};

export const logout = async () => {
  // Optional: Call backend logout if exists
  await clearTokens();
};
