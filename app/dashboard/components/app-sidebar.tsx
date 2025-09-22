"use client";

import { useChat } from "@/lib/chat-context";
import Image from "next/image";
import LogoKhoaRHM from "@/assets/logo-khoa-rhm.png";
import HIAILogo from "@/assets/hiai-logo.png";
import { navigationItems } from "@/lib/navigation";

import {
  Sidebar,
  SidebarHeader,
  SidebarFooter,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { NavThreads } from "@/app/dashboard/components/nav-threads";
import { NavUser } from "@/app/dashboard/components/nav-user";

export function AppSidebar() {
  const { createThread } = useChat();

  const handleMenuClick = (action?: string) => {
    if (action === "new-chat") {
      createThread("New Chat");
    }
  };

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-border p-4">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <Image
              src={LogoKhoaRHM}
              alt="RHM Logo"
              width={32}
              height={32}
              className="rounded"
            />
            <div>
              <h2 className="text-lg font-semibold">RHM Chatbot</h2>
              <p className="text-xs text-muted-foreground">Powered by HiAI</p>
            </div>
          </div>
          <Image
            src={HIAILogo}
            alt="HiAI Logo"
            width={24}
            height={24}
            className="ml-auto"
          />
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  {item.action ? (
                    <SidebarMenuButton onClick={() => handleMenuClick(item.action)}>
                      <item.icon className="w-4 h-4" />
                      {item.title}
                    </SidebarMenuButton>
                  ) : (
                    <SidebarMenuButton asChild>
                      <a href={item.url}>
                        <item.icon className="w-4 h-4" />
                        {item.title}
                      </a>
                    </SidebarMenuButton>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <NavThreads />
      </SidebarContent>

      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  );
}