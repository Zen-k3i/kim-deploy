// src/app/(main)/manage/page.tsx

"use client"; // Add this line at the top

import React from "react";
import { UserManagementTable } from "@/components/user-management";

const ManagePage = () => {
  // You can fetch real users here
  // const [users, setUsers] = useState<User[]>([]);

  const handleAddUser = () => {
    // Handle add user logic
    console.log("Add user clicked");
  };

  const handleViewUser = (userId: string) => {
    // Handle view user logic
    console.log("View user:", userId);
  };

  const handleDeleteUser = (userId: string) => {
    // Handle delete user logic
    console.log("Delete user:", userId);
    // You can add confirmation dialog here
  };

  return (
    <div className="w-full h-[calc(100vh-124px)] overflow-y-auto">
      <UserManagementTable
        onAddUser={handleAddUser}
        onViewUser={handleViewUser}
        onDeleteUser={handleDeleteUser}
      />
    </div>
  );
};

export default ManagePage;
