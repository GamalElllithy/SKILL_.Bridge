import axios from "axios";

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "https://api.skillbridge.local",
  timeout: 8000
});

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function mockResponse(payload, config = {}) {
  const { delay = 500, shouldFail = false } = config;
  await sleep(delay);

  if (shouldFail) {
    throw new Error("The mock API failed. Replace the mock layer or retry the request.");
  }

  return {
    data: payload,
    meta: {
      source: "mock",
      baseURL: apiClient.defaults.baseURL
    }
  };
}
