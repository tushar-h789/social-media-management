"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-50 px-4">
      <div className="relative max-w-md w-full text-center bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl p-10 border border-white/40">
        {/* Glow */}
        <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-gray-500/20 to-gray-500/20 blur-xl -z-10" />

        <h1 className="text-7xl font-extrabold bg-gradient-to-r from-gray-900 to-gray-800 bg-clip-text text-transparent mb-4">
          404
        </h1>

        <h2 className="text-2xl font-semibold text-gray-800 mb-3">
          Page Not Found
        </h2>

        <p className="text-gray-500 mb-8">
          Sorry, the page you’re looking for doesn’t exist or has been moved.
        </p>

        <div className="flex items-center justify-center gap-4">
          <Button
            onClick={() => router.back()}
            className="group relative overflow-hidden rounded-xl px-6 py-3 text-white shadow-md transition-all duration-300 bg-gradient-to-r from-gray-900 to-gray-700 hover:shadow-lg hover:scale-105 cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              Go Back
            </span>
          </Button>

          <Button
            onClick={() => router.push("/")}
            variant="outline"
            className="group rounded-xl px-6 py-3 border-gray-300 text-gray-700 shadow-sm transition-all duration-300 hover:border-gray-500 hover:text-gray-600 hover:shadow-md hover:scale-105 cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Home className="w-4 h-4 transition-transform group-hover:scale-110" />
              Go Home
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
}
