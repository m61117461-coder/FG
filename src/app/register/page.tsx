"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import ClientForm from "./components/ClientForm";
import FreelancerForm from "./components/FreelancerForm";

export default function RegisterPage() {
  const searchParams = useSearchParams();
  const modeParam = searchParams.get("mode");
  const [mode, setMode] = useState<"client" | "freelancer">(
    modeParam === "freelancer" ? "freelancer" : "client"
  );

  useEffect(() => {
    if (modeParam === "freelancer") setMode("freelancer");
    if (modeParam === "client") setMode("client");
  }, [modeParam]);

  return (
    <div
      className="
        w-[100%] sm:w-[80%] md:w-[70%] lg:w-[100%]
        flex flex-col lg:flex-row gap-10
        bg-white 
        p-8 sm:p-12 md:p-0
                "
    >
      {/* LEFT SIDE - FORMS */}
      <div className="flex-1 flex flex-col px-4 sm:p-6 lg:px-20 gap-6">
        {/* SUB HEADER */}
       

        {/* Toggle Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-6 pt-10">
          <Button
            onClick={() => setMode("client")}
            className={`flex-1 h-12 text-base font-semibold rounded-xl
      ${
        mode === "client"
          ? "bg-gradient-to-br from-purple-500 to-indigo-500 text-white"
          : "bg-gray-200 text-gray-700 hover:bg-gray-300"
      }`}
          >
            I'm a Client
          </Button>

          <Button
            onClick={() => setMode("freelancer")}
            className={`flex-1 h-12 text-base font-semibold rounded-xl
      ${
        mode === "freelancer"
          ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white"
          : "bg-gray-200 text-gray-700 hover:bg-gray-300"
      }`}
          >
            I'm a Freelancer
          </Button>
        </div>

        {/* CONDITIONAL UI */}
        <div className="flex-1">
          {mode === "client" && <ClientForm />}
          {mode === "freelancer" && <FreelancerForm />}
        </div>
      </div>

      {/* RIGHT SIDE INFO */}
      <div
        className={`
    lg:w-1/3 w-full p-6 flex flex-col gap-6 shadow-lg pt-10
    ${
      mode === "freelancer"
        ? "bg-gradient-to-br from-purple-500 to-indigo-500"
        : "bg-[#2778FB]"
    }
  `}
      >
        <img
          src={
            mode === "freelancer"
              ? "/images/register freelancer.jpeg"
              : "/images/registerclient.jpeg"
          }
          alt="team"
          className="rounded-xl shadow-md w-full"
        />
        <h2 className="text-xl font-bold text-white">
          {mode === "freelancer"
            ? "Get AI-Verified Today"
            : "Find your perfect team"}
        </h2>

        <div className="flex flex-col gap-4 text-white text-base font-semibold">
          <div className="flex items-center gap-3">
            <i className="fas fa-check text-white text-x"></i>
            {mode === "freelancer"
              ? "Get AI-verified to stand out"
              : "Access 50,000+ verified professionals"}
          </div>
          <div className="flex items-center gap-3">
            <i className="fas fa-check text-white text-x"></i>
            {mode === "freelancer"
              ? "Earn up to 40% more"
              : "Post unlimited job opportunities"}
          </div>
          <div className="flex items-center gap-3">
            <i className="fas fa-check text-white text-x"></i>

            {mode === "freelancer"
              ? "Access premium clients"
              : "Secure escrow payments"}
          </div>
          <div className="flex items-center gap-3">
            <i className="fas fa-check text-white text-x"></i>
            {mode === "freelancer"
              ? "Build your reputation"
              : "AI-matched recommendations"}
          </div>
        </div>
      </div>
    </div>
  );
}
