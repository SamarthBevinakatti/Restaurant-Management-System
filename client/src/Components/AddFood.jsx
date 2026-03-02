import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const AddFood = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    category: "",
    description: "",
    price: "",
    image: "",
    available: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3000/api/food/add",
        {
          name: form.name,
          category: form.category,
          desc: form.description,
          price: form.price,
          image: form.image,
          available: form.available,
        },
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );

      if (response.data.success) {
        toast.success("Food added successfully!");
        navigate("/foodlist");
      } else {
        toast.error(response.data.message || "Something went wrong");
      }

      setForm({
        name: "",
        category: "",
        description: "",
        price: "",
        image: "",
        available: true,
      });
    } catch (error) {
      toast.error("Failed to add food");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black relative overflow-hidden">
      
      {/* Neon Background Blobs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-pink-500/30 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-cyan-400/30 rounded-full blur-3xl"></div>

      <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 bg-zinc-900/80 border border-zinc-700 rounded-3xl shadow-2xl overflow-hidden">
        
        {/* LEFT INFO PANEL */}
        <div className="p-10 flex flex-col justify-center bg-gradient-to-br from-zinc-900 to-black text-white">
          <h1 className="text-5xl font-extrabold mb-4">
            🚀 Add Food
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed">
            Create new menu items for your restaurant with a clean, fast,
            and professional admin experience.
          </p>

          <div className="mt-10 space-y-4 text-sm text-gray-300">
            <p>✨ Modern UI</p>
            <p>⚡ Instant Submit</p>
            <p>🔐 Secure Admin Panel</p>
          </div>
        </div>

        {/* RIGHT FORM PANEL */}
        <div className="p-10 bg-zinc-950 text-white">
          <form onSubmit={handleSubmit} className="space-y-6">

            <div>
              <label className="text-xs text-gray-400">FOOD NAME</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full mt-1 px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none"
              />
            </div>

            <div>
              <label className="text-xs text-gray-400">CATEGORY</label>
              <input
                type="text"
                name="category"
                value={form.category}
                onChange={handleChange}
                required
                className="w-full mt-1 px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-xl focus:ring-2 focus:ring-cyan-400 outline-none"
              />
            </div>

            <div>
              <label className="text-xs text-gray-400">DESCRIPTION</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows="3"
                required
                className="w-full mt-1 px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gray-400">PRICE (₹)</label>
                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  required
                  className="w-full mt-1 px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-xl focus:ring-2 focus:ring-cyan-400 outline-none"
                />
              </div>

              <div>
                <label className="text-xs text-gray-400">IMAGE URL</label>
                <input
                  type="text"
                  name="image"
                  value={form.image}
                  onChange={handleChange}
                  required
                  className="w-full mt-1 px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                name="available"
                checked={form.available}
                onChange={handleChange}
                className="w-4 h-4 accent-pink-500"
              />
              <span className="text-sm text-gray-300">
                Available for customers
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 to-cyan-400 hover:scale-[1.04] transition font-bold text-black shadow-lg"
            >
              ➕ CREATE FOOD ITEM
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default AddFood;
