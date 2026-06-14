import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000", // Flask backend URL
});

export const loginUser = async (email: string, password: string) => {
  return API.post("/api/login", { email, password });
};


export const registerUser = (
  name: string,
  email: string,
  password: string,
  role: string
) => {
  return axios.post("http://localhost:5000/api/register", {
    name,
    email,
    password,
    role,
  });
};
