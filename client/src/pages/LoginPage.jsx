import React, { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {

  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isLogin) {
        const res = await api.post("/api/auth/login", {
          email: formData.email,
          password: formData.password
        });
        alert(res.data.message);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        navigate("/");

      } else {
        const res = await api.post("/api/auth/register", formData);
        alert(res.data.message);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        navigate("/");
      }

    } catch (error) {
      console.log(error.response)
      alert(error.response?.data?.message || "Error");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">

      <div className="bg-white p-8 rounded-xl shadow-md w-100">

        <h2 className="text-2xl font-bold text-center mb-6">
          {isLogin ? "Login" : "Create Account"}
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit}>

          {!isLogin && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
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