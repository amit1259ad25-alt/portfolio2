import React from "react";
import { useNavigate } from "react-router-dom";
import "remixicon/fonts/remixicon.css";
import axios from "axios";
import { useState } from "react";

const Input = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const Navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); // Stops page refresh

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    try {
      await axios
        .post(`${import.meta.env.VITE_BACKEND_URL}/post`, data)
        .then((res) => {
          if (res.data.error) {
            setError(res.data.error);
          } else {
            setError("");
            console.log("Response:", res.data);
          }
        });
    } catch (error) {
      console.error("Error sending data:", error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-linear-to-br from-[#1e134b] via-[#241659] to-[#2b1867] text-white">
      {/* Navbar */}
      <nav className="w-full h-16 bg-purple-900/90 backdrop-blur-md border-b border-white/10 px-4 sm:px-8 flex items-center justify-between shadow-md">
        <button
          type="button"
          className="text-purple-200 hover:text-white text-xl cursor-pointer"
          aria-label="User Profile"
          onClick={() => {
            Navigate("/login");
          }}
        >
          <i className=" bg-[#1f022f] p-1 hover:bg-[#1f0340]/30 border-black border-2 active:scale-95 rounded ri-admin-line"></i>
        </button>

        <h1 className="text-base sm:text-lg font-semibold tracking-wide text-white">
          Enter Your Details
        </h1>

        <div className="w-6"></div>
      </nav>

      <main className="flex-1 flex items-center justify-center p-4 sm:p-8">
        {/* Frosted Glass Form Card */}
        <div className="w-full max-w-lg bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 sm:p-8 shadow-2xl">
          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            {/* Error Banner */}
            {error && (
              <p className="text-red-400 text-sm font-medium bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
                &#9888;&#65039; {error}
              </p>
            )}

            {/* Email Field */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="text-purple-200 font-medium text-sm"
              >
                Email
              </label>
              <input
                name="email"
                id="email"
                type="email"
                placeholder="Enter your email here"
                className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-purple-300/50 focus:outline-none focus:border-purple-400"
                onClick={() => setError("")}
              />
            </div>

            {/* Message Field */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="message"
                className="text-purple-200 font-medium text-sm"
              >
                Message
              </label>
              <textarea
                name="message"
                id="message"
                rows="4"
                placeholder="Enter the paragraph you want to..."
                className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-purple-300/50 focus:outline-none focus:border-purple-400 resize-none"
                onClick={() => setError("")}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full mt-2 bg-purple-600 hover:bg-purple-500 text-white font-semibold py-3 rounded-xl transition cursor-pointer shadow-lg"
            >
              Submit
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Input;
