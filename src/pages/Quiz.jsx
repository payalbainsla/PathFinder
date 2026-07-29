import { Brain } from "lucide-react";

function Quiz() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-white text-2xl font-medium mb-2">Quiz</h1>
      <p className="text-gray-400 text-sm mb-8">
        Test your knowledge with AI-powered questions
      </p>

      <div className="bg-white/[0.03] border border-white/10 rounded-xl p-8 text-center">
        <div className="w-16 h-16 bg-[#7F77DD]/15 rounded-full flex items-center justify-center mx-auto mb-4">
          <Brain size={28} color="#AFA9EC" />
        </div>
        <p className="text-white font-medium mb-2">Coming Soon 🚀</p>
        <p className="text-gray-400 text-sm">
          AI-powered quiz will be available once the backend is ready.
          Complete your roadmap steps meanwhile!
        </p>
      </div>
    </div>
  );
}

export default Quiz;