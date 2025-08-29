

"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getSession, signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FiMail, FiLock, FiArrowRight, FiAlertCircle } from "react-icons/fi";
import { FaPills, FaClinicMedical } from "react-icons/fa";
import { GiMedicinePills, GiHealthNormal } from "react-icons/gi";
import BouncingLoader from "@/app/(components)/BouncingLoader";
import { Label } from "@/components/label";
import { Input } from "@/components/input";
import { Button } from "@/components/button";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const router = useRouter();
  const { data: session } = useSession();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(false);

    try {
      const response = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

      if (response?.error) {
        setError(true);
        console.error("Login failed:", response.error);
      } else {
        setTimeout(async () => {
          const session = await getSession();

          console.log(session,"session")

          if (session?.user?.role === "DELIVERYMAN") {
            router.push("/deliveryman/dashboard");
          } else if (session?.user?.role === "PHARMACY") {
            router.push("/pharmacy/dashboard");
          } else if (session?.user?.role === "CUSTOMER") {
            router.push("/customer/dashboard");
          } else {
            router.push("/"); // fallback
          }
        }, 200);
      }
    } catch (error) {
      console.error("Login error:", error);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const containerAnimation = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemAnimation = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  if (loading && session) {
    return (
      <div className="w-full h-screen bg-blue-50 flex flex-col justify-center items-center">
        <BouncingLoader size={20} color="#3b82f6" />
        <p className="text-blue-600 mt-6 animate-pulse">
          Preparing your medical portal...
        </p>
      </div>
    );
  }

  return (
    <div className="w-full h-screen bg-blue-50 flex items-center justify-center p-4">
      {/* Medical-themed background elements */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-blue-100 to-transparent"></div>
      <div className="absolute bottom-0 right-0 w-full h-64 bg-gradient-to-t from-indigo-100 to-transparent"></div>

      {/* Decorative medical pattern circles */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-300 rounded-full opacity-5 blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-400 rounded-full opacity-5 blur-3xl"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Cool blue glow effect */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-2xl blur opacity-30"></div>

        <motion.div
          className="relative bg-white shadow-xl px-8 pt-8 pb-8 rounded-2xl border border-blue-100"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <motion.div
            className="flex items-center justify-center mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="bg-blue-100 p-4 rounded-full">
              <GiMedicinePills className="text-blue-600 text-2xl" />
            </div>
          </motion.div>

          <div className="mb-8 text-center">
            <motion.h1
              className="text-3xl font-bold text-gray-800 mb-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              Pharma chain
            </motion.h1>
            <motion.p
              className="text-gray-500 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              Secure access to your medical supply chain
            </motion.p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start"
            >
              <FiAlertCircle className="text-red-400 mr-3 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-red-500 font-medium">Login Failed</p>
                <p className="text-red-400 text-sm">
                  Invalid email or password. Please try again.
                </p>
              </div>
            </motion.div>
          )}

          <motion.form
            onSubmit={handleSubmit}
            className="space-y-6"
            variants={containerAnimation}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={itemAnimation}>
              <Label className="block text-gray-700 text-sm mb-2">
                Email Address
              </Label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiMail className="text-blue-500" />
                </div>
                <Input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  className="w-full pl-10 py-3 bg-blue-50 border-blue-200 text-gray-800 placeholder-gray-400 focus:ring-blue-400 focus:border-blue-400"
                  onChange={handleChange}
                  required
                />
              </div>
            </motion.div>

            <motion.div variants={itemAnimation}>
              <div className="flex justify-between items-center mb-2">
                <Label className="block text-gray-700 text-sm">Password</Label>
                <button
                  type="button"
                  className="text-xs text-blue-600 hover:text-blue-700 transition-colors"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiLock className="text-blue-500" />
                </div>
                <Input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  className="w-full pl-10 py-3 bg-blue-50 border-blue-200 text-gray-800 placeholder-gray-400 focus:ring-blue-400 focus:border-blue-400"
                  onChange={handleChange}
                  required
                />
              </div>
            </motion.div>

            <motion.div variants={itemAnimation}>

              
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold py-3 rounded-lg transition-all duration-300 shadow-lg shadow-blue-300/20 flex items-center justify-center border-none focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-50"
                disabled={loading}
              >
                {loading ? (
                  <div className="flex items-center">
                    <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    <span>Signing in...</span>
                  </div>
                ) : (
                  <div className="flex items-center">
                    <span>Sign In</span>
                    <FiArrowRight className="ml-2" />
                  </div>
                )}
              </Button>
            </motion.div>

            <motion.div
              variants={itemAnimation}
              className="flex items-center justify-center space-x-2 mt-6 pt-4 border-t border-blue-100"
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100">
                <FaClinicMedical className="text-blue-600" />
              </div>
              <p className="text-xs text-gray-500">
                Trusted pharmaceutical network
              </p>
            </motion.div>

            <motion.div
              variants={itemAnimation}
              className="text-center text-sm text-gray-500 mt-4"
            >
              Don't have an account?{" "}
              <button
                type="button"
                onClick={() => router.push("/register")}
                className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
              >
                Register now
              </button>
            </motion.div>
          </motion.form>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Login;