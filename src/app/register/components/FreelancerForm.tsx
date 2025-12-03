"use client";

import React, { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormField,
  FormItem,
  FormControl,
  FormMessage,
  FormLabel,
} from "@/components/ui/form";

import { FaUser, FaLinkedin } from "react-icons/fa";
import { MdEmail, MdLock, MdUpload } from "react-icons/md";
import { FcGoogle } from "react-icons/fc";
import { Eye, EyeOff, Sparkles } from "lucide-react";

import {
  registerSchema,
  registerSchemaType,
} from "@/src/schema/register.scheme";

import { signIn } from "next-auth/react";

const countries = [
  "Egypt",
  "Saudi Arabia",
  "United Arab Emirates",
  "Kuwait",
  "Qatar",
  "Bahrain",
  "Oman",
  "Jordan",
  "Lebanon",
  "Iraq",
  "Syria",
  "Palestine",
  "Morocco",
  "Tunisia",
  "Algeria",
  "Libya",
  "Yemen",
  "Sudan",
  "Turkey",
  "United States",
  "Canada",
  "United Kingdom",
  "Germany",
  "France",
  "Italy",
  "Spain",
  "Netherlands",
  "Belgium",
  "Sweden",
  "Norway",
  "Denmark",
  "Finland",
  "Australia",
  "New Zealand",
  "India",
  "Pakistan",
  "Bangladesh",
  "Indonesia",
  "Malaysia",
];

