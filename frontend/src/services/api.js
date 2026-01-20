import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:3000",
  timeout: 30000, // Office Online may take longer
  headers: { "Content-Type": "application/json" },
});

// Response interceptor for debugging
api.interceptors.response.use(
  (response) => {
    console.log("API Response:", response.config.url, response.status);
    return response;
  },
  (error) => {
    console.error("API Error:", {
      url: error.config?.url,
      status: error.response?.status,
      message: error.message,
      data: error.response?.data,
    });
    return Promise.reject(error);
  }
);

export const openDocument = async () => {
  const response = await api.get("/api/open-document");
  return response.data;
};
