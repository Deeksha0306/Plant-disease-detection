import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/api/login", {
        email,
        password,
      });

      localStorage.setItem("username", response.data.username);
      localStorage.setItem("role", response.data.role);

      navigate("/dashboard");
    } catch (error: any) {
      alert(error.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="min-h-screen flex">

      {/* 🌾 LEFT SIDE - FARMING IMAGE SECTION */}
      <div className="hidden md:flex w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6"
          alt="Farm Field"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/70 to-transparent"></div>

        <div className="absolute bottom-20 left-12 text-white max-w-md space-y-4">
          <h1 className="text-4xl font-bold leading-tight">
            Smart Farming
            <br />
            Powered by KrishiAI 🌿
          </h1>
          <p className="text-lg text-green-100">
            Detect plant diseases instantly and protect your crops with advanced AI technology.
          </p>
        </div>
      </div>

      {/* 🌿 RIGHT SIDE - LOGIN CARD */}
      <div className="flex w-full md:w-1/2 items-center justify-center bg-gradient-to-br from-green-100 via-emerald-200 to-teal-300 px-6">

        <form
          onSubmit={handleLogin}
          className="bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-2xl w-full max-w-md space-y-6 border border-white/40"
        >
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold text-green-800">
              Welcome Back 🌾
            </h2>
            <p className="text-sm text-gray-600">
              Login to continue protecting your crops
            </p>
          </div>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-600 transition"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-600 transition"
          />

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-gradient-to-r from-green-600 to-emerald-700 text-white font-semibold hover:scale-105 transition-transform shadow-lg"
          >
            Login 
          </button>

          <p
            onClick={() => navigate("/register")}
            className="text-center text-sm text-gray-600 cursor-pointer hover:text-green-700 transition"
          >
            Don’t have an account? Register
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
