import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Interview = () => {
  const [formData, setFormData] = useState({
    role: '',
    experienceLevel: '',
    difficulty: '',
    numberOfQuestions: 10,
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const API = import.meta.env.VITE_API || 'http://localhost:5000/api';
  const token = localStorage.getItem("token");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(`${API}/interview-form`, formData, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (res.data.success) {
        navigate("/dashboard/interview-qns")
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to start interview");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-white mb-3">Start New Interview</h1>
        <p className="text-pink-200/70 text-lg">
          Configure your interview settings
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Role Selection */}
        <div>
          <label className="block text-pink-100 text-sm font-medium mb-3 tracking-wide">
            SELECT ROLE
          </label>
          <select 
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full bg-[#2A0F24] border border-pink-800/50 text-white rounded-2xl px-6 py-4 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/30 transition-all appearance-none text-lg"
            required
          >
            <option value="">Choose a role...</option>
            <option>Frontend Developer</option>
            <option>Backend Developer</option>
            <option>Full Stack Developer</option>
            <option>Python Developer</option>
            <option>Mobile Developer</option>
            <option>Data Scientist</option>
          </select>
        </div>

        {/* Experience Level */}
        <div>
          <label className="block text-pink-100 text-sm font-medium mb-3 tracking-wide">
            EXPERIENCE LEVEL
          </label>
          <select 
            name="experienceLevel"
            value={formData.experienceLevel}
            onChange={handleChange}
            className="w-full bg-[#2A0F24] border border-pink-800/50 text-white rounded-2xl px-6 py-4 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/30 transition-all appearance-none text-lg"
            required
          >
            <option value="">Select experience...</option>
            <option>Junior (0-2 years)</option>
            <option>Intermediate (2-5 years)</option>
            <option>Senior (5+ years)</option>
          </select>
        </div>

        {/* Difficulty */}
        <div>
          <label className="block text-pink-100 text-sm font-medium mb-3 tracking-wide">
            DIFFICULTY
          </label>
          <select 
            name="difficulty"
            value={formData.difficulty}
            onChange={handleChange}
            className="w-full bg-[#2A0F24] border border-pink-800/50 text-white rounded-2xl px-6 py-4 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/30 transition-all appearance-none text-lg"
            required
          >
            <option value="">Select difficulty...</option>
            <option>Easy</option>
            <option>Intermediate</option>
            <option>Difficult</option>
            <option>Expert</option>
          </select>
        </div>

      

        {/* Start Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full mt-10 bg-gradient-to-r from-[#C81E6C] to-[#FF4DA6] hover:from-[#9F1D6E] hover:to-[#E83A8E] text-white font-semibold text-xl py-5 rounded-2xl transition-all duration-300 shadow-xl shadow-pink-600/40 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70"
        >
          {loading ? "Starting Interview..." : "Start Interview Now"}
        </button>
      </form>

   
    </div>
  );
};

export default Interview;