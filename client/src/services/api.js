
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Fetch all releases
export const getReleases = async () => {
  const response = await fetch(`${API_BASE_URL}/releases`);

  if (!response.ok) {
    throw new Error("Failed to fetch releases");
  }

  return response.json();
};

// Fetch all incidents
export const getIncidents = async () => {
  const response = await fetch(`${API_BASE_URL}/incidents`);

  if (!response.ok) {
    throw new Error("Failed to fetch incidents");
  }

  return response.json();
};

// Create a new release
export const createRelease = async (releaseData) => {
  const response = await fetch(`${API_BASE_URL}/releases`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(releaseData)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create release");
  }

  return data;
};

// Execute deployment for a release
export const deployRelease = async (releaseId, simulateFailure = false) => {
  const response = await fetch(
    `${API_BASE_URL}/deployments/${releaseId}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ simulateFailure })
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Deployment failed");
  }

  return data;
};
