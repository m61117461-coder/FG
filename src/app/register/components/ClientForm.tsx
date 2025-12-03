"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FaLinkedin, FaUser } from "react-icons/fa";
import { MdEmail, MdLock, MdUpload } from "react-icons/md";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import {
  registerSchema,
  registerSchemaType,
} from "@/src/schema/register.scheme";
import { signIn } from "next-auth/react";
import { FcGoogle } from "react-icons/fc";

export default function ClientRegisterStyled() {
  const router = useRouter();

  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState("");

  const form = useForm<registerSchemaType>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
      location: "",
    },
  });

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (values: registerSchemaType) => {
    try {
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("email", values.email);
      formData.append("password", values.password);
      formData.append("rePassword", values.rePassword);
      formData.append("phone", values.phone);
      formData.append("location", values.location);
      if (photo) formData.append("client_img", photo); // مهم

      const response = await axios.post(
        "http://localhost:4000/api/authentication/register-client",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      if (response.data.status === "success") {
        toast.success("You registered successfully", {
          position: "top-center",
          duration: 3000,
        });
        router.push("/login");
      } else {
        toast.error(response.data.message || "Registration failed", {
          position: "top-center",
          duration: 3000,
        });
      }
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.message || "Registration failed", {
          position: "top-center",
          duration: 3000,
        });
      } else if (err instanceof Error) {
        toast.error(err.message, { position: "top-center", duration: 3000 });
      } else {
        toast.error("An unexpected error occurred", {
          position: "top-center",
          duration: 3000,
        });
      }
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col lg:flex-row bg-white-50  ">
      {/* LEFT FORM */}
      <div className="w-full  bg-white   flex flex-col gap-6">
        <h2 className="text-2xl font-semibold text-gray-800">
          Hire Top Talent Today
        </h2>
        <p className="text-gray-500">Create your account to start hiring</p>

        {/* UPLOAD PHOTO */}
        <div className="flex justify-center mb-4">
          <label
            htmlFor="uploadPhoto"
            className="w-24 h-24 rounded-full border-2 border-dashed border-gray-500 bg-gray-50 flex flex-col justify-center items-center text-gray-400 cursor-pointer hover:scale-105 transition-transform"
          >
            {preview ? (
              <img
                src={preview}
                className="w-full h-full object-cover rounded-full"
              />
            ) : (
              <>
                <MdUpload className="text-3xl mb-1" />
                <span className="text-xs">Upload</span>
              </>
            )}
            <input
              id="uploadPhoto"
              type="file"
              className="hidden"
              accept="image/*"
              onChange={handlePhotoChange}
            />
          </label>
        </div>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-5"
        >
          {/* FULL NAME */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold text-gray-700">Full Name</label>
            <div className="relative">
              <FaUser className="absolute left-3 top-3 text-gray-500" />
              <Input
                {...form.register("name")}
                placeholder="Enter your full name"
                className="pl-10 h-12"
              />
            </div>
            <p className="text-red-500 text-sm">
              {form.formState.errors.name?.message}
            </p>
          </div>

          {/* EMAIL */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold text-gray-700">Email</label>
            <div className="relative">
              <MdEmail className="absolute left-3 top-3 text-gray-500" />
              <Input
                type="email"
                {...form.register("email")}
                placeholder="Enter your email"
                className="pl-10 h-12"
              />
            </div>
            <p className="text-red-500 text-sm">
              {form.formState.errors.email?.message}
            </p>
          </div>

          {/* PASSWORD */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold text-gray-700">Password</label>
            <div className="relative">
              <MdLock className="absolute left-3 top-3 text-gray-500" />
              <Input
                type="password"
                {...form.register("password")}
                placeholder="Enter your password"
                className="pl-10 h-12"
              />
            </div>
            <p className="text-red-500 text-sm">
              {form.formState.errors.password?.message}
            </p>
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold text-gray-700">
              Confirm Password
            </label>
            <div className="relative">
              <MdLock className="absolute left-3 top-3 text-gray-500" />
              <Input
                type="password"
                {...form.register("rePassword")}
                placeholder="Re-enter your password"
                className="pl-10 h-12"
              />
            </div>
            <p className="text-red-500 text-sm">
              {form.formState.errors.rePassword?.message}
            </p>
          </div>

          {/* PHONE */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold text-gray-700">Phone</label>
            <Input
              type="tel"
              {...form.register("phone")}
              placeholder="Enter your phone number"
              className="h-12"
            />
            <p className="text-red-500 text-sm">
              {form.formState.errors.phone?.message}
            </p>
          </div>

          {/* LOCATION */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold text-gray-700">Location</label>
            <Input
              type="text"
              {...form.register("location")}
              placeholder="Enter your location"
              className="h-12"
            />
            <p className="text-red-500 text-sm">
              {form.formState.errors.location?.message}
            </p>
          </div>

          {/* SUBMIT */}
          <Button className="h-12 text-lg bg-gradient-to-r from-indigo-500 to-purple-500 w-full">
            Create Account
          </Button>
        </form>

        {/* Social login */}
        <div className="relative my-6">
          <div className="border-b"></div>
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white px-3 text-gray-500 text-sm">
            Or sign up with
          </span>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => signIn("google", { callbackUrl: "/" })}
            className="flex-1 border p-3 rounded-xl flex items-center gap-3 justify-center text-lg"
          >
            <FcGoogle className="text-2xl" />
            Google
          </button>

          <button
            onClick={() => signIn("linkedin", { callbackUrl: "/" })}
            className="flex-1 border p-3 rounded-xl flex items-center gap-3 justify-center text-lg"
          >
            <FaLinkedin className="text-2xl text-blue-600" />
            LinkedIn
          </button>
        </div>
      </div>
    </div>
  );
}
