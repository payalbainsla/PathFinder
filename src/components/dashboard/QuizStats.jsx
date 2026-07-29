import { useUser } from "../../context/UserContext";
import { Trophy, CheckCircle, XCircle, Brain } from "lucide-react";
import { useNavigate } from "react-router-dom";

function QuizStats() {
  const { user } = useUser();
  const navigate = useNavigate();

  const { totalTests, passed, failed } = user.quizStats;
  const successRate = totalTests > 0 
    ? Math.round((passed / totalTests) * 100) 
    : 0;

  // Agar koi test nahi diya
  if (totalTests === 0) {
    return (
      <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 mb-6">
        <div className="flex items-center gap-3 mb-3">
          <Brain size={20} color="#AFA9EC" />
          <p className="text-white font-medium">Quiz Stats</p>
        </div>
        <p className="text-gray-400 text-sm mb-4">
          No quizzes taken yet — test yourself to track your progress!
        </p>
        <button
          onClick={() => navigate("/quiz")}
          className="bg-[#7F77DD] text-white px-4 py-2 rounded-lg text-sm"
        >
          Take a Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 mb-6">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Trophy size={20} color="#AFA9EC" />
          <p className="text-white font-medium">Quiz Stats</p>
        </div>
        <button
          onClick={() => navigate("/quiz")}
          className="text-[#AFA9EC] text-xs"
        >
          Take Quiz →
        </button>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="bg-white/[0.03] rounded-lg p-3 text-center">
          <p className="text-white text-xl font-medium">{totalTests}</p>
          <p className="text-gray-500 text-xs mt-1">Total Tests</p>
        </div>
        <div className="bg-green-500/5 rounded-lg p-3 text-center">
          <p className="text-green-400 text-xl font-medium">{passed}</p>
          <p className="text-gray-500 text-xs mt-1">Passed ✅</p>
        </div>
        <div className="bg-red-500/5 rounded-lg p-3 text-center">
          <p className="text-red-400 text-xl font-medium">{failed}</p>
          <p className="text-gray-500 text-xs mt-1">Failed ❌</p>
        </div>
      </div>

      {/* Success rate bar */}
      <div>
        <div className="flex justify-between mb-1">
          <p className="text-gray-400 text-xs">Success Rate</p>
          <p className="text-gray-400 text-xs">{successRate}%</p>
        </div>
        <div className="w-full bg-white/10 rounded-full h-1.5">
          <div
            className={`h-1.5 rounded-full transition-all ${
              successRate >= 60 ? "bg-green-400" : "bg-red-400"
            }`}
            style={{ width: `${successRate}%` }}
          />
        </div>
      </div>

    </div>
  );
}

export default QuizStats;