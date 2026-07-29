import { useNavigate } from "react-router-dom";

function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="flex flex-col items-center text-center px-6 py-20 bg-[#0F0B1A]">
      
      <span className="bg-[#7F77DD]/15 text-[#AFA9EC] text-sm px-4 py-1 rounded-full mb-6">
        AI-powered career guidance
      </span>

      <h1 className="text-white text-3xl md:text-5xl font-medium max-w-2xl mb-4">
        Find your path to a tech career
      </h1>

      <p className="text-gray-400 text-base md:text-lg max-w-xl mb-8">
        Personalized roadmaps, DSA practice and mock interviews — built for students like you.
      </p>

      <div className="flex gap-4">
        <button 
          onClick={() => navigate("/signup")}
          className="bg-[#7F77DD] text-white px-6 py-3 rounded-lg font-medium"
        >
          Get Started
        </button>
       <button 
  onClick={() => {
    document.getElementById("how-it-works").scrollIntoView({ behavior: "smooth" });
  }}
  className="border border-white/20 text-gray-300 px-6 py-3 rounded-lg"
>
  See How it Works
</button>
      </div>

    </section>
  );
}

export default HeroSection;