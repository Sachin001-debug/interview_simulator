import React from "react";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen bg-[#1A0B1A]">
      <Sidebar />

      <main className="ml-64 flex-1 min-h-screen bg-[#1A0B1A] p-8 overflow-auto">
        {/* Top Header */}
        <header className="mb-10 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">
              Welcome Back
            </h1>
            <p className="text-pink-200/60 mt-1">
              Ready for your next interview?
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-[#2A0F24] border border-pink-800/50 px-5 py-2.5 rounded-2xl text-sm flex items-center gap-2 text-pink-100">
              <div className="w-2 h-2 rounded-full bg-[#C81E6C] animate-pulse"></div>
              AI Interviewer Online
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-medium text-white">Sachin Kharel</p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-[#FF6B9D] to-[#C81E6C] rounded-2xl flex items-center justify-center text-white font-semibold shadow-lg">
                SK
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="rounded-3xl text-white bg-[#2A0F24]/80 backdrop-blur-2xl border border-pink-900/30 p-8 h-[100dvh]">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;