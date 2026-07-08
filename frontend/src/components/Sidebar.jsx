import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  MessageSquare,
  History,
  User,
} from "lucide-react";

const Sidebar = () => {
  const navLinks = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      name: "Interview",
      path: "/dashboard/interview",
      icon: <MessageSquare size={20} />,
    },
    {
      name: "Past Interview",
      path: "/dashboard/past-interview",
      icon: <History size={20} />,
    },
    {
      name: "Profile",
      path: "/dashboard/profile",
      icon: <User size={20} />,
    },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-[#2A0F24] text-white border-r border-pink-900/30">
      <h1 className="text-3xl font-bold p-9 bg-gradient-to-r from-pink-300 to-pink-100 bg-clip-text text-transparent">
        AI Interview
      </h1>

      <ul className="space-y-2 px-4 mt-6">
        {navLinks.map((item) => (
          <li  className="mb-10" key={item.path}>
            <NavLink
              to={item.path}
              end={item.path === "/dashboard"}
              className={({ isActive }) =>
                `flex items-center text-xl gap-3  rounded-lg p-5 transition-all duration-200 ${
                  isActive
                    ? "bg-[#C81E6C] text-white shadow-md shadow-pink-600/40"
                    : "hover:bg-[#3A1F32] text-pink-100"
                }`
              }
            >
              {item.icon}
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;