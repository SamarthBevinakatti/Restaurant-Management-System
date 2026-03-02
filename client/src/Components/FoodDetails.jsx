import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useSelector } from "react-redux";

export default function FoodDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useSelector((store) => store.auth);

  useEffect(() => {
    const fetchFood = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/food/${id}`, {
          withCredentials: true,
        });

        if (res.data.success) {
          setFood(res.data.food);
        } else {
          console.warn("No food found!");
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching food details:", error);
        setLoading(false);
      }
    };

    fetchFood();
  }, [id]);

  const handleRequestFood = async () => {
    try {
      const res = await axios.post(
        `http://localhost:3000/api/request/${food._id}`,
        {},
        { withCredentials: true }
      );

      if (res.data.success) {
        alert("Food requested successfully!");
        navigate("/ngodashboard");
      } else {
        alert(res.data.message || "Failed to request food.");
      }
    } catch (error) {
      console.error("Error requesting food:", error);
      alert("Something went wrong while requesting the food.");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-black">
        <p className="text-white text-lg font-semibold animate-pulse">
          Loading food details...
        </p>
      </div>
    );
  }

  if (!food) {
    return (
      <div className="flex items-center justify-center h-screen bg-black">
        <p className="text-white text-lg font-semibold">Food not found!</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden flex items-center justify-center px-6  text-white">

      {/* Neon Blobs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-pink-500/20 blur-3xl rounded-full"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-cyan-400/20 blur-3xl rounded-full"></div>

      <div className="relative z-10 w-full max-w-4xl bg-zinc-900/80 border border-zinc-700 rounded-3xl shadow-2xl overflow-hidden">

        {/* Header */}
        <div className="flex justify-between items-center px-10 py-8 border-b border-zinc-700">
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent">
            {food.name}
          </h1>

          <button
            onClick={() => navigate(-1)}
            className="px-6 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition text-gray-200"
          >
            ← Back
          </button>
        </div>

        {/* Image */}
        {food.image && (
          <div className="flex justify-center mt-10">
            <img
              src={food.image}
              alt={food.name}
              className="w-72 h-72 object-cover rounded-3xl border border-zinc-700 shadow-lg"
            />
          </div>
        )}

        {/* Details */}
        <div className="px-10 py-10 space-y-6">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-zinc-950 border border-zinc-700 rounded-2xl p-5">
              <p className="text-xs text-gray-400 uppercase">Category</p>
              <p className="text-lg font-semibold text-pink-300">
                {food.category}
              </p>
            </div>

            <div className="bg-zinc-950 border border-zinc-700 rounded-2xl p-5">
              <p className="text-xs text-gray-400 uppercase">Price</p>
              <p className="text-lg font-semibold text-lime-300">
                ₹{food.price}
              </p>
            </div>

            <div className="bg-zinc-950 border border-zinc-700 rounded-2xl p-5">
              <p className="text-xs text-gray-400 uppercase">Availability</p>
              {food.available ? (
                <p className="text-lg font-semibold text-green-400">
                  Available
                </p>
              ) : (
                <p className="text-lg font-semibold text-red-400">
                  Not Available
                </p>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="bg-zinc-950 border border-zinc-700 rounded-2xl p-6">
            <h2 className="text-xl font-bold bg-gradient-to-r from-pink-400 to-yellow-400 bg-clip-text text-transparent mb-3">
              Description
            </h2>
            <p className="text-gray-300 leading-relaxed">
              {food.desc}
            </p>
          </div>

          {/* Request Button */}
          {user.role === "Ngo" && (
            <div className="flex justify-center pt-6">
              <button
                onClick={handleRequestFood}
                className="px-10 py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-cyan-400 text-black font-bold hover:scale-[1.05] transition shadow-xl"
              >
                🤝 Request This Food
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
