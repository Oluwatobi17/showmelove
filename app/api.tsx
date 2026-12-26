import axios, { type AxiosInstance, type AxiosError, type InternalAxiosRequestConfig } from "axios";
import { ACCESS_TOKEN } from "./constants";

export const apiUrl = "http://127.0.0.1:8000";
// export const apiUrl = "https://showmelove-backend.vercel.app";

const api: AxiosInstance = axios.create({
  baseURL: apiUrl,
});

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
    if (typeof window !== "undefined") {
      const token: string | null = localStorage.getItem(ACCESS_TOKEN);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error: AxiosError): Promise<never> => {
    return Promise.reject(error);
  }
);

export default api;