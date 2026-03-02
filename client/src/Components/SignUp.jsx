import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "Restaurant",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:3000/api/auth/register",
        form,
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );

      if (res.data.success) {
        toast.success("Registration successful 🎉");
        navigate("/login");
      } else {
        toast.error(res.data.message || "Registration failed");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">

      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-white">

        <h2 className="text-3xl font-extrabold text-center mb-2 tracking-wide">
          Create Account
        </h2>
        <p className="text-center text-zinc-400 text-sm mb-8 uppercase tracking-widest">
          Choose your role
        </p>

        {/* Role Boxes */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div
            onClick={() => setForm({ ...form, role: "Restaurant" })}
            className={`cursor-pointer border rounded-xl p-4 text-center transition
              ${
                form.role === "Restaurant"
                  ? "border-white bg-zinc-800"
                  : "border-zinc-700 bg-black hover:bg-zinc-900"
              }`}
          >
            <p className="text-sm uppercase tracking-widest">Restaurant</p>
            <p className="text-xs text-zinc-400 mt-1">Food Provider</p>
          </div>

          <div
            onClick={() => setForm({ ...form, role: "Ngo" })}
            className={`cursor-pointer border rounded-xl p-4 text-center transition
              ${
                form.role === "Ngo"
                  ? "border-white bg-zinc-800"
                  : "border-zinc-700 bg-black hover:bg-zinc-900"
              }`}
          >
            <p className="text-sm uppercase tracking-widest">NGO</p>
            <p className="text-xs text-zinc-400 mt-1">Food Distributor</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="text-xs uppercase tracking-widest text-zinc-400">
              Username
            </label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              required
              className="w-full mt-1 px-4 py-2 bg-black border border-zinc-700 rounded-md focus:outline-none focus:border-white text-white"
            />
          </div>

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
              className="w-full mt-1 px-4 py-2 bg-black border border-zinc-700 rounded-md focus:outline-none focus:border-white text-white"
            />
          </div>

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
              className="w-full mt-1 px-4 py-2 bg-black border border-zinc-700 rounded-md focus:outline-none focus:border-white text-white"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-6 py-3 bg-white text-black font-black uppercase tracking-widest rounded-md hover:bg-zinc-200 transition"
          >
            Register
          </button>

          <p className="text-center text-xs text-zinc-400 mt-6">
            Already have an account?{" "}
            <a href="/login" className="text-white hover:underline">
              Login
            </a>
          </p>

        </form>
      </div>
    </div>
  );
};

export default Register;
