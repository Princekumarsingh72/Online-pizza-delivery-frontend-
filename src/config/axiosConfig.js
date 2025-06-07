import axios from "axios";

const baseURL = import.meta.env.VITE_DASHBOARD_BASE_URL;
const isProduction = import.meta.env.VITE_ENVIRONMENT === "production";

export const API = axios.create({
    baseURL,
    withCredentials: isProduction,
});

API.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token") || null;
        if (!isProduction) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);
