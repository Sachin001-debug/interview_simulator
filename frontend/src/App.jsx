import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import DashboardLayout from "./layouts/DashboardLayout";
import DashboardHome from "./pages/DashboardHome";
import Interview from "./pages/Interview";
import PastInterview from "./pages/PastInterview";
import Profile from "./pages/Profile";
import LoginForm from "./components/AuthForm";
import AuthForm from "./components/AuthForm";
import InterviewQuestions from "./pages/InterviewQuestions";

const App = () => {
  return (
    <Routes>
      
      <Route path="/" element={<Home />} />

      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<DashboardHome />} />
        <Route path="interview" element={<Interview />} />
        <Route path="interview-qns" element={<InterviewQuestions/>}/>
        <Route path="past-interview" element={<PastInterview />} />
        <Route path="profile" element={<Profile />} />
      </Route>

      <Route path="/auth" element={<AuthForm/>}/>
    </Routes>
  );
};

export default App;