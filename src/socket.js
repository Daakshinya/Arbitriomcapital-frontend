// src/socket.js
import { io } from "socket.io-client";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || "http://127.0.0.1:5000";

export const socket = io(BACKEND_URL, {
  withCredentials: true, // needed for cookies/auth
});
