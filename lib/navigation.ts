import { Home, Search, Settings, MessageCircleMore, LucideIcon } from "lucide-react";
import { ROUTES } from "./constants";

export interface NavigationItem {
  title: string;
  url: string;
  icon: LucideIcon;
  action?: string;
}

export const navigationItems: NavigationItem[] = [
  {
    title: "Trang chủ",
    url: ROUTES.dashboard,
    icon: Home,
  },
  {
    title: "Đoạn chat mới",
    url: ROUTES.newChat,
    icon: MessageCircleMore,
    action: "new-chat"
  },
  {
    title: "Tìm kiếm đoạn chat",
    url: ROUTES.search,
    icon: Search,
  },
  {
    title: "Cài đặt",
    url: ROUTES.settings,
    icon: Settings,
  },
];

export const userData = {
  name: "Tôn Thất Tùng",
  email: "tungtt@example.com",
  avatar: "https://github.com/shadcn.png",
};