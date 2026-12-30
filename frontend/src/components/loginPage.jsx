import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    try {
       const res = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/admin/login`, data);
      if (res.data.token) {
        localStorage.setItem("adminToken", res.data.token);
        navigate("/admin"); // Match your AdminDashboard route in App.jsx
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-linear-to-br from-[#1e134b] via-[#241659] to-[#2b1867] text-white">
      {/* Navbar */}
      <nav className="w-full h-16 bg-purple-800/90 backdrop-blur-md border-b border-white/10 px-4 sm:px-8 flex items-center justify-between shadow-md">
        <Link
          to="/input"
          className="flex items-center gap-2 text-purple-200 hover:text-white text-sm sm:text-base transition"
        >
          <i className="ri-arrow-left-line text-lg"></i>
          <span>Back</span>
        </Link>

        <h1 className="text-base sm:text-lg font-semibold tracking-wide text-white">
          Admin Portal
        </h1>

        {/* Empty spacer to keep the title centered */}
        <div className="w-12"></div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-8">
        {/* Frosted Glass Login Card */}
        <div className="w-full max-w-md bg-white/10 backdrop-blur-md border border-white/15 shadow-2xl rounded-2xl p-6 sm:p-8">
          {/* Header with Admin Shield Icon */}
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-12 h-12 rounded-full bg-purple-600/30 border border-purple-400/30 flex items-center justify-center mb-3">
              <i className="ri-shield-user-line text-2xl text-purple-200"></i>
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-white">
              Admin Login
            </h2>
             { error? <p className="text-red-400"> &#9888;&#65039; {error}</p>:
            <p className="text-sm text-purple-200/70 mt-1">
              Sign in to access the dashboard
            </p> }
          </div>

          <form className="flex flex-col gap-5" onSubmit={handleLogin}>
            {/* Admin Email Field */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="admin-email"
                className="text-sm text-purple-200 font-medium"
              >
                Admin Email
              </label>
              <div className="relative flex items-center">
                <i className="ri-mail-line absolute left-3.5 text-purple-300/60"></i>
                <input
                  name="email"
                  id="admin-email"
                  type="email"
                  placeholder="admin@example.com"
                  className="w-full bg-white/5 border border-white/15 text-white placeholder-purple-300/60 rounded-lg pl-10 pr-4 py-2.5 focus:outline-none focus:border-purple-400 transition"
                  onClick={() => {
                    setError("");
                  }}
                />
              </div>
            </div>

            {/* Password Field with Show/Hide Toggle */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="admin-password"
                className="text-sm text-purple-200 font-medium"
              >
                Password
              </label>
              <div className="relative flex items-center">
                <i className="ri-lock-password-line absolute left-3.5 text-purple-300"></i>
                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="w-full bg-white/5 border border-white/15 text-white pl-10 pr-10 py-2.5 rounded-lg focus:outline-none focus:border-purple-400"
                  onClick={() => {
                    setError("");
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 text-purple-300 hover:text-white cursor-pointer"
                >
                  <i
                    className={showPassword ? "ri-eye-off-line" : "ri-eye-line"}
                  ></i>
                </button>
              </div>
            </div>
            {/* Centered Login Button */}
            <div className="flex justify-center pt-2">
              <button
                type="submit"
                className="w-full bg-purple-600 active:scale-95 hover:bg-purple-500 text-white font-medium py-2.5 rounded-lg shadow-lg shadow-purple-950/50 transition cursor-pointer"
              >
                Login
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default LoginPage;
