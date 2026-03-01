import axios from "axios";
import {
  clearTokens,
  getRefreshToken,
  setRefreshToken,
  setToken,
} from "../utils/storage";

const API_URL = "https://dev-cdv2.syncross.ai:448/api";

import { MOCK_TOKENS, MOCK_USERS, delay } from "./mockData";

// Toggle this to switch between Real and Mock API
export const MOCK_MODE = true;

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Persistent mock data
let MOCK_TODO_DETAILS: any = null;

// Mock Adapter Function
const mockAdapter = async (config: any) => {
  await delay(800); // Simulate latency

  if (!MOCK_TODO_DETAILS) {
    MOCK_TODO_DETAILS = {
      id: "1",
      title: "Implement flexible UI in QC",
      department: "Standard Product /PES",
      status: "Completed",
      priority: "Normal",
      assignees: [
        {
          id: "u1",
          name: "Nafeu",
          avatar: "https://i.pravatar.cc/150?u=u1",
        },
      ],
      tags: ["Inverter 3", "Inverter 3", "Inverter 3"],
      scheduledDate: "Dec 10, 12:50 PM",
      due: "1d 1h",
      scheduledDue: "2d 5h",
      note: `# TipTap Editor Guide 🚀

Welcome to your new **Rich Text Editor**! This editor supports Markdown input and renders it as rich HTML.

## Features Included:
- **Formatting**: **Bold**, *Italic*, ~~Strikethrough~~, and \`Inline Code\`
- **Lists**: Bullet points and numbered lists
- **Extensions**: Mentions (@name), Highlights, and Tables
- **Task Lists**:
  - [x] Implement Markdown support
  - [ ] Add more extensions

## Data Table Example:

| Feature | Support |
| :--- | :--- |
| Markdown | ✅ Full |
| HTML | ✅ Full |
| Images | ✅ Support Base64 & URL |

> "Simplicity is the ultimate sophistication." — Leonardo da Vinci

---
*Feel free to edit this content to get started!*

***~~<u>![](data:image/jpeg;base64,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)</u>~~***
`,
      activity: [
        {
          id: "a1",
          user: { name: "Nafeu", avatar: "https://i.pravatar.cc/150?u=u1" },
          date: "23 Dec, 2025",
          type: "comment",
          content:
            "New Comment on 'Website Redesign' card: 'Please review the latest changes.'",
        },
        {
          id: "a2",
          user: { name: "Tasfique", avatar: "https://i.pravatar.cc/150?u=u2" },
          date: "2 Jan, 2026",
          type: "comment",
          content: "Okay",
          image: "https://i.imgur.com/7bM5ckS.jpg", // Placeholder robot image
        },
        {
          id: "a3",
          user: { name: "Arman", avatar: "https://i.pravatar.cc/150?u=u3" },
          date: "21 Jan, 2026",
          type: "log", // Empty content log
          content: "",
        },
      ],
    };
  }

  const url = config.url || "";
  const method = config.method?.toLowerCase() || "";

  // LOGIN
  if (url.includes("/auth/login") && method === "post") {
    const { username, password } = JSON.parse(config.data);
    const user = MOCK_USERS.find(
      (u) =>
        (u.username === username || u.email === username) &&
        u.password === password,
    );

    if (user) {
      return {
        data: {
          token: MOCK_TOKENS.accessToken,
          refreshToken: MOCK_TOKENS.refreshToken,
          user: user,
        },
        status: 200,
        statusText: "OK",
        headers: {},
        config,
      };
    } else {
      // Throwing an error for 401
      const error: any = new Error("Request failed with status code 401");
      error.config = config;
      error.response = {
        data: { message: "Invalid credentials" },
        status: 401,
        statusText: "Unauthorized",
        headers: {},
      };
      throw error;
    }
  }

  // DASHBOARD
  if (url.includes("/dashboard") && method === "get") {
    const stats = {
      done: 86,
      inProgress: 34,
      pending: 70,
    };
    const notifications = [
      {
        id: "1",
        type: "success",
        title: "System Update",
        time: "10 min",
        message:
          "New Comment on 'Website Redesign' card: 'Please review the latest changes.'",
      },
      {
        id: "2",
        type: "info",
        title: "New Task",
        time: "25 min",
        message: "You have been assigned a new task: 'Database Optimization'",
      },
      {
        id: "3",
        type: "warning",
        title: "Deadline Approaching",
        time: "1 hour",
        message: "Task 'Frontend Refactor' is due in 3 hours",
      },
      {
        id: "4",
        type: "success",
        title: "Task Completed",
        time: "2 hours",
        message: "Task 'API Integration' marked as done by Sarah",
      },
      {
        id: "5",
        type: "info",
        title: "Meeting Reminder",
        time: "3 hours",
        message: "Daily standup meeting starts in 15 minutes",
      },
      {
        id: "6",
        type: "warning",
        title: "Server Load",
        time: "4 hours",
        message: "High CPU usage detected on production server",
      },
    ];

    return {
      data: {
        stats,
        notifications,
      },
      status: 200,
      statusText: "OK",
      headers: {},
      config,
    };
  }

  // TODOS (List)
  // Ensure we match exactly "/todos" and not "/todos/something"
  if (url.endsWith("/todos") && method === "get") {
    const todos = [
      {
        id: "1",
        department: "Maintenance",
        title: "Check HVAC System",
        tags: ["Inverter 3", "Inverter 3", "Inverter 3"],
        date: "Dec 10, 12:50 PM",
        timeLeft: "1d 1h left",
        priority: "Normal",
        status: "To Do",
      },
      {
        id: "2",
        department: "Electrical",
        title: "Fix Panel B",
        tags: ["Inverter 3", "Inverter 3", "Inverter 3", "Inverter 3"],
        date: "Dec 10, 12:50 PM",
        timeLeft: "1d 1h left",
        priority: "High",
        status: "In Progress",
      },
      {
        id: "3",
        department: "Plumbing",
        title: "Pipe Leakage",
        tags: ["Inverter 3", "Inverter 3", "Inverter 3", "Inverter 3"],
        date: "Dec 10, 12:50 PM",
        timeLeft: "1d 1h left",
        priority: "Normal",
        status: "Hold On",
      },
      {
        id: "4",
        department: "IT Support",
        title: "Update Server",
        tags: ["Inverter 3", "Inverter 3"],
        date: "Dec 10, 12:50 PM",
        timeLeft: "1d 1h left",
        priority: "Normal",
        status: "Completed",
      },
      {
        id: "5",
        department: "Logistics",
        title: "Inventory Check",
        tags: ["Inverter 3", "Inverter 3", "Inverter 3", "Inverter 3"],
        date: "Dec 10, 12:50 PM",
        timeLeft: "1d 1h left",
        priority: "Normal",
        status: "To Do",
      },
    ];

    return {
      data: todos,
      status: 200,
      statusText: "OK",
      headers: {},
      config,
    };
  }

  // TODO DETAILS
  // Match /todos/:id
  const todoDetailsMatch = url.match(/\/todos\/([^/?]+)/);
  if (todoDetailsMatch && method === "get") {
    return {
      data: MOCK_TODO_DETAILS,
      status: 200,
      statusText: "OK",
      headers: {},
      config,
    };
  }

  // UPDATE TODO (PATCH)
  if (todoDetailsMatch && method === "patch") {
    const updateData = JSON.parse(config.data);
    MOCK_TODO_DETAILS = { ...MOCK_TODO_DETAILS, ...updateData };
    return {
      data: {
        message: "Todo updated successfully (Mock)",
        ...MOCK_TODO_DETAILS,
      },
      status: 200,
      statusText: "OK",
      headers: {},
      config,
    };
  }

  // 404 Fallback
  console.warn(`[MockAPI] Unhandled endpoint: ${method.toUpperCase()} ${url}`);
  const error: any = new Error(`Mock Endpoint Not Found: ${url}`);
  error.config = config;
  error.response = {
    data: { message: "Endpoint not implemented in mock mode" },
    status: 404,
    statusText: "Not Found",
    headers: {},
  };
  throw error;
};

// Apply Mock Adapter if MOCK_MODE is on
if (MOCK_MODE) {
  api.defaults.adapter = mockAdapter;
}

// Response interceptor for token refresh
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // Check if originalRequest exists before accessing properties to avoid crashes
    if (
      originalRequest &&
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url?.includes("/auth/login")
    ) {
      originalRequest._retry = true;

      try {
        const refreshToken = await getRefreshToken();
        if (!refreshToken) {
          throw new Error("No refresh token");
        }

        // TODO: Verify the refresh token endpoint and payload structure
        // Assuming a standard /auth/refresh endpoint for now, but might need adjustment
        const response = await axios.post(`${API_URL}/auth/refresh`, {
          refreshToken: refreshToken,
        });

        const { token: newAccessToken, refreshToken: newRefreshToken } =
          response.data;

        if (newAccessToken) {
          await setToken(newAccessToken);
          if (newRefreshToken) {
            await setRefreshToken(newRefreshToken);
          }
          api.defaults.headers.common["Authorization"] =
            `Bearer ${newAccessToken}`;
          originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        // If refresh fails, clear tokens and let the app redirect to login
        await clearTokens();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);

export default api;
