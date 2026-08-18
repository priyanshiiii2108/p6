import React, { useState } from "react";

function LoginStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <div className="text-center">
      {isLoggedIn ? (
        <>
          <h2 className="mb-4 text-2xl font-bold text-green-600">
            Welcome Back!
          </h2>

          <p className="mb-6 text-gray-600">
            You are successfully logged in.
          </p>

          <button
            onClick={handleLogout}
            className="rounded-lg bg-red-500 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-red-600"
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <h2 className="mb-4 text-2xl font-bold text-gray-800">
            Please Login
          </h2>

          <p className="mb-6 text-gray-600">
            You are currently logged out.
          </p>

          <button
            onClick={handleLogin}
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-blue-700"
          >
            Login
          </button>
        </>
      )}
    </div>
  );
}

export default LoginStatus;