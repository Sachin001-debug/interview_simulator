import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AuthForm = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const API = import.meta.env.VITE_API;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async () => {
    try {
      const res = await axios.post(`${API}/register`, {
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
      });

      if (res.data.success) {
        localStorage.setItem("token", res.data.token);
       navigate("/auth")
      }
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  const handleLogin = async () => {
    try {
      const res = await axios.post(`${API}/login`, {
        email: formData.email,
        password: formData.password,
      });

      if (res.data.success) {
        localStorage.setItem("token", res.data.token);
        navigate("/dashboard");
      }
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1A0B1A] p-6">
      <div className="w-full max-w-md">
        {/* Brand Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-pink-400 via-[#FF69B4] to-[#FF4DA6] bg-clip-text text-transparent mb-3">
            AI Interview
          </h1>
          <p className="text-pink-200/70">Master Your Next Interview</p>
        </div>

        {/* Toggle Switch */}
        <div className="bg-[#2A0F24] p-1 rounded-2xl flex mb-8 shadow-inner">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-4 text-lg font-semibold rounded-xl transition-all duration-300 ${
              isLogin
                ? "bg-gradient-to-r from-[#C81E6C] to-[#FF4DA6] text-white shadow-lg"
                : "text-pink-200 hover:bg-[#3A1F32]"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-4 text-lg font-semibold rounded-xl transition-all duration-300 ${
              !isLogin
                ? "bg-gradient-to-r from-[#C81E6C] to-[#FF4DA6] text-white shadow-lg"
                : "text-pink-200 hover:bg-[#3A1F32]"
            }`}
          >
            Register
          </button>
        </div>

        {/* Form */}
        <div className="bg-[#2A0F24] border border-pink-900/40 rounded-3xl p-10 shadow-2xl">
          <form
            className="space-y-7"
            onSubmit={(e) => {
              e.preventDefault();

              if (isLogin) {
                handleLogin();
              } else {
                handleRegister();
              }
            }}
          >
            {!isLogin && (
              <div>
                <label className="block text-pink-100 text-sm font-medium mb-2.5">
                  FULL NAME
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full bg-[#1F0C1F] border border-pink-800/50 rounded-2xl px-6 py-4 text-white focus:border-pink-500 focus:ring-2 focus:ring-pink-500/30 outline-none transition-all"
                  required={!isLogin}
                />
              </div>
            )}

            <div>
              <label className="block text-pink-100 text-sm font-medium mb-2.5">
                EMAIL ADDRESS
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full bg-[#1F0C1F] border border-pink-800/50 rounded-2xl px-6 py-4 text-white focus:border-pink-500 focus:ring-2 focus:ring-pink-500/30 outline-none transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-pink-100 text-sm font-medium mb-2.5">
                PASSWORD
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="w-full bg-[#1F0C1F] border border-pink-800/50 rounded-2xl px-6 py-4 text-white focus:border-pink-500 focus:ring-2 focus:ring-pink-500/30 outline-none transition-all"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full mt-6 bg-gradient-to-r from-[#C81E6C] via-[#FF4DA6] to-[#FF69B4] hover:brightness-110 text-white font-semibold text-xl py-5 rounded-2xl transition-all duration-300 shadow-xl shadow-pink-600/50 hover:scale-[1.02]"
            >
              {isLogin ? "Sign In" : "Create Account"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;
