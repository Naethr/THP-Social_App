const API_URL = import.meta.env.VITE_API_URL || "http://localhost:1337";

export const getStoredToken = () => {
  try {
    return localStorage.getItem("jwt");
  } catch {
    return null;
  }
};

export const setStoredToken = (token) => {
  try {
    if (token) {
      localStorage.setItem("jwt", token);
    } else {
      localStorage.removeItem("jwt");
    }
  } catch {
    // The Jotai auth state still keeps the current in-memory session.
  }
};

export const apiRequest = async (
  path,
  {
    token = getStoredToken(),
    body,
    headers: customHeaders,
    ...requestOptions
  } = {}
) => {
  const headers = {
    ...(body ? { "Content-Type": "application/json" } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...customHeaders
  };

  const response = await fetch(`${API_URL}${path}`, {
    ...requestOptions,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });

  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.error || `Request failed with status ${response.status}`);
    error.status = response.status;
    throw error;
  }

  return data;
};
