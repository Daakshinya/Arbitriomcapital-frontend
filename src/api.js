const API_BASE_URL = "http://127.0.0.1:5000"; // Flask backend URL

// --- Authentication ---
export async function loginUser(email, password) {
  const response = await fetch(`${API_BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return response.json();
}

export async function registerUser(userData) {
  const response = await fetch(`${API_BASE_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  return response.json();
}

// --- Assets ---
export async function getAssets() {
  const response = await fetch(`${API_BASE_URL}/assets`);
  return response.json();
}

export async function uploadAsset(assetData) {
  const response = await fetch(`${API_BASE_URL}/upload`, {
    method: "POST",
    body: assetData, // if it's FormData (for file uploads)
  });
  return response.json();
}
