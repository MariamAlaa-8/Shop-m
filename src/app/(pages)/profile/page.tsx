'use client'

import { Button } from "@/components/ui/button";
import { useSession } from "next-auth/react";
import Link from "next/link";

export default function Profile() {
  const session = useSession();

  if (session.status !== "authenticated") {
    return null;
  }


  const expiryDate = new Date(session.data?.expires);
  const formattedDate = expiryDate.toLocaleString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="bg-white text-black p-10 rounded-2xl shadow-2xl text-center">
        <h2 className="text-5xl font-extrabold mb-6">{session.data?.user.name}</h2>
        <h2 className="text-3xl mb-4">{session.data?.user.email}</h2>
        <h2 className="text-2xl text-gray-700">⏳ Expires: {formattedDate}</h2>
        <Link href="/changePassword" className="text-sm text-blue-600 hover:underline">
          changePassword
        </Link>

      </div>
    </div>
  );
}