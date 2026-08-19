import axios from "axios";

const API = axios.create({
  baseURL: "https://localhost:7099/api",
});

export default API;