"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { ChangePasswordform } from "@/Helpers/getUserToken/getUserToken";
import Loading from "@/app/loading";

export default function ChangePassword() {
  const router = useRouter();
  const [currentPassword, setCurrentPassword] = useState("");
  const [password, setPassword] = useState("");
  const [rePassword, setRePassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await ChangePasswordform(currentPassword, password, rePassword);

      console.log("ChangePassword response:", res);

      if (res?.message === "success") {
        setSuccess(true);
        await signOut({ callbackUrl: "/login" });
      } else {
        setError(res?.message || "Failed to change password");
      }
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h2 className="mb-6 text-center text-2xl font-bold text-black">
          Change Password
        </h2>

        {success ? (
          <p className="text-green-600 font-medium text-center">
          <Loading/>
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Current Password */}
            <div>
              <label className="block text-sm font-medium text-black">
                Current Password
              </label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
                className="mt-1 w-full rounded-lg border border-black px-3 py-2 focus:border-black focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            {/* New Password */}
            <div>
              <label className="block text-sm font-medium text-black">
                New Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mt-1 w-full rounded-lg border border-black px-3 py-2 focus:border-black focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            {/* Re-enter Password */}
            <div>
              <label className="block text-sm font-medium text-black">
               RePassword
              </label>
              <input
                type="password"
                value={rePassword}
                onChange={(e) => setRePassword(e.target.value)}
                required
                className="mt-1 w-full rounded-lg border border-black px-3 py-2 focus:border-black focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            {/* Error message */}
            {error && (
              <p className="text-sm text-red-600 bg-red-100 p-2 rounded-lg">
                {error}
              </p>
            )}

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-black px-4 py-2 text-white font-medium hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-black disabled:opacity-50"
            >
              {loading ? "Updating..." : "Update Password"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}