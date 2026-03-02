import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

export default function EditFood() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    desc: "",
    image: "",
    available: true,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFood = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/food/${id}`, {
          withCredentials: true,
        });

        const data = res.data.food || res.data;
        setForm({
          name: data.name || "",
          price: data.price || "",
          category: data.category || "",
          desc: data.desc || "",
          image: data.image || "",
          available: data.available ?? true,
        });

        setLoading(false);
      } catch (error) {
        console.error("Error fetching food:", error);
        setLoading(false);
      }
    };

    fetchFood();
  }, [id]);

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
      const res = await axios.put(
        `http://localhost:3000/api/food/${id}`,
        form,
        { withCredentials: true }
      );

      if (res.data.success) {
        toast.success(res.data.message || "Food updated successfully!");
        navigate("/foodlist");
      } else {
        toast.error(res.data.message || "Failed to update food");
      }
    } catch (error) {
      toast.error("Error updating food details");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-black">
        <p className="text-white text-lg font-semibold animate-pulse">
          Loading food data...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden flex items-center justify-center px-6 text-white">

      {/* Neon Blobs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-pink-500/20 blur-3xl rounded-full"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-cyan-400/20 blur-3xl rounded-full"></div>

      <div className="relative z-10 w-full max-w-3xl bg-zinc-900/80 border border-zinc-700 rounded-3xl shadow-2xl overflow-hidden">

        {/* Header */}
        <div className="flex justify-between items-center px-10 py-8 border-b border-zinc-700">
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent">
            ✏️ Edit Food
          </h1>

          <button
            onClick={() => navigate(-1)}
            className="px-6 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition text-gray-200"
          >
            Cancel
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-10 py-10 space-y-6">

          <div>
            <label className="text-xs text-gray-400 uppercase">Food Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full mt-1 px-4 py-3 bg-zinc-950 border border-zinc-700 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-400 uppercase">Price</label>
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                className="w-full mt-1 px-4 py-3 bg-zinc-950 border border-zinc-700 rounded-xl focus:ring-2 focus:ring-cyan-400 outline-none"
              />
            </div>

            <div>
              <label className="text-xs text-gray-400 uppercase">Category</label>
              <input
                type="text"
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full mt-1 px-4 py-3 bg-zinc-950 border border-zinc-700 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-400 uppercase">
              Description
            </label>
            <textarea
              name="desc"
              value={form.desc}
              onChange={handleChange}
              rows="3"
              className="w-full mt-1 px-4 py-3 bg-zinc-950 border border-zinc-700 rounded-xl focus:ring-2 focus:ring-cyan-400 outline-none"
            />
          </div>

          <div>
            <label className="text-xs text-gray-400 uppercase">Image URL</label>
            <input
              type="text"
              name="image"
              value={form.image}
              onChange={handleChange}
              className="w-full mt-1 px-4 py-3 bg-zinc-950 border border-zinc-700 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none"
            />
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

          <div className="flex justify-end pt-6">
            <button
              type="submit"
              className="px-10 py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-cyan-400 text-black font-bold hover:scale-[1.05] transition shadow-xl"
            >
              💾 Save Changes
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
