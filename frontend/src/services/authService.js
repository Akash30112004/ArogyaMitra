import api from "./api";
import { sampleUser } from "../data/sampleData";

const TOKEN_KEY = "arogyamitra_token";
const USER_KEY = "arogyamitra_user";

export const authService = {
  async login(credentials) {
    try {
      const response = await api.post("/login", credentials);
      return response.data;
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
      const response = await api.post("/register", payload);
      return response.data;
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
