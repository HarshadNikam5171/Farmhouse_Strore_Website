import axios from "axios";

// Backend URL
const API_URL = "http://localhost:8080/api/bookings";

export const getBookings = async () => {
  return await axios.get(API_URL);
};

export const getBookingById = async (id) => {
  return await axios.get(`${API_URL}/${id}`);
};

export const createBooking = async (booking) => {
  return await axios.post(API_URL, booking);
};

export const updateBooking = async (id, booking) => {
  return await axios.put(`${API_URL}/${id}`, booking);
};

export const deleteBooking = async (id) => {
  return await axios.delete(`${API_URL}/${id}`);
};
