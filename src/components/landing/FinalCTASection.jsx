import { useNavigate } from "react-router-dom";

function FinalCTASection() {
  const navigate = useNavigate();

  return (
    <section className="px-6 py-20 bg-[#7F77DD]/10 text-center">
      
      <h2 className="text-white text-2xl md:text-3xl font-medium mb-3">
        Ready to start your journey?
      </h2>
      <p className="text-gray-400 text-sm md:text-base mb-8 max-w-md mx-auto">
        Join students who are already building their path to a tech career
      </p>

      <button 
        onClick={() => navigate("/signup")}
        className="bg-[#7F77DD] text-white px-8 py-3 rounded-lg font-medium"
      >
        Create free account
      </button>

    </section>
  );
}

export default FinalCTASection;