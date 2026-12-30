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
      await axios.post(`${import.meta.env.VITE_BACKEND_URL}/post`, data).then((res) => {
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
        <div className="w-full max-w-lg bg-white/10 backdrop-blur-md border border-white/15 shadow-2xl rounded-2xl p-6 sm:p-8">
          <form className="flex flex-col gap-5" 
                onSubmit={handleSubmit}>
            {/* Email Row */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <label
                htmlFor="error "
                className="sm:w-24 h-5 text-red-400 font-medium shrink-0 flex justify-center items-center"
              >
                {error && (
                  <p className="text-red-400">  &#9888;&#65039; {error}</p>
                )}
              </label>
              <label
                htmlFor="email"
                className="sm:w-24 text-purple-200 font-medium shrink-0"
              >
                Email
              </label>
              <input
                name="email"
                id="email"
                type="email"
                placeholder="Enter your email here"
                className="w-full flex-1 bg-white/5 border border-white/15 text-white placeholder-purple-300/60 rounded-lg px-4 py-2.5 focus:outline-none focus:border-purple-400 transition"
                onClick={()=> {
                  setError("")
                }}
              />
            </div>

            {/* Message Row */}
            <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4">
              <label
                htmlFor="message"
                className="sm:w-24 text-purple-200 font-medium sm:pt-2.5 shrink-0"
              >
                Message
              </label>
              <textarea
                name="message"
                id="message"
                rows="4"
                placeholder="Enter the paragraph you want to..."
                className="w-full flex-1 bg-white/5 border border-white/15 text-white placeholder-purple-300/60 rounded-lg px-4 py-2.5 focus:outline-none focus:border-purple-400 transition resize-none"
              ></textarea>
            </div>

            <div className="flex justify-center pt-2">
              <button
                type="submit"
                className="w-full active:scale-95 sm:w-auto sm:min-w-45 bg-purple-600 hover:bg-purple-500 text-white font-medium px-8 py-2.5 rounded-lg shadow-lg shadow-purple-950/50 transition cursor-pointer"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Input;
