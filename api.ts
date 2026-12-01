import axios from "axios";

const API_URL = "https://pipelinex-7xsq.onrender.com";

export const api = axios.create({ baseURL: API_URL });

const KEY = "plx_token"; // token only; passwords and secrets are never stored in the browser

api.interceptors.request.use((c) => {
  const t = sessionStorage.getItem(KEY) || localStorage.getItem(KEY);
  if (t) c.headers.Authorization = `Bearer ${t}`;
  return c;
});

export const errMsg = (e: any) =>
  e?.response?.data?.error || "Could not reach the server. Is the API running?";

export const setSession = (token: string | null, remember = false) => {
  sessionStorage.removeItem(KEY);
  localStorage.removeItem(KEY);
  if (token) (remember ? localStorage : sessionStorage).setItem(KEY, token);
};

export const hasSession = () =>
  !!(sessionStorage.getItem(KEY) || localStorage.getItem(KEY));