import axios from "axios";
const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://127.0.0.1:5000";

export async function registerUser(data: any) {
  const res = await axios.post(`${API_BASE}/api/register`, data);
  return res.data;
}

export async function loginUser(data: any) {
  const res = await axios.post(`${API_BASE}/api/login`, data);
  return res.data;
}

export async function coWrite(text: string, tone: string, email: string) {
  const res = await axios.post(`${API_BASE}/api/coWrite?email=${email}`, { text, tone });
  return res.data;
}

export async function getHistory(email: string) {
  const res = await axios.get(`${API_BASE}/api/history?email=${email}`);
  return res.data;
}
