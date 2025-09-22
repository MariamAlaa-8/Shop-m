import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
     
      <h1 className="text-6xl font-bold text-red-500 mb-4">404</h1>
      <h2 className="text-2xl font-semibold mb-2">Page Not Found</h2>
      <p className="text-gray-600 mb-6">
        Sorry, the page you are looking for does not exist.
        <br />
        Maybe you want to go back and check our latest products?
      </p>

    
      <Link
        href="/"
        className="px-6 py-3 bg-black text-white rounded-lg shadow"
      >
        Back to Home
      </Link>

   
    </div>
  );
}