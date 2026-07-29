import { useEffect } from "react";
import confetti from "canvas-confetti";
import { Sparkles, X } from "lucide-react";

function WelcomeModal({ onClose }) {
  useEffect(() => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  }, []);

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
      <div className="bg-[#1A1525] border border-white/10 rounded-2xl p-8 max-w-sm w-full text-center relative">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white"
        >
          <X size={18} />
        </button>

        <div className="w-14 h-14 bg-[#7F77DD]/15 rounded-full flex items-center justify-center mx-auto mb-4">
          <Sparkles size={26} color="#AFA9EC" />
        </div>

        <h2 className="text-white text-xl font-medium mb-2">
          Welcome to PathFinder! 🎉
        </h2>
        <p className="text-gray-400 text-sm mb-6">
          You're all set. Let's start building your path to a tech career.
        </p>

        <button
          onClick={onClose}
          className="bg-[#7F77DD] text-white px-6 py-2.5 rounded-lg font-medium w-full"
        >
          Let's Go
        </button>

      </div>
    </div>
  );
}

export default WelcomeModal;