import api from "./api";
import { sampleUser } from "../data/sampleData";

const TOKEN_KEY = "arogyamitra_token";
const USER_KEY = "arogyamitra_user";

export const authService = {
  async login(credentials) {
    try {
      const response = await api.post("/login", credentials);
      const token = response.data?.token || response.data?.access_token;
      const backendUser = response.data?.user;
      const user = backendUser
        ? {
            id: backendUser.id,
            name: backendUser.full_name || backendUser.name || "User",
            email: backendUser.email,
            goal: backendUser.goal || sampleUser.goal
          }
        : null;

      return { token, user };
    } catch (error) {
      if (import.meta.env.DEV) {
        return {
          token: "demo-jwt-token",
          user: { ...sampleUser, email: credentials.email }
        };
      }

      throw error;
    }
  },

  async register(payload) {
    try {
      const response = await api.post("/register", {
        email: payload.email,
        password: payload.password,
        full_name: payload.name
      });

      const token = response.data?.token || response.data?.access_token;
      const backendUser = response.data?.user;
      const user = backendUser
        ? {
            id: backendUser.id,
            name: backendUser.full_name || backendUser.name || payload.name || "User",
            email: backendUser.email,
            goal: payload.goal || sampleUser.goal
          }
        : null;

      return { token, user };
    } catch (error) {
      if (import.meta.env.DEV) {
        return {
          token: "demo-jwt-token",
          user: { ...sampleUser, name: payload.name, email: payload.email, goal: payload.goal || sampleUser.goal }
        };
      }

      throw error;
    }
  },

  setSession(token, user) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  clearSession() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  getToken() {
    return localStorage.getItem(TOKEN_KEY);
  },

  getStoredUser() {
    const value = localStorage.getItem(USER_KEY);
    return value ? JSON.parse(value) : null;
  }
};
