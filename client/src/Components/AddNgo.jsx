import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function AddNgo() {
  const [form, setForm] = useState({
    name: "",
    registrationNumber: "",
    address: "",
    contactEmail: "",
    contactPhone: "",
    description: "",
    website: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:3000/api/ngo/add", form, {
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success("NGO added successfully ✅");
        setForm({
          name: "",
          registrationNumber: "",
          address: "",
          contactEmail: "",
          contactPhone: "",
          description: "",
          website: "",
        });
      } else {
        toast.error(res.data.message || "Failed to add NGO");
      }
    } catch (error) {
      console.error("Error adding NGO:", error);
      toast.error("Server error while adding NGO");
    }
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden px-8 py-14 text-white">

      {/* Neon Blobs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-pink-500/20 blur-3xl rounded-full"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-cyan-400/20 blur-3xl rounded-full"></div>

      {/* Header */}
      <div className="relative z-10 mb-5">
        <h1 className="text-4xl md:text-3xl font-extrabold bg-gradient-to-r from-pink-500 to-cyan-400 bg-clip-text text-transparent">
          🏢 NGO Management
        </h1>
        <p className="text-gray-400 mt-3">
          Register and manage NGOs efficiently
        </p>
      </div>

      {/* Card */}
      <div className="relative z-10 max-w-4xl mx-auto bg-zinc-900/80 border border-zinc-700 rounded-3xl shadow-2xl p-10">

        <h2 className="text-2xl font-bold mb-5 bg-gradient-to-r from-pink-400 to-yellow-400 bg-clip-text text-transparent">
          ➕ Add New NGO
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="NGO Name"
              required
              className="bg-zinc-800/80 border border-zinc-700 p-3 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />

            <input
              type="text"
              name="registrationNumber"
              value={form.registrationNumber}
              onChange={handleChange}
              placeholder="Registration Number"
              required
              className="bg-zinc-800/80 border border-zinc-700 p-3 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />

            <input
              type="email"
              name="contactEmail"
              value={form.contactEmail}
              onChange={handleChange}
              placeholder="Contact Email"
              required
              className="bg-zinc-800/80 border border-zinc-700 p-3 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />

            <input
              type="number"
              name="contactPhone"
              value={form.contactPhone}
              onChange={handleChange}
              placeholder="Contact Phone"
              required
              className="bg-zinc-800/80 border border-zinc-700 p-3 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />

            <input
              type="text"
              name="website"
              value={form.website}
              onChange={handleChange}
              placeholder="Website (optional)"
              className="bg-zinc-800/80 border border-zinc-700 p-3 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />

            <input
              type="text"
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Address"
              required
              className="md:col-span-2 bg-zinc-800/80 border border-zinc-700 p-3 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe NGO mission and activities"
            required
            rows={4}
            className="w-full bg-zinc-800/80 border border-zinc-700 p-3 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-lime-400"
          />

          <button
            type="submit"
            className="w-full mt-6 py-3 rounded-xl font-bold bg-gradient-to-r from-pink-500 to-cyan-400 text-black hover:scale-[1.03] transition shadow-lg"
          >
            Save NGO
          </button>
        </form>
      </div>
    </div>
  );
}
