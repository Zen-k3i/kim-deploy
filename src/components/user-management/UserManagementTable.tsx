// src/components/user-management/UserManagementTable.tsx

"use client";

import React, { useEffect, useState } from "react";
import { UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { StatusBadge } from "./StatusBadge";
import { UserManagementProps, User } from "./types";
import { mockUsers } from "@/lib/user-management/user_mangement_mock";
import Image from "next/image";
import { CreateUserDialog } from "./CreateUserDialog";
import { UserCreatedDialog } from "./UserCreatedDialog";
import { ResetPasswordDialog } from "./ResetPasswordDialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ConfirmActionDialog } from "@/components/ui/confirm-action-dialog";

export function UserManagementTable({
  users = [],
  onAddUser,
  onViewUser,
  onDeleteUser,
  isLoading = false,
}: UserManagementProps) {
  // Keep a local, in-memory copy we can mutate. Refresh will reset.
  const initialUsers = users.length > 0 ? users : mockUsers;
  const [localUsers, setLocalUsers] = useState<User[]>(initialUsers);
  const [openCreateUserDialog, setOpenCreateUserDialog] = useState(false);
  const [userCreated, setUserCreated] = useState<User | null>(null);
  const [tempPassword, setTempPassword] = useState<string>("");
  const [openUserCreatedDialog, setOpenUserCreatedDialog] = useState(false);
  const [openUpdateUserDialog, setOpenUpdateUserDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | undefined>(undefined);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [confirmDeactivateOpen, setConfirmDeactivateOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmActivateOpen, setConfirmActivateOpen] = useState(false);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName[0]}${lastName[0]}`.toUpperCase();
  };

  const handleView = (userId: string) => {
    if (onViewUser) {
      onViewUser(userId);
    } else {
      console.log("View user:", userId);
    }
  };

  const handleDelete = (userId: string) => {
    const u = localUsers.find((u) => u.id === userId);
    setSelectedUser(u);
    setConfirmDeleteOpen(true);
  };

  const handleAddUser = () => {
    setOpenCreateUserDialog(true);
    if (onAddUser) {
      onAddUser();
    }
  };

  const handleMore = (userId: string) => {
    console.log("More user:", userId);
  };

  const handleEditUser = (userId: string) => {
    const u = localUsers.find((u) => u.id === userId);
    setSelectedUser(u);
    setOpenUpdateUserDialog(true);
  };

  const handleActivateUser = (userId: string) => {
    const u = localUsers.find((u) => u.id === userId);
    setSelectedUser(u);
    setConfirmActivateOpen(true);
  };

  const handleDeactivateUser = (userId: string) => {
    const u = localUsers.find((u) => u.id === userId);
    setSelectedUser(u);
    setConfirmDeactivateOpen(true);
  };

  const handleResetPassword = (userId: string) => {
    const u = localUsers.find((u) => u.id === userId);
    setSelectedUser(u);
    setResetDialogOpen(true);
  };

  const handleCreatedUser = async (payload: {
    user: User;
    tempPassword: string;
  }) => {
    setIsProcessing(true);
    // Simulate network call
    await new Promise((r) => setTimeout(r, 600));
    setLocalUsers((prev) => [...prev, { ...payload.user }]);
    setIsProcessing(false);
    setUserCreated(payload.user);
    setTempPassword(payload.tempPassword);
    setOpenUserCreatedDialog(true);
  };

  return (
    <div className="w-full space-y-6 p-6 bg-white rounded-[var(--radius-xl)]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-semibold text-gray-900">All Users</h1>
          <p className="text-gray-500 mt-1">View and manage user accounts</p>
        </div>
        {/* <div>
          <h1 className="text-h4 font-bold text-foreground">All Users</h1>
          <p className="text-p2 text-muted-foreground mt-1">
            View and manage user accounts
          </p>
        </div> */}
        <Button onClick={handleAddUser} size="default">
          <UserPlus className="w-4 h-4" />
          Add User
        </Button>
      </div>

      <div className="rounded-lg overflow-hidden">
        <div className="overflow-x-auto overflow-y-auto scrollbar-hide max-h-[calc(100vh-300px)]">
          <table className="default w-full min-w-[1000px]">
            <thead className="sticky top-0 z-10">
              <tr>
                <th className="w-20 pe-6 text-left">No</th>
                <th className="w-64 px-6 text-left">User</th>
                <th className="w-24 px-4 text-left">Gender</th>
                <th className="w-64 px-6 text-left">Email</th>
                <th className="w-40 px-6 text-left">Status</th>
                <th className="w-40 px-5 text-left">Created At</th>
                <th className="w-24 px-6 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td
                    colSpan={7}
                    className="text-left py-8 text-muted-foreground"
                  >
                    Loading users...
                  </td>
                </tr>
              ) : localUsers.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="text-left py-8 text-muted-foreground"
                  >
                    No users found
                  </td>
                </tr>
              ) : (
                localUsers.map((user, index) => (
                  <tr
                    key={user.id}
                    className="group hover:bg-muted/50 border-b border-gray-200"
                  >
                    <td className="w-20 pe-6 font-medium text-foreground px-6">
                      {index + 1}
                    </td>
                    <td className="w-64 px-6">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={user.avatarUrl} />
                          <AvatarFallback className="bg-blue-500 text-white text-sm">
                            {getInitials(user.firstName, user.lastName)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium text-foreground">
                          {user.firstName} {user.lastName}
                        </span>
                      </div>
                    </td>
                    <td className="w-24 text-left text-foreground">
                      {user.gender}
                    </td>
                    <td className="w-64 text-foreground px-6">
                      <div className="relative inline-flex items-center">
                        <button
                          onClick={() => handleResetPassword(user.id)}
                          className="cursor-pointer p-1 absolute -left-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 focus:opacity-100 focus-visible:opacity-100 transition-opacity"
                          title="Reset password"
                          aria-label="Reset password"
                        >
                          <Image
                            src="/user-management/key.svg"
                            alt="Reset password"
                            width={18}
                            height={18}
                          />
                        </button>
                        <span className="whitespace-nowrap">{user.email}</span>
                      </div>
                    </td>
                    <td className="w-40 text-foreground">
                      <div className="flex items-center justify-start">
                        <StatusBadge status={user.status} />
                      </div>
                    </td>
                    <td className="w-40 text-foreground">
                      <div className="flex items-center justify-start">
                        {user.createdAt}
                      </div>
                    </td>
                    <td className="w-24 text-foreground">
                      <div className="flex items-center justify-start gap-1">
                        {mounted ? (
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <button
                                onClick={() => handleMore(user.id)}
                                className="hover:bg-gray-50 rounded p-2 transition-colors cursor-pointer"
                                aria-label="More actions"
                              >
                                <Image
                                  src="/user-management/more-circle.svg"
                                  alt="More actions"
                                  width={20}
                                  height={20}
                                />
                              </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48">
                              <DropdownMenuItem
                                onClick={() => handleEditUser(user.id)}
                              >
                                Edit User
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => handleActivateUser(user.id)}
                                hidden={user.status === "active"}
                                className="text-green-600 focus:text-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                Activate
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                hidden={user.status === "deactivated"}
                                onClick={() => handleDeactivateUser(user.id)}
                                className="text-red-600 focus:text-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                Deactivate
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        ) : (
                          <button
                            onClick={() => handleMore(user.id)}
                            className="hover:bg-gray-50 rounded p-2 transition-colors cursor-pointer"
                            aria-label="More actions"
                          >
                            <Image
                              src="/user-management/more-circle.svg"
                              alt="More actions"
                              width={20}
                              height={20}
                            />
                          </button>
                        )}

                        <button
                          onClick={() => handleDelete(user.id)}
                          className="hover:text-red-700 hover:bg-red-50 rounded transition-colors cursor-pointer"
                          aria-label="Delete user"
                        >
                          <Image
                            src="/user-management/trash.svg"
                            alt="Delete user"
                            width={20}
                            height={20}
                          />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create / Update Dialog (reused) */}
      <CreateUserDialog
        open={openCreateUserDialog}
        onOpenChange={setOpenCreateUserDialog}
        onCreated={handleCreatedUser}
      />

      <CreateUserDialog
        open={openUpdateUserDialog}
        onOpenChange={setOpenUpdateUserDialog}
        mode="update"
        initialUser={selectedUser}
        onSubmit={({ user }) => {
          // Simulate API, then update local state
          (async () => {
            setIsProcessing(true);
            await new Promise((r) => setTimeout(r, 600));
            setLocalUsers((prev) =>
              prev.map((u) => (u.id === user.id ? { ...user } : u))
            );
            setIsProcessing(false);
            setUserCreated(user);
            setTempPassword("");
            setOpenUserCreatedDialog(true);
          })();
        }}
      />

      {/* User Created Dialog */}
      <UserCreatedDialog
        open={openUserCreatedDialog}
        onOpenChange={setOpenUserCreatedDialog}
        user={userCreated ?? (undefined as User | undefined)}
        tempPassword={tempPassword ?? (undefined as string | undefined)}
      />

      {/* Reset Password Dialog */}
      <ResetPasswordDialog
        open={resetDialogOpen}
        onOpenChange={setResetDialogOpen}
        user={selectedUser}
        onGenerated={async (userId, newPassword) => {
          console.log("Generated password for", userId, newPassword);
        }}
      />

      {/* Confirm Activate */}
      <ConfirmActionDialog
        open={confirmActivateOpen}
        onOpenChange={setConfirmActivateOpen}
        onConfirm={async () => {
          if (!selectedUser) return;
          setIsProcessing(true);
          // Call your activate API here if available; simulated delay
          await new Promise((r) => setTimeout(r, 600));
          setLocalUsers((prev) =>
            prev.map((u) =>
              u.id === selectedUser.id ? { ...u, status: "active" } : u
            )
          );
          setIsProcessing(false);
          setConfirmActivateOpen(false);
          console.log("Activated user:", selectedUser.id);
        }}
        title="Activate User"
        message={
          <>
            Are you sure you want to activate{" "}
            <strong>
              {(selectedUser?.firstName ?? "") +
                " " +
                (selectedUser?.lastName ?? "")}
            </strong>
            ?
          </>
        }
        confirmText="Activate"
        cancelText="Close"
        variant="primary"
        isLoading={isProcessing}
      />

      {/* Confirm Delete */}
      <ConfirmActionDialog
        open={confirmDeleteOpen}
        onOpenChange={setConfirmDeleteOpen}
        onConfirm={async () => {
          if (!selectedUser) return;
          setIsProcessing(true);
          // Call your delete API here if available; simulated delay
          await new Promise((r) => setTimeout(r, 600));
          setLocalUsers((prev) => prev.filter((u) => u.id !== selectedUser.id));
          setIsProcessing(false);
          setConfirmDeleteOpen(false);
          console.log("Deleted user:", selectedUser.id);
        }}
        title="Delete User"
        message={
          <>
            Are you sure you want to delete this user{" "}
            <strong>
              {(selectedUser?.firstName ?? "") +
                " " +
                (selectedUser?.lastName ?? "")}
            </strong>{" "}
            with email <strong>{selectedUser?.email ?? ""}</strong>?
          </>
        }
        confirmText="Delete"
        cancelText="Close"
        variant="danger"
        isLoading={isProcessing}
      />

      {/* Confirm Deactivate */}
      <ConfirmActionDialog
        open={confirmDeactivateOpen}
        onOpenChange={setConfirmDeactivateOpen}
        onConfirm={async () => {
          if (!selectedUser) return;
          setIsProcessing(true);
          // Call your deactivate API here; simulated delay
          await new Promise((r) => setTimeout(r, 600));
          setLocalUsers((prev) =>
            prev.map((u) =>
              u.id === selectedUser.id ? { ...u, status: "deactivated" } : u
            )
          );
          setIsProcessing(false);
          setConfirmDeactivateOpen(false);
          console.log("Deactivated user:", selectedUser.id);
        }}
        title="Deactivate User"
        message={
          <>
            Are you sure you want to deactivate{" "}
            <strong>
              {(selectedUser?.firstName ?? "") +
                " " +
                (selectedUser?.lastName ?? "")}
            </strong>
            ?
          </>
        }
        confirmText="Deactivate"
        cancelText="Close"
        variant="danger"
        isLoading={isProcessing}
      />
    </div>
  );
}
