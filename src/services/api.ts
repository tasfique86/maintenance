import axios from "axios";
import {
  clearTokens,
  getRefreshToken,
  getToken,
  setRefreshToken,
  setToken,
} from "../utils/storage";

const API_URL = "https://dev-cdv2.syncross.ai:448/api";

import { MOCK_TOKENS, MOCK_USERS, delay } from "./mockData";

// Toggle this to switch between Real and Mock API
export const MOCK_MODE = true;

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Mock Adapter Function
const mockAdapter = async (config: any) => {
  await delay(800); // Simulate latency

  const url = config.url || "";
  const method = config.method?.toLowerCase() || "";

  // LOGIN
  if (url.includes("/auth/login") && method === "post") {
    const { username, password } = JSON.parse(config.data);
    const user = MOCK_USERS.find(
      (u) =>
        (u.username === username || u.email === username) &&
        u.password === password
    );

    if (user) {
      return {
        data: {
          token: MOCK_TOKENS.accessToken,
          refreshToken: MOCK_TOKENS.refreshToken,
          user: user,
        },
        status: 200,
        statusText: "OK",
        headers: {},
        config,
      };
    } else {
      // Throwing an error for 401
      const error: any = new Error("Request failed with status code 401");
      error.config = config;
      error.response = {
        data: { message: "Invalid credentials" },
        status: 401,
        statusText: "Unauthorized",
        headers: {},
      };
      throw error;
    }
  }

  // 404 Fallback
  console.warn(`[MockAPI] Unhandled endpoint: ${method.toUpperCase()} ${url}`);
  const error: any = new Error(`Mock Endpoint Not Found: ${url}`);
  error.config = config;
  error.response = {
    data: { message: "Endpoint not implemented in mock mode" },
    status: 404,
    statusText: "Not Found",
    headers: {},
  };
  throw error;
};

// Apply Mock Adapter if MOCK_MODE is on
if (MOCK_MODE) {
  api.defaults.adapter = mockAdapter;
}

// Request interceptor ONLY for token injection (skipped in mock mode implicitly via adapter but good to keep)
api.interceptors.request.use(
  async (config) => {
    if (!MOCK_MODE) {
      const token = await getToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for token refresh
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // Check if originalRequest exists before accessing properties to avoid crashes
    if (
      originalRequest &&
      error.response?.status === 401 &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      try {
        const refreshToken = await getRefreshToken();
        if (!refreshToken) {
          throw new Error("No refresh token");
        }

        // TODO: Verify the refresh token endpoint and payload structure
        // Assuming a standard /auth/refresh endpoint for now, but might need adjustment
        const response = await axios.post(`${API_URL}/auth/refresh`, {
          refreshToken: refreshToken,
        });

        const { token: newAccessToken, refreshToken: newRefreshToken } =
          response.data;

        if (newAccessToken) {
          await setToken(newAccessToken);
          if (newRefreshToken) {
            await setRefreshToken(newRefreshToken);
          }
          api.defaults.headers.common[
            "Authorization"
          ] = `Bearer ${newAccessToken}`;
          originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        // If refresh fails, clear tokens and let the app redirect to login
        await clearTokens();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
