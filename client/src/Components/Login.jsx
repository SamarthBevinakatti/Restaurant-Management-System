import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:3000/api/auth/login",
        form,
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );

      if (res.data.success) {
        toast.success("Login successful ✅");
        navigate("/");
      } else {
        toast.error(res.data.message || "Login failed");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">

      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-white">

        <h2 className="text-3xl font-extrabold text-center mb-2 tracking-wide">
          Welcome Back
        </h2>
        <p className="text-center text-zinc-400 text-sm mb-8 uppercase tracking-widest">
          Login to continue
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div>
            <label className="text-xs uppercase tracking-widest text-zinc-400">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full mt-1 px-4 py-2 bg-black border border-zinc-700 rounded-md
                         focus:outline-none focus:border-white text-white"
              placeholder="Enter email"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-xs uppercase tracking-widest text-zinc-400">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full mt-1 px-4 py-2 bg-black border border-zinc-700 rounded-md
                         focus:outline-none focus:border-white text-white"
              placeholder="Enter password"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-6 py-3 bg-white text-black font-black uppercase
                       tracking-widest rounded-md hover:bg-zinc-200 transition"
          >
            Login
          </button>

          <p className="text-center text-xs text-zinc-400 mt-6">
            Don’t have an account?{" "}
            <a href="/register" className="text-white hover:underline">
              Register
            </a>
          </p>

        </form>
      </div>
    </div>
  );
};

export default Login;
