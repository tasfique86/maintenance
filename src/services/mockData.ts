export const MOCK_USERS = [
  {
    id: "u1",
    username: "33424",
    password: "32423", // In a real app never store plain text passwords
    email: "op@factory.com",
    role: "operator",
    name: "John Doe",
  },
  {
    id: "u2",
    username: "admin",
    password: "password",
    email: "admin@factory.com",
    role: "admin",
    name: "Admin User",
  },
  {
    id: "u3",
    username: "tasfique",
    password: "12345678",
    email: "tr@gmail.com",
    role: "admin",
    name: "Tasfique Rishad",
  },
];

export const MOCK_TOKENS = {
  accessToken: "mock-access-token-xyz-123",
  refreshToken: "mock-refresh-token-abc-789",
};

export const delay = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));