export default function FreelancerForm() {
  const router = useRouter();

  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [photo, setPhoto] = useState<File | null>(null);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [skillsOpen, setSkillsOpen] = useState(false);
  const [countriesOpen, setCountriesOpen] = useState(false); // NEW

  const skillsRef = useRef<HTMLDivElement>(null);
  const countryRef = useRef<HTMLDivElement>(null); // NEW

  const skillsList: string[] = [
    "React",
    "Node.js",
    "Python",
    "JavaScript",
    "TypeScript",
    "UI/UX Design",
    "Figma",
    "Adobe XD",
    "Photoshop",
    "Illustrator",
    "Content Writing",
    "SEO",
    "Digital Marketing",
    "Social Media",
    "Data Analysis",
    "Machine Learning",
    "AI",
    "SQL",
    "Mongo Database",
  ];

  const maxSkills = 5;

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

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter((s) => s !== skill));
    } else if (selectedSkills.length < maxSkills) {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  // Preview Image
  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPhoto(e.target.files[0]);
      setPreview(URL.createObjectURL(e.target.files[0]));
    }
  };

  // CV Upload
  const handleCvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.[0]) return;

    const file = e.target.files[0];
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Only PDF, DOC, DOCX allowed");
      e.target.value = "";
      return;
    }
    setCvFile(file);
  };

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (event: MouseEvent) => {
      if (
        skillsRef.current &&
        !skillsRef.current.contains(event.target as Node)
      )
        setSkillsOpen(false);

      if (
        countryRef.current &&
        !countryRef.current.contains(event.target as Node)
      )
        setCountriesOpen(false);
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Submit
  const handleRegister = async (values: registerSchemaType) => {
    try {
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("email", values.email);
      formData.append("password", values.password);
      // formData.append("rePassword", values.rePassword);
      formData.append("phone", values.phone);
      formData.append("location", values.location);
      // formData.append("skills", JSON.stringify(selectedSkills));
      if (photo) formData.append("freelancer_img", photo);
      if (cvFile) formData.append("cv", cvFile);

      const res = await axios.post(
        "http://localhost:4000/api/authentication/register-freelancer",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      if (res.data.status === "success") {
        toast.success("Registered successfully!", {
          position: "top-center",
          duration: 3000,
        });
        router.push("/login");
      }
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.message || "Registration failed", {
          position: "top-center",
        });
      } else if (err instanceof Error) {
        toast.error(err.message, { position: "top-center" });
      } else {
        toast.error("An unexpected error occurred", { position: "top-center" });
      }
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col lg:flex-row bg-white">
      <div className="w-full bg-white flex flex-col gap-6">
        <h2 className="text-2xl font-semibold text-gray-800">
          Join as a Verified Freelancer
        </h2>
        <p className="text-gray-500">
          Get AI-verified and unlock opportunities
        </p>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleRegister)}
            className="flex flex-col gap-4"
          >
            {/* Upload Photo */}
            <div className="flex justify-center mb-4">
              <label
                htmlFor="uploadPhoto"
                className="w-24 h-24 rounded-full border-2 border-dashed border-gray-500 bg-gray-50 flex flex-col justify-center items-center text-gray-400 cursor-pointer hover:scale-105 transition"
              >
                {preview ? (
                  <img
                    src={preview}
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <>
                    <MdUpload className="text-3xl" />
                    <span className="text-xs">Upload</span>
                  </>
                )}
                <input
                  type="file"
                  id="uploadPhoto"
                  className="hidden"
                  onChange={handlePhotoChange}
                />
              </label>
            </div>

            {/* Name */}
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                      <Input
                        {...field}
                        className="h-14 pl-12 text-lg"
                        placeholder="Enter your full name"
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Phone */}
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      className="h-14 text-lg"
                      placeholder="Enter your phone number"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* LOCATION  */}
            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location</FormLabel>
                  <FormControl>
                    <div className="relative" ref={countryRef}>
                      <div
                        onClick={() => setCountriesOpen(!countriesOpen)}
                        className="border h-14 rounded-lg px-4 flex items-center justify-between cursor-pointer"
                      >
                        {field.value || (
                          <span className="text-gray-400">
                            Select your country
                          </span>
                        )}
                      </div>

                      {countriesOpen && (
                        <div className="absolute w-full bg-white border mt-1 rounded-lg shadow-lg max-h-60 overflow-y-auto z-20">
                          {countries.map((c) => (
                            <div
                              key={c}
                              onClick={() => {
                                field.onChange(c);
                                setCountriesOpen(false);
                              }}
                              className="px-4 py-2 hover:bg-purple-100 cursor-pointer"
                            >
                              {c}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Email */}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <MdEmail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                      <Input
                        {...field}
                        type="email"
                        className="h-14 pl-12 text-lg"
                        placeholder="email@example.com"
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Password */}
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <MdLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                      <Input
                        {...field}
                        type={showPassword ? "text" : "password"}
                        className="h-14 pl-12 pr-10 text-lg"
                        placeholder="Enter password"
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff /> : <Eye />}
                      </button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Confirm Password */}
            <FormField
              control={form.control}
              name="rePassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirm Password</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <MdLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                      <Input
                        {...field}
                        type={showConfirmPassword ? "text" : "password"}
                        className="h-14 pl-12 pr-10 text-lg"
                        placeholder="Confirm password"
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                      >
                        {showConfirmPassword ? <EyeOff /> : <Eye />}
                      </button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Skills Multi-Select */}
            <div className="flex flex-col gap-2 relative" ref={skillsRef}>
              <label className="font-medium text-gray-700">
                Select Skills (max 5)
              </label>
              <div
                className="border h-14 rounded-lg flex items-center flex-wrap gap-2 px-3 py-1 cursor-pointer"
                onClick={() => setSkillsOpen(!skillsOpen)}
              >
                {selectedSkills.length === 0 && (
                  <span className="text-gray-400">Click to select skills</span>
                )}
                {selectedSkills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full flex items-center gap-1 text-sm"
                  >
                    {skill}{" "}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSkill(skill);
                      }}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <p className="text-gray-600 text-sm">
                {selectedSkills.length} / 5 skills selected
              </p>
              {skillsOpen && (
                <div className="border mt-1 max-h-60 overflow-y-auto rounded-md shadow-lg bg-white z-10 absolute w-full">
                  {skillsList.map((skill) => (
                    <div
                      key={skill}
                      className={`px-3 py-2 cursor-pointer hover:bg-purple-100 ${
                        selectedSkills.includes(skill) ||
                        selectedSkills.length >= maxSkills
                          ? "text-gray-400 cursor-not-allowed"
                          : ""
                      }`}
                      onClick={() => toggleSkill(skill)}
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* CV Upload + AI */}
            <div className="grid grid-cols-2 gap-6">
              <label className="border rounded-xl p-6 cursor-pointer hover:bg-gray-50 text-center flex flex-col items-center gap-2">
                <MdUpload className="w-6 h-6 text-gray-600" />
                <p className="font-semibold">Upload Your CV</p>
                <p className="text-sm text-gray-500">PDF, DOC, DOCX</p>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                  onChange={handleCvChange}
                />
                {cvFile && <p className="text-sm mt-1">{cvFile.name}</p>}
              </label>

              <div className="border rounded-xl p-6 text-center flex flex-col items-center gap-3 hover:bg-gray-50 cursor-pointer">
                <Sparkles className="w-6 h-6 text-purple-600" />
                <p className="font-semibold text-purple-700">Create with AI</p>
                <Button className="bg-purple-600 hover:bg-purple-700 w-full">
                  Build My CV
                </Button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-14 text-lg bg-purple-600 hover:bg-purple-700"
            >
              Continue to Verification
            </Button>
          </form>
        </Form>

        <div className="relative my-6">
          <div className="border-b"></div>
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white px-3 text-gray-500 text-sm">
            Or sign up with
          </span>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => signIn("google")}
            className="flex-1 border p-3 rounded-xl flex items-center gap-3 justify-center text-lg"
          >
            <FcGoogle className="text-2xl" />
            Google
          </button>

          <button
            onClick={() => signIn("linkedin")}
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
