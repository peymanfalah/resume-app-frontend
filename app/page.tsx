"use client";

import { useState } from "react";
import Link from "next/link";
export default function Home() {
  const [active, setActive] = useState("dashboard");

  return (
    <>
      {/* Sidebar */}
      <div className="w-64 h-screen bg-gray-50 border-r border-gray-200 text-gray-800 p-4">

        <h1 className="text-xl font-bold mb-6">
          Resume AI (Demo)
        </h1>

        <nav className="space-y-2">

          <Link
            href="/"
            className="block p-2 rounded hover:bg-gray-100"
          >
            Dashboard
          </Link>

          <Link
            href="/upload"
            className="block p-2 rounded hover:bg-gray-100"
          >
            Upload Resume
          </Link>

          <Link
            href="/search"
            className="block p-2 rounded hover:bg-gray-100"
          >
            Search
          </Link>

        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 bg-gray-100">
        {active === "dashboard" && (
          <h2 className="text-2xl font-bold">
            Welcome to Resume AI Dashboard
          </h2>
        )}

        {active === "upload" && (
          <h2 className="text-xl">Upload your resume here</h2>
        )}

        {active === "resumes" && (
          <h2 className="text-xl">Your uploaded resumes</h2>
        )}

        {active === "settings" && (
          <h2 className="text-xl">Settings page</h2>
        )}
      </div>
    </>
  );
}