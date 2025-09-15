import axios from "axios";

// Use correct API URL depending on environment
const API_URL = import.meta.env.VITE_API_URL;
  // import.meta.env.MODE === "development"
  //   ? import.meta.env.VITE_API_URL       // local
  //   : import.meta.env.VITE_API_URL_DOCKER; // docker

const API_KEY = import.meta.env.VITE_API_KEY;

const api = axios.create({
  baseURL: API_URL,
  headers: { "X-API-KEY": API_KEY }
});

// Employee API endpoints
export const getEmployees = (params) => api.get("", { params });
export const getEmployee = (id) => api.get(`/${id}`);
export const createEmployee = (data) =>
  api.post("", data, { headers: { "Content-Type": "application/json" } });

export const updateEmployee = (id, data) => {
  // Remove id before sending
  const { id: _remove, ...payload } = data;
  return api.put(`/${id}`, payload, {
    headers: { "Content-Type": "application/json" }
  });
};

export const deleteEmployee = (id) => api.delete(`/${id}`);

