import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";

export default function FoodList() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const { user } = useSelector(store => store.auth);
  console.log("Auth User : ", user);

  const fetchFoods = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/food/get", {
        withCredentials: true,
      });

      if (res.data.success) {
        setFoods(res.data.foods || []);
      } else {
        toast.error(res.data.message || "Failed to fetch food items");
      }
    } catch (error) {
      console.error("Error fetching foods:", error);
      toast.error("Server error while fetching foods");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  const handleView = (id) => navigate(`/food/${id}`);
  const handleEdit = (id) => navigate(`/edit-food/${id}`);

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:3000/api/food/${id}`, {
        withCredentials: true,
      });
      if (res.data.success) {
        toast.success("Food deleted successfully 🍽️");
        fetchFoods();
      } else {
        toast.error(res.data.message || "Failed to delete food");
      }
    } catch (error) {
      console.error("Error deleting food:", error);
      toast.error("Server error while deleting food");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-black">
        <div className="text-white text-2xl font-semibold animate-pulse">
          Fetching tasty items 🍕...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden px-8 py-14 text-white">

      {/* Neon Blobs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-pink-500/20 blur-3xl rounded-full"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-cyan-400/20 blur-3xl rounded-full"></div>

      {/* Header */}
      <div className="relative z-10 flex flex-col md:flex-row justify-between items-center mb-14">
        <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-pink-500 to-cyan-400 bg-clip-text text-transparent">
          🍴 Food Management
        </h1>

        {user.role === "Restaurant" && (
          <button
            onClick={() => navigate("/food")}
            className="mt-6 md:mt-0 px-8 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-cyan-400 text-black font-bold hover:scale-[1.05] transition shadow-lg"
          >
            ➕ Add New Food
          </button>
        )}
      </div>

      {foods.length === 0 ? (
        <p className="text-center text-gray-400 text-lg relative z-10">
          No food items found — start adding delicious dishes 🍔
        </p>
      ) : (
        <div className="relative z-10 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {foods.map((food) => (
            <div
              key={food._id}
              className="bg-zinc-900/80 border border-zinc-700 rounded-3xl overflow-hidden shadow-xl hover:shadow-[0_0_25px_rgba(255,255,255,0.15)] hover:scale-[1.03] transition-all flex flex-col"
            >
              {/* Image */}
              {food.image ? (
                <img
                  src={food.image}
                  alt={food.name}
                  className="h-44 w-full object-cover border-b border-zinc-700"
                />
              ) : (
                <div className="h-44 bg-zinc-800 flex items-center justify-center text-gray-500">
                  No Image
                </div>
              )}

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <h2 className="text-xl font-bold bg-gradient-to-r from-pink-400 to-yellow-400 bg-clip-text text-transparent">
                  {food.name}
                </h2>
                <p className="text-sm text-gray-400">{food.category}</p>

                <p className="mt-3 text-sm text-gray-300 line-clamp-3">
                  {food.desc || "No description provided."}
                </p>

                <div className="flex justify-between items-center mt-4">
                  <span className="text-lg font-bold text-lime-300">
                    ₹{food.price}
                  </span>
                  <span
                    className={`text-xs px-3 py-1 rounded-full ${
                      food.available
                        ? "bg-green-500/20 text-green-300"
                        : "bg-red-500/20 text-red-300"
                    }`}
                  >
                    {food.available ? "Available" : "Out of Stock"}
                  </span>
                </div>

                {/* Buttons */}
                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => handleView(food._id)}
                    className="flex-1 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-pink-300 transition"
                  >
                    View
                  </button>

                  {user.role === "Restaurant" && (
                    <button
                      onClick={() => handleEdit(food._id)}
                      className="flex-1 py-2 rounded-xl bg-blue-500/20 hover:bg-blue-500/40 text-blue-300 transition"
                    >
                      Edit
                    </button>
                  )}

                  {user.role === "Restaurant" && (
                    <button
                      onClick={() => handleDelete(food._id)}
                      className="flex-1 py-2 rounded-xl bg-red-500/20 hover:bg-red-500/40 text-red-300 transition"
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
