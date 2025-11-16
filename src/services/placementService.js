import axios from "axios";

const API = import.meta.env.VITE_API_BASE_URL + "/api/placements";

export const getAllPlacements = () => axios.get(API);
export const addPlacement = (data) => axios.post(API, data);
export const updatePlacement = (id, data) => axios.put(`${API}/${id}`, data);
export const deletePlacement = (id) => axios.delete(`${API}/${id}`);
export const getPlacementById = (id) => axios.get(`${API}/${id}`);


