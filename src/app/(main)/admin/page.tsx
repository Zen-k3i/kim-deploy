"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Users,
  BarChart3,
  Settings,
  Shield,
  Activity,
  AlertCircle,
  TrendingUp,
  Database,
  LogOut,
} from "lucide-react";

const AdminPage = () => {
  const router = useRouter();
  const { user, isLoading, isAdmin, logout } = useAuth();

  // Redirect all users to dashboard
  React.useEffect(() => {
    if (isLoading) return;

    router.push("/dashboard");
  }, [isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const stats = [
    {
      title: "Total Users",
      value: "1,234",
      change: "+12%",
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Active Sessions",
      value: "456",
      change: "+5%",
      icon: Activity,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "System Health",
      value: "99.8%",
      change: "Stable",
      icon: BarChart3,
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Database Size",
      value: "2.4 GB",
      change: "+0.5 GB",
      icon: Database,
      color: "bg-orange-50 text-orange-600",
    },
  ];

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      {/* Header */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">
                Admin Dashboard
              </h1>
              <p className="text-gray-600 mt-1">
                Welcome,{" "}
                <span className="font-semibold text-blue-600">
                  {user.email}
                </span>
              </p>
            </div>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <Card
              key={index}
              className="p-6 hover:shadow-lg transition-shadow duration-300 border-0"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-2">
                    {stat.title}
                  </p>
                  <p className="text-3xl font-bold text-gray-900 mb-2">
                    {stat.value}
                  </p>
                  <p className="text-xs font-semibold text-green-600">
                    {stat.change}
                  </p>
                </div>
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <IconComponent className="w-6 h-6" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* User Management */}
        <Card className="lg:col-span-2 p-8 border-0">
          <div className="flex items-center gap-3 mb-6">
            <Users className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">
              User Management
            </h2>
          </div>
          <p className="text-gray-600 mb-6">
            Manage system users, roles, and permissions
          </p>
          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full justify-start h-12 text-base"
            >
              View All Users
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start h-12 text-base"
            >
              Create New User
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start h-12 text-base"
            >
              Manage Roles & Permissions
            </Button>
          </div>
        </Card>

        {/* System Status */}
        <Card className="p-8 border-0">
          <div className="flex items-center gap-3 mb-6">
            <Activity className="w-6 h-6 text-green-600" />
            <h2 className="text-xl font-bold text-gray-900">System Status</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="text-sm text-gray-700">API Server</span>
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="text-sm text-gray-700">Database</span>
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="text-sm text-gray-700">Cache Server</span>
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
            </div>
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <span className="text-sm text-gray-700">Storage</span>
              <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
            </div>
          </div>
        </Card>
      </div>

      {/* Analytics & Settings */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Analytics */}
        <Card className="lg:col-span-2 p-8 border-0">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="w-6 h-6 text-purple-600" />
            <h2 className="text-2xl font-bold text-gray-900">Analytics</h2>
          </div>
          <p className="text-gray-600 mb-6">
            System performance and user activity insights
          </p>
          <div className="h-64 bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg flex items-center justify-center border-2 border-dashed border-purple-200">
            <div className="text-center">
              <BarChart3 className="w-12 h-12 text-purple-400 mx-auto mb-3 opacity-50" />
              <p className="text-gray-600 text-sm">
                Analytics chart will be displayed here
              </p>
            </div>
          </div>
        </Card>

        {/* Quick Settings */}
        <Card className="p-8 border-0">
          <div className="flex items-center gap-3 mb-6">
            <Settings className="w-6 h-6 text-orange-600" />
            <h2 className="text-xl font-bold text-gray-900">Settings</h2>
          </div>
          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full justify-start h-12 text-base"
            >
              System Configuration
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start h-12 text-base"
            >
              Security Settings
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start h-12 text-base"
            >
              Audit Logs
            </Button>
          </div>
        </Card>
      </div>

      {/* Alerts */}
      <div className="mt-8 p-6 bg-yellow-50 border-l-4 border-yellow-400 rounded-lg flex gap-4">
        <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="font-semibold text-yellow-900 mb-1">
            Important: System Maintenance Scheduled
          </h3>
          <p className="text-sm text-yellow-800">
            A scheduled maintenance window is coming up on{" "}
            <span className="font-semibold">Friday 2:00 AM - 4:00 AM UTC</span>.
            Services may be temporarily unavailable during this time.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
