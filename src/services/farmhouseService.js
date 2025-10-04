import axios from "axios";

// Use full backend URL
const API_URL = "http://localhost:8080/api/farmhouses";

export const getFarmhouses = async () => {
  return await axios.get(API_URL);
};

export const getFarmhouseById = async (id) => {
  return await axios.get(`${API_URL}/${id}`);
};

export const createFarmhouse = async (farmhouse) => {
  return await axios.post(API_URL, farmhouse);
};

export const updateFarmhouse = async (id, farmhouse) => {
  return await axios.put(`${API_URL}/${id}`, farmhouse);
};

export const deleteFarmhouse = async (id) => {
  return await axios.delete(`${API_URL}/${id}`);
};
