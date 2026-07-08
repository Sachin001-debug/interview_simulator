import React from "react";

const Home = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#2A0F24] via-[#6B1E4F] to-[#C81E6C] text-white">
      {/* Background Glow - Darker & Heavier Pink */}
      <div className="absolute -top-40 -left-40 h-[34rem] w-[34rem] rounded-full bg-[#E83A8E]/40 blur-[160px]" />
      <div className="absolute top-20 right-0 h-[30rem] w-[30rem] rounded-full bg-[#C71585]/35 blur-[170px]" />
      <div className="absolute bottom-0 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-[#9F1D6E]/30 blur-[180px]" />

      {/* Gradient Overlay - Darker */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Decorative Grid */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] bg-[size:48px_48px]" />

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-end px-6 py-6 md:px-16">
        <ul className="flex items-center gap-5 text-sm font-medium md:gap-10 md:text-base">
          <li className="cursor-pointer transition hover:text-pink-200">
            Home
          </li>
          <li className="cursor-pointer transition hover:text-pink-200">
            Interview
          </li>
          <li className="cursor-pointer transition hover:text-pink-200">
            Profile
          </li>
        </ul>
      </nav>

      {/* Hero */}
      <section className="relative z-10 mx-auto flex min-h-[80vh] max-w-6xl flex-col items-center justify-center px-6 text-center">

        <h1 className="mt-8 max-w-4xl text-3xl font-extrabold leading-tight md:text-6xl lg:text-4xl">
          Ace Your Next{" "}
          <span className="bg-gradient-to-r from-[#FF99CC] via-white to-[#FF6B9D] bg-clip-text text-transparent">
            Technical Interview
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-8 text-pink-100/80 md:text-lg">
          Practice with an AI interviewer that adapts to your responses, asks
          intelligent follow-up questions, evaluates your answers, and provides
          personalized feedback to help you land your dream job.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <button className="cursor-pointer rounded-xl bg-white px-8 py-3 font-semibold text-[#7A1C55] shadow-2xl shadow-pink-600/40 transition-all duration-300 hover:scale-105 hover:bg-[#FFF0F5]">
            Start Interview
          </button>

          <button className="cursor-pointer rounded-xl border border-white/30 bg-white/10 px-8 py-3 font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:bg-white/20 hover:border-pink-300">
            Learn More
          </button>
        </div>
      </section>
    </section>
  );
};

export default Home;