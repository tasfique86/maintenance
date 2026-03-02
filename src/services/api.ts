import axios from "axios";
import {
  clearTokens,
  getRefreshToken,
  setRefreshToken,
  setToken,
} from "../utils/storage";

import { MOCK_TOKENS, MOCK_USERS, delay } from "./mockData";

const API_URL = "https://dev-cdv2.syncross.ai:448/api";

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
##Good luck and happy editing! 🎉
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
