import React, { useState } from "react";

const LoginPage = () => {

  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">

      <div className="bg-white p-8 rounded-xl shadow-md w-100">

        <h2 className="text-2xl font-bold text-center mb-6">
          {isLogin ? "Login" : "Create Account"}
        </h2>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>

          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              className="w-full border p-2 rounded"
            />
          )}

          <input
            type="email"
            placeholder="Email"
            className="w-full border p-2 rounded"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border p-2 rounded"
          />

          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700"
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>

        </form>

        <p className="text-center text-gray-600 mt-4">

          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}

            <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="text-purple-600 ml-2 font-medium"
                >
                {isLogin ? "Sign Up" : "Login"}
            </button>

        </p>

      </div>

    </div>
  );
};

export default LoginPage;