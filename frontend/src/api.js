import axios from "axios";
import { loginUser } from "../api";


const API = axios.create({
  baseURL: "https://ats-linkedin.onrender.com/api"
});

export const LoginUser = async (data) => {
  const res = await API.post("/auth/login", data);
  return res.data;
};

export const registerUser = async (data) => {
  const res = await API.post("/auth/register", data);
  return res.data;
};

export const analyzeResume = async (data) => {
  const token = localStorage.getItem("token");
  const res = await API.post("/resume/analyze", data, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data"
    }
  });
  return res.data;
};

export const analyzeLinkedIn = async (data) => {
  const token = localStorage.getItem("token");
  const res = await API.post("/linkedin/analyze", data, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return res.data;
};