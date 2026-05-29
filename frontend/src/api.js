import axios from "axios";

const API = axios.create({
  baseURL: "/api",
});

export const getItems = () => API.get("/items");
export const getItem = (id) => API.get(`/items/${id}`);
export const reportItem = (data) => API.post("/items", data);
export const claimItem = (id) => API.patch(`/items/${id}/claim`);
export const deleteItem = (id) => API.delete(`/items/${id}`);
