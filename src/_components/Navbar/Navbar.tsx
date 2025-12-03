"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const { data: session } = useSession();

  function logout() {
    signOut({ callbackUrl: "/login" });
  }

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <div className="max-w-[1200px] mx-auto px-0 sm:px-0 lg:px-0 py-3 flex justify-between items-center">
        {/* LEFT LOGO */}
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-indigo-600 hover:text-gray-800">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full flex items-center justify-center text-white text-sm">
            ✨
          </div>
          MySite
        </Link>

        {/* CENTER LINKS */}
        <div className="hidden md:flex gap-6 text-gray-700 font-medium">
          <Link href="/how-it-works" className="hover:text-indigo-600 transition-colors">How It Works</Link>
          <Link href="/browse-talent" className="hover:text-indigo-600 transition-colors">Browse Talent</Link>
          <Link href="/find-work" className="hover:text-indigo-600 transition-colors">Find Work</Link>
        </div>

        {/* RIGHT BUTTONS */}
        <div className="flex gap-3 items-center">
          {!session ? (
            <>
              <Link href="/login">
                <Button className="bg-white border border-gray-300 text-gray-800 hover:bg-gray-50 px-4 py-1 text-sm">
                  Log In
                </Button>
              </Link>
              <Link href="/register">
                <Button className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-1 text-sm hover:from-purple-500 hover:to-indigo-500">
                  Get Started
                </Button>
              </Link>
            </>
          ) : (
            <Button
              onClick={logout}
              className="bg-red-500 text-white px-4 py-1 text-sm hover:bg-red-600"
            >
              Sign Out
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
