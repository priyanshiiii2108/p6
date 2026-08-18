import React from "react";
import LoginStatus from "./Component/LoginStatus";

function App() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-10 text-center shadow-xl">
        <h1 className="mb-2 text-3xl font-bold text-gray-800">
          Login Status App
        </h1>

        <p className="mb-8 text-gray-500">
          Conditional Rendering Example
        </p>

        <LoginStatus />
      </div>
    </div>
  );
}

export default App;