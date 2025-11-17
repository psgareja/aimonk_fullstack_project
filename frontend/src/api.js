import axios from "axios";
const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const fetchTrees = () => axios.get(`${API}/trees`);
export const saveTree = (tree) => axios.post(`${API}/trees`, tree);
export const updateTree = (id, tree) => axios.put(`${API}/trees/${id}`, tree);