import axios from "axios";

export const OPS_ACCESS_TOKEN_KEY = "opsAccessToken";
export const OPS_REFRESH_TOKEN_KEY = "opsRefreshToken";

export function getOpsApiBase() {
  const env = process.env.REACT_APP_OPS_API_URL;
  if (env) {
    const trimmed = env.replace(/\/$/, "");
    if (trimmed.startsWith("http")) {
      return trimmed;
    }
    if (typeof window !== "undefined") {
      const path = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
      return `${window.location.origin}${path}`;
    }
    return trimmed;
  }
  if (typeof window !== "undefined") {
    return `${window.location.origin}/api/v1`;
  }
  return "http://localhost:8000/api/v1";
}

const client = axios.create({
  baseURL: getOpsApiBase(),
  headers: { "Content-Type": "application/json" },
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem(OPS_ACCESS_TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

client.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    if (!error.response || original?._skipAuthRetry) {
      return Promise.reject(error);
    }
    if (error.response.status === 401 && !original._retry) {
      original._retry = true;
      const refresh = localStorage.getItem(OPS_REFRESH_TOKEN_KEY);
      if (refresh) {
        try {
          const { data } = await axios.post(
            `${getOpsApiBase()}/token/refresh/`,
            { refresh },
            { headers: { "Content-Type": "application/json" } }
          );
          localStorage.setItem(OPS_ACCESS_TOKEN_KEY, data.access);
          original.headers.Authorization = `Bearer ${data.access}`;
          return client(original);
        } catch {
          /* fall through to logout */
        }
      }
      localStorage.removeItem(OPS_ACCESS_TOKEN_KEY);
      localStorage.removeItem(OPS_REFRESH_TOKEN_KEY);
      if (!window.location.pathname.startsWith("/ops/login")) {
        window.location.replace("/ops/login");
      }
    }
    return Promise.reject(error);
  }
);

function cleanParams(obj = {}) {
  const out = {};
  Object.entries(obj).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") {
      out[k] = v;
    }
  });
  return out;
}

async function login(username, password) {
  const { data } = await axios.post(
    `${getOpsApiBase()}/token/`,
    { username, password },
    { headers: { "Content-Type": "application/json" } }
  );
  localStorage.setItem(OPS_ACCESS_TOKEN_KEY, data.access);
  if (data.refresh) {
    localStorage.setItem(OPS_REFRESH_TOKEN_KEY, data.refresh);
  }
  return data;
}

function logout() {
  localStorage.removeItem(OPS_ACCESS_TOKEN_KEY);
  localStorage.removeItem(OPS_REFRESH_TOKEN_KEY);
}

function getOverview() {
  return client.get("/ops/overview/");
}

function getHealth() {
  return client.get("/ops/health/");
}

function getChatLogs(params = {}) {
  return client.get("/ops/chat-logs/", { params: cleanParams(params) });
}

function getVoiceLogs(params = {}) {
  return client.get("/ops/voice-sessions/", { params: cleanParams(params) });
}

function getAutomationRuns(params = {}) {
  return client.get("/ops/automation-runs/", { params: cleanParams(params) });
}

function getLeads(params = {}) {
  return client.get("/ops/leads/", { params: cleanParams(params) });
}

function getProjects(params = {}) {
  return client.get("/ops/projects/", { params: cleanParams(params) });
}

function getErrorLogs(params = {}) {
  return client.get("/ops/errors/", { params: cleanParams(params) });
}

function getUsageLogs(params = {}) {
  return client.get("/ops/usage/", { params: cleanParams(params) });
}

function getCosts(params = {}) {
  return client.get("/ops/costs/", { params: cleanParams(params) });
}

function getReviewQueue(params = {}) {
  return client.get("/ops/review-queue/", { params: cleanParams(params) });
}

function updateReviewItem(id, payload) {
  return client.patch(`/ops/review-queue/${id}/`, payload);
}

export const opsApi = {
  login,
  logout,
  getOverview,
  getHealth,
  getChatLogs,
  getVoiceLogs,
  getAutomationRuns,
  getLeads,
  getProjects,
  getErrorLogs,
  getUsageLogs,
  getCosts,
  getReviewQueue,
  updateReviewItem,
};

export function hasOpsToken() {
  return Boolean(localStorage.getItem(OPS_ACCESS_TOKEN_KEY));
}
