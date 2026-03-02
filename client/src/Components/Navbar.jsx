import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative flex flex-col text-white bg-black overflow-hidden">

      {/* Background Gold Glow */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-yellow-500/10 rounded-full blur-[150px]"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-yellow-400/10 rounded-full blur-[150px]"></div>

      {/* Navbar */}
      <nav className="relative z-20 flex justify-between items-center px-12 py-5 bg-black/60 backdrop-blur-md border-b border-yellow-400/20">
        <h1
          onClick={() => navigate("/")}
          className="text-2xl font-extrabold tracking-wide cursor-pointer text-yellow-400"
        >
          FoodEase 🍽️
        </h1>

        <div className="flex gap-6">
          <button
            onClick={() => navigate("/login")}
            className="text-white/70 hover:text-yellow-400 transition"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/register")}
            className="px-6 py-2 rounded-md bg-yellow-400 text-black font-semibold
                       hover:bg-yellow-300 transition shadow-lg"
          >
            Sign Up
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 flex-grow flex flex-col items-center justify-center text-center px-6">
        <h2 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          Premium Taste,
          <br />
          <span className="text-yellow-400">Delivered Fresh 🍔</span>
        </h2>

        <p className="max-w-2xl text-lg md:text-xl text-white/70 mb-10">
          Experience luxury dining at home. Order handcrafted meals from top
          restaurants and enjoy fast, reliable delivery.
        </p>

        <button
          onClick={() => navigate("/menu")}
          className="px-14 py-4 rounded-md bg-yellow-400 text-black font-bold
                     hover:bg-yellow-300 transition shadow-xl mb-16"
        >
          Explore Menu
        </button>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full">
          <div className="border border-yellow-400/30 rounded-lg p-6 text-center bg-black/70">
            <h3 className="text-lg font-semibold text-yellow-400 mb-2">
              Gourmet Quality
            </h3>
            <p className="text-white/70 text-sm">
              Crafted by expert chefs using premium ingredients.
            </p>
          </div>

          <div className="border border-yellow-400/30 rounded-lg p-6 text-center bg-black/70">
            <h3 className="text-lg font-semibold text-yellow-400 mb-2">
              Fast Delivery
            </h3>
            <p className="text-white/70 text-sm">
              Hot and fresh meals delivered right on time.
            </p>
          </div>

          <div className="border border-yellow-400/30 rounded-lg p-6 text-center bg-black/70">
            <h3 className="text-lg font-semibold text-yellow-400 mb-2">
              Easy Ordering
            </h3>
            <p className="text-white/70 text-sm">
              Simple, secure, and seamless ordering experience.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-6 text-center text-white/40 border-t border-yellow-400/20">
        © 2026 FoodEase — Premium Food Delivery Experience
      </footer>
    </div>
  );
};

export default Navbar;
