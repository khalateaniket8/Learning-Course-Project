
import React, { useState } from "react";

function Login() {
  const [activeTab, setActiveTab] = useState("login");
  const [darkMode, setDarkMode] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted");
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-white">

        {/* Navbar */}
        <header className="h-12 border-b border-gray-200 dark:border-gray-800">
          <div className="max-w-5xl mx-auto h-full flex items-center justify-between px-4">

            {/* Logo */}
            <div className="flex items-center gap-2 font-bold text-xl">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="25"
                height="25"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 21h18" />
                <path d="M5 21V7l8-4v18" />
                <path d="M19 21V11l-6-4" />
                <path d="M9 9v.01" />
                <path d="M9 12v.01" />
                <path d="M9 15v.01" />
                <path d="M9 18v.01" />
              </svg>

              <span>E-Learning</span>
            </div>

            {/* Navbar Buttons */}
            <div className="flex items-center gap-2">

              <button
                onClick={() => setActiveTab("login")}
                className="px-4 py-2 text-xs border border-gray-200 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                Log in
              </button>

              <button
                onClick={() => setActiveTab("signup")}
                className="px-4 py-2 text-xs bg-black text-white rounded hover:bg-gray-800 dark:bg-white dark:text-black"
              >
                Sign up
              </button>

              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 ml-2 border border-gray-200 rounded hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
              >
                {darkMode ? "☀" : "☼"}
              </button>

            </div>
          </div>
        </header>

        {/* Login / Signup Section */}
        <main className="flex justify-center pt-12 px-4">

          <div className="w-full max-w-[320px]">

            {/* Tabs */}
            <div className="grid grid-cols-2 bg-gray-100 dark:bg-gray-800 rounded-md p-1 mb-2">

              <button
                onClick={() => setActiveTab("signup")}
                className={`py-1.5 text-xs rounded-md transition ${
                  activeTab === "signup"
                    ? "bg-white shadow-sm dark:bg-gray-700"
                    : "text-gray-500"
                }`}
              >
                Signup
              </button>

              <button
                onClick={() => setActiveTab("login")}
                className={`py-1.5 text-xs rounded-md transition ${
                  activeTab === "login"
                    ? "bg-white shadow-sm dark:bg-gray-700"
                    : "text-gray-500"
                }`}
              >
                Login
              </button>

            </div>

            {/* Card */}
            <div className="border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm p-5">

              {activeTab === "login" ? (

                <>
                  <h2 className="font-semibold text-sm mb-1">
                    Login
                  </h2>

                  <p className="text-xs text-gray-500 mb-5">
                    Login your password here. After signup, you'll be logged in.
                  </p>

                  <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                      <label className="block text-xs font-semibold mb-1">
                        Email
                      </label>

                      <input
                        type="email"
                        placeholder="abc@gmail.com"
                        required
                        className="w-full h-8 px-2 text-xs border border-gray-200 dark:border-gray-700 rounded outline-none focus:ring-1 focus:ring-gray-400 bg-transparent"
                      />
                    </div>

                    <div className="mb-5">
                      <label className="block text-xs font-semibold mb-1">
                        Password
                      </label>

                      <input
                        type="password"
                        placeholder="Password"
                        required
                        className="w-full h-8 px-2 text-xs border border-gray-200 dark:border-gray-700 rounded outline-none focus:ring-1 focus:ring-gray-400 bg-transparent"
                      />
                    </div>

                    <button
                      type="submit"
                      className="bg-black text-white dark:bg-white dark:text-black px-4 py-2 text-xs rounded-md hover:opacity-80"
                    >
                      Login
                    </button>

                  </form>
                </>

              ) : (

                <>
                  <h2 className="font-semibold text-sm mb-1">
                    Signup
                  </h2>

                  <p className="text-xs text-gray-500 mb-5">
                    Create your account to start learning.
                  </p>

                  <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                      <label className="block text-xs font-semibold mb-1">
                        Name
                      </label>

                      <input
                        type="text"
                        placeholder="Your Name"
                        required
                        className="w-full h-8 px-2 text-xs border border-gray-200 dark:border-gray-700 rounded outline-none focus:ring-1 focus:ring-gray-400 bg-transparent"
                      />
                    </div>

                    <div className="mb-3">
                      <label className="block text-xs font-semibold mb-1">
                        Email
                      </label>

                      <input
                        type="email"
                        placeholder="abc@gmail.com"
                        required
                        className="w-full h-8 px-2 text-xs border border-gray-200 dark:border-gray-700 rounded outline-none focus:ring-1 focus:ring-gray-400 bg-transparent"
                      />
                    </div>

                    <div className="mb-5">
                      <label className="block text-xs font-semibold mb-1">
                        Password
                      </label>

                      <input
                        type="password"
                        placeholder="Password"
                        required
                        className="w-full h-8 px-2 text-xs border border-gray-200 dark:border-gray-700 rounded outline-none focus:ring-1 focus:ring-gray-400 bg-transparent"
                      />
                    </div>

                    <button
                      type="submit"
                      className="bg-black text-white dark:bg-white dark:text-black px-4 py-2 text-xs rounded-md hover:opacity-80"
                    >
                      Sign up
                    </button>

                  </form>
                </>

              )}

            </div>
          </div>
        </main>

      </div>
    </div>
  );
}

export default Login;
