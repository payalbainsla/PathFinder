import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="w-full bg-[#0F0B1A] border-b border-white/10">
      <div className="flex justify-between items-center px-6 py-4">
        
        <div className="text-white font-medium text-lg">
          PathFinder
        </div>

        <div className="hidden md:flex gap-6 text-gray-300">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it Works</a>
          <a href="#roadmap">Roadmap</a>
        </div>

        <div className="hidden md:flex gap-3">
          <button 
            onClick={() => navigate("/signin")}
            className="text-gray-300"
          >
            Login
          </button>
          <button 
            onClick={() => navigate("/signup")}
            className="bg-[#7F77DD] text-white px-4 py-2 rounded-lg"
          >
            Sign Up
          </button>
        </div>

        <button 
          className="md:hidden text-white text-2xl"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          ☰
        </button>

      </div>

      {isMenuOpen && (
        <div className="md:hidden flex flex-col gap-4 px-6 py-4 text-gray-300">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it Works</a>
          <a href="#roadmap">Roadmap</a>
          <button 
            onClick={() => navigate("/signin")}
            className="text-gray-300 text-left"
          >
            Login
          </button>
          <button 
            onClick={() => navigate("/signup")}
            className="bg-[#7F77DD] text-white px-4 py-2 rounded-lg w-fit"
          >
            Sign Up
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;