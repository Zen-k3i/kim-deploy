"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Bell,
  LayoutDashboard,
  MessageSquare,
  PieChart,
  ChartLine,
  Users,
  UserCircle2,
  LogOut,
} from "lucide-react";
import * as React from "react";

type NavItem = {
  label: string;
  href: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

const mainItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Chat Bot", href: "/chat", icon: MessageSquare },
  { label: "Report", href: "/report", icon: PieChart },
  { label: "Forecasting", href: "/forecast", icon: ChartLine },
];

const userItems: NavItem[] = [{ label: "Users", href: "/manage", icon: Users }];

function Brand() {
  return (
    <Link href="/dashboard" className="no-underline" aria-label="Go to dashboard">
      <div className="flex items-center gap-2 px-2 py-1.5 cursor-pointer">
        <div className="size-8 rounded-md bg-primary/10 grid place-items-center">
          <Image src="/globe.svg" alt="SQLyst" width={18} height={18} />
        </div>
        <span className="font-semibold">SQLyst</span>
      </div>
    </Link>
  );
}

function SidebarSection({
  title,
  items,
}: {
  title?: string;
  items: NavItem[];
}) {
  const pathname = usePathname();
  return (
    <SidebarGroup>
      {title ? <SidebarGroupLabel>{title}</SidebarGroupLabel> : null}
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => {
            const Icon = item.icon;
            // const isActive = pathname?.startsWith(`/ (main )`.trim());
            // Normalize to "/(main)" child routes; pathname will be like "/dashboard"
            const active =
              pathname === item.href || pathname?.startsWith(item.href + "/");
            return (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} className="no-underline">
                  <SidebarMenuButton isActive={active} asChild>
                    <span className="flex items-center gap-2">
                      <Icon />
                      <span>{item.label}</span>
                    </span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

function TopNav({ title }: { title?: string }) {
  return (
    <div className="flex h-16 items-center justify-between px-4">
      <div className="flex items-center gap-3">
        <SidebarTrigger className="-ml-1" />
        <h1 className="text-2xl font-semibold tracking-tight">
          {title ?? "Dashboard"}
        </h1>
      </div>
      <div className="flex items-center gap-3">
        <Button variant="outline" size="icon" aria-label="Notifications">
          <Bell className="size-4" />
        </Button>
        <Separator orientation="vertical" className="h-6" />
        <div className="flex items-center gap-2">
          <div className="size-8 rounded-full bg-primary/10 grid place-items-center">
            <UserCircle2 className="size-5 text-primary" />
          </div>
          <span className="text-sm font-medium hidden sm:block">Admin</span>
        </div>
      </div>
    </div>
  );
}

export default function MainShell({
  children,
  title,
}: {
  children: React.ReactNode;
  title?: string;
}) {
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <Brand />
        </SidebarHeader>
        <SidebarContent>
          <SidebarSection items={mainItems} />
          <SidebarSeparator />
          <SidebarSection title="User Management" items={userItems} />
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <Link href="/profile" className="no-underline">
                <SidebarMenuButton asChild>
                  <span className="flex items-center gap-2 text-sm">
                    <UserCircle2 />
                    <span>My Profile</span>
                  </span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link href="/" className="no-underline">
                <SidebarMenuButton asChild>
                  <span className="flex items-center gap-2 text-sm text-destructive">
                    <LogOut />
                    <span
                      onClick={() => {
                        console.log("logout");
                      }}
                    >
                      Logout
                    </span>
                  </span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset>
        <TopNav title={title} />
        <div className="px-4 pb-6">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
