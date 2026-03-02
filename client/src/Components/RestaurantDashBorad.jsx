import { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

export default function RestaurantDashboard() {
  const { user } = useSelector((store) => store.auth);

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRequests = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/api/request/restaurant",
        { withCredentials: true }
      );
console.log("Restaurant ID:", res.userId);

      if (res.data.success) {
        setRequests(res.data.requests);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:3000/api/request/update/${id}`,
        { status },
        { withCredentials: true }
      );

      setRequests((prev) =>
        prev.map((r) =>
          r._id === id ? { ...r, status } : r
        )
      );
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        <p className="text-xl animate-pulse">Loading Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden px-8 py-14 text-white">

      {/* Neon Blobs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-500/20 blur-3xl rounded-full"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-green-400/20 blur-3xl rounded-full"></div>

      {/* Header */}
      <div className="relative z-10 mb-14">
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-purple-500 to-green-400 bg-clip-text text-transparent">
          🍴 Restaurant Dashboard
        </h1>
        <p className="text-gray-400 mt-3">
          Manage incoming food requests from NGOs
        </p>
      </div>

      {/* Welcome Card */}
      <div className="relative z-10 max-w-5xl mx-auto bg-zinc-900/80 border border-zinc-700 rounded-3xl shadow-2xl p-10 mb-12">
        <p className="text-xl font-semibold">
          Welcome, <span className="text-purple-400">{user?.fullname}</span>
        </p>
        <p className="text-gray-400 mt-1">
          Overview of food pickup requests
        </p>
      </div>

      {/* Stats */}
      <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 mb-14">
        <DashboardCard title="Total" value={requests.length} color="from-blue-500 to-blue-300" />
        <DashboardCard title="Pending" value={requests.filter(r => r.status === "Pending").length} color="from-yellow-500 to-yellow-300" />
        <DashboardCard title="Accepted" value={requests.filter(r => r.status === "Accepted").length} color="from-green-500 to-green-300" />
        <DashboardCard title="Rejected" value={requests.filter(r => r.status === "Rejected").length} color="from-red-500 to-red-300" />
      </div>

      {/* Requests */}
      <div className="relative z-10 max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-green-400 bg-clip-text text-transparent">
          📦 NGO Requests
        </h2>

        {requests.length === 0 ? (
          <p className="text-gray-400 text-center mt-10">
            No requests available.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {requests.map((req) => (
              <div
                key={req._id}
                className="bg-zinc-900/80 border border-zinc-700 rounded-3xl p-6 shadow-xl hover:scale-[1.03] transition"
              >
                <h3 className="text-xl font-bold text-purple-400 mb-2">
                  {req.food?.name}
                </h3>

                <p className="text-gray-300 mb-1">
                  <span className="text-green-400 font-medium">NGO:</span>{" "}
                  {req.ngo?.name}
                </p>

                <p className="text-gray-300 mb-3">
                  <span className="text-green-400 font-medium">Status:</span>{" "}
                  <span
                    className={`px-3 py-1 rounded-full text-sm ml-2
                      ${req.status === "Pending" && "bg-yellow-500/30 text-yellow-200"}
                      ${req.status === "Accepted" && "bg-green-500/30 text-green-200"}
                      ${req.status === "Rejected" && "bg-red-500/30 text-red-200"}
                    `}
                  >
                    {req.status}
                  </span>
                </p>

                <div className="flex gap-3 mt-4">
                  <button
                    disabled={req.status === "Accepted"}
                    onClick={() => updateStatus(req._id, "Accepted")}
                    className="flex-1 py-2 rounded-xl font-semibold
                    bg-gradient-to-r from-green-500 to-green-300 text-black
                    disabled:opacity-40"
                  >
                    Accept
                  </button>

                  <button
                    disabled={req.status === "Rejected"}
                    onClick={() => updateStatus(req._id, "Rejected")}
                    className="flex-1 py-2 rounded-xl font-semibold
                    bg-gradient-to-r from-red-500 to-red-300 text-black
                    disabled:opacity-40"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ================= CARD ================= */
function DashboardCard({ title, value, color }) {
  return (
    <div className={`bg-gradient-to-br ${color} text-gray-900 font-bold p-6 rounded-2xl shadow-lg text-center`}>
      <p className="text-lg">{title}</p>
      <p className="text-3xl">{value}</p>
    </div>
  );
}
