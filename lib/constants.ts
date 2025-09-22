// Application constants

export const APP_CONFIG = {
  name: "RHM Chatbot",
  description: "A medical chatbot powered by HiAI Vietnam",
  version: "0.1.0",
} as const;

export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
  timeout: 30000,
} as const;

export const ROUTES = {
  home: "/",
  login: "/login",
  dashboard: "/dashboard",
  newChat: "/dashboard/new-chat",
  search: "/dashboard/search",
  settings: "/dashboard/settings",
} as const;