import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function AddRestaurant() {
  const [form, setForm] = useState({
    name: "",
    ownername: "",
    contactNumber: "",
    email: "",
    address: "",
    street: "",
    city: "",
    state: "",
    country: "",
    location: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:3000/api/restaurant/add",
        form,
        { withCredentials: true }
      );

      if (res.data.success) {
        toast.success("Restaurant added successfully 🍽️");
        setForm({
          name: "",
          ownername: "",
          contactNumber: "",
          email: "",
          address: "",
          street: "",
          city: "",
          state: "",
          country: "",
          location: "",
        });
      } else {
        toast.error(res.data.message || "Failed to add restaurant");
      }
    } catch (error) {
      console.error("Error adding restaurant:", error);
      toast.error("Server error while adding restaurant");
    }
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden px-8 py-14 text-white">

      {/* Neon Blobs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-pink-500/20 blur-3xl rounded-full"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-cyan-400/20 blur-3xl rounded-full"></div>

      {/* Header */}
      <div className="relative z-10 mb-14">
        <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-pink-500 to-cyan-400 bg-clip-text text-transparent">
          🍽️ Restaurant Management
        </h1>
        <p className="text-gray-400 mt-3">
          Register and manage restaurant details
        </p>
      </div>

      {/* Card */}
      <div className="relative z-10 max-w-4xl mx-auto bg-zinc-900/80 border border-zinc-700 rounded-3xl shadow-2xl p-10">

        <h2 className="text-2xl font-bold mb-8 bg-gradient-to-r from-pink-400 to-yellow-400 bg-clip-text text-transparent">
          ➕ Add New Restaurant
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.keys(form).map((key) => (
              <input
                key={key}
                type="text"
                name={key}
                value={form[key]}
                onChange={handleChange}
                placeholder={key.replace(/([A-Z])/g, " $1")}
                required={["name", "ownername", "contactNumber", "city"].includes(key)}
                className="bg-zinc-800/80 border border-zinc-700 p-3 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            ))}
          </div>

          <button
            type="submit"
            className="w-full mt-6 py-3 rounded-xl font-bold bg-gradient-to-r from-pink-500 to-cyan-400 text-black hover:scale-[1.03] transition shadow-lg"
          >
            Save Restaurant
          </button>
        </form>
      </div>
    </div>
  );
}
