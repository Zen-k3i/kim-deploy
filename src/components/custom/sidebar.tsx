"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import LogoutDialog from "@/components/custom/logout_dailog";
import {
  SaxCategory2Linear,
  SaxMessageQuestionLinear,
  SaxDocumentText1Outline,
  SaxTrendUpLinear,
  SaxSidebarLeftOutline,
  SaxSidebarRightOutline,
  SaxProfile2UserOutline,
  SaxProfileCircleOutline,
  SaxLogoutOutline,
} from "@meysam213/iconsax-react";

const Tooltip = ({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) => (
  <div className="relative group">
    {children}
    <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10 shadow-md">
      {label}
    </div>
  </div>
);

// Main Sidebar Component
export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { isAdmin, logout } = useAuth();

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  type SidebarItem = {
    name: string;
    icon: React.ComponentType<{
      width?: number;
      height?: number;
      className?: string;
    }>;
    href: string;
    isLogout?: boolean;
  };

  const navItems: SidebarItem[] = [
    { name: "Dashboard", icon: SaxCategory2Linear, href: "/dashboard" },
    { name: "Chat Bot", icon: SaxMessageQuestionLinear, href: "/chat" },
    { name: "Report", icon: SaxDocumentText1Outline, href: "/report" },
    { name: "Forecasting", icon: SaxTrendUpLinear, href: "/forecast" },
  ];

  const userManagementItems: SidebarItem[] = [
    { name: "Users", icon: SaxProfile2UserOutline, href: "/manage" },
  ];

  const bottomItems: SidebarItem[] = [
    { name: "My Profile", icon: SaxProfileCircleOutline, href: "/profile" },
    { name: "Logout", icon: SaxLogoutOutline, isLogout: true, href: "/" },
  ];

  const NavLink = ({ item }: { item: SidebarItem }) => {
    const isLogout = item.isLogout || false;
    const isActive =
      !isLogout &&
      (pathname === item.href || pathname.startsWith(item.href + "/"));
    !isLogout &&
      (pathname === item.href || pathname.startsWith(item.href + "/"));

    const linkClasses = `
            flex items-center px-2 py-1 rounded-lg cursor-pointer transition-colors duration-200
            ${isCollapsed ? "justify-center" : ""}
            ${
              isActive
                ? "bg-blue-500 text-white"
                : isLogout
                ? "text-red-500 hover:bg-red-50"
                : "text-gray-600 hover:bg-gray-100"
            }
        `;

    const iconClasses = `
             transition-transform duration-200 text-xl 
              ${
                isActive
                  ? "text-white"
                  : isLogout && !isActive
                  ? "text-red-500"
                  : "text-gray-800"
              }
          `;

    const handleClick = (e: React.MouseEvent) => {
      if (isLogout) {
        e.preventDefault();
        setShowLogoutConfirm(true);
      }
    };

    const content = (
      <Link href={item.href} onClick={handleClick} className={linkClasses}>
        <div className="w-8 h-8 flex items-center justify-center">
          <item.icon className={iconClasses} />
        </div>
        {!isCollapsed && <span className="ml-4 font-medium">{item.name}</span>}
      </Link>
    );

    return isCollapsed ? (
      <Tooltip label={item.name}>{content}</Tooltip>
    ) : (
      content
    );
  };

  return (
    <div className="bg-primary-background p-5 pr-2.5 h-full ">
      <aside
        className={` relative flex flex-col h-full bg-white border border-gray-100 rounded-lg transition-all duration-300 ease-in-out p-2 ${
          isCollapsed ? "w-20" : "w-64"
        }`}
      >
        <div
          className={` pb-2 flex items-center justify-center ${
            isCollapsed ? "px-4 py-7" : "p-7"
          }`}
        >
          <div
            className={`flex items-center justify-center overflow-hidden transition-all select-none`}
            onDragStart={(e) => e.preventDefault()}
            onMouseDown={(e) => e.preventDefault()}
            unselectable="on"
          >
            <Link
              href="/dashboard"
              aria-label="Go to dashboard"
              className="select-none cursor-pointer"
            >
              <Image
                src={isCollapsed ? "/logo.svg" : "/SQLyst-logo.png"}
                alt="SQLyst"
                width={isCollapsed ? 20 : 130}
                height={isCollapsed ? 20 : 130}
                draggable={false}
                onDragStart={(e) => e.preventDefault()}
                className="select-none"
              />
            </Link>
          </div>
        </div>

        <button
          onClick={toggleSidebar}
          className="absolute text-xl -right-14 top-4 p-2 bg-white shadow rounded-md hover:bg-gray-50 transition-colors cursor-pointer"
        >
          {isCollapsed ? (
            <SaxSidebarRightOutline width={24} height={24} />
          ) : (
            <SaxSidebarLeftOutline width={24} height={24} />
          )}
        </button>

        <nav className="flex-1 px-3 mt-8 space-y-2">
          <hr className="border mb-3" />
          <div
            className={`px-3 pt-4 pb-2 transition-opacity flex items-center ${
              isCollapsed ? "justify-center" : ""
            }`}
          >
            {isCollapsed ? (
              <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
            ) : (
              <span className="text-xs font-semibold text-gray-400 uppercase">
                Main
              </span>
            )}
          </div>
          {navItems.map((item) => (
            <NavLink key={item.name} item={item} />
          ))}

          {isAdmin && (
            <>
              <div
                className={`px-3 pt-4 pb-2 transition-opacity flex items-center ${
                  isCollapsed ? "justify-center" : ""
                }`}
              >
                {isCollapsed ? (
                  <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                ) : (
                  <span className="text-xs font-semibold text-gray-400 uppercase">
                    Manage
                  </span>
                )}
              </div>

              <div className={`${isCollapsed ? "pt-2" : ""}`}>
                {userManagementItems.map((item) => (
                  <NavLink key={item.name} item={item} />
                ))}
              </div>
            </>
          )}
        </nav>

        <div className="px-3 pb-10 space-y-2">
          <hr className="border mb-3" />
          {bottomItems.map((item) => (
            <NavLink key={item.name} item={item} />
          ))}
        </div>
      </aside>
      <LogoutDialog
        open={showLogoutConfirm}
        onOpenChange={setShowLogoutConfirm}
        onConfirm={() => {
          setShowLogoutConfirm(false);
          try {
            logout();
          } catch {}
          router.replace("/");
        }}
      />
    </div>
  );
}
