import { useUser } from "../../context/UserContext";
import { useNavigate } from "react-router-dom";
import { Map, ChevronRight } from "lucide-react";

function ActiveRoadmapCard() {
    const { user } = useUser();
    const navigate = useNavigate();

    const completedSteps = user.progress.completedSteps.length;
    const totalSteps = user.selectedRoadmap?.steps.length || 0;
    const progressPercent = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;

    // when no roadmap is selected then show empty state
    if(!user.selectedRoadmap) {
        return (
            <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 mb-6">
        <div className="flex items-center gap-3 mb-3">
          <Map size={20} color="#AFA9EC" />
          <p className="text-white font-medium">Active Roadmap</p>
        </div>
        <p className="text-gray-400 text-sm mb-4">
          You haven't selected a roadmap yet. Choose one to start tracking your progress.
        </p>
        <button
          onClick={() => navigate("/roadmap")}
          className="flex items-center gap-2 bg-[#7F77DD] text-white px-4 py-2 rounded-lg text-sm"
        >
          Explore Roadmaps
          <ChevronRight size={16} />
        </button>
      </div>
    );
  }

  // Roadmap selected — show progress
  return (
    <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Map size={20} color="#AFA9EC" />
          <p className="text-white font-medium">Active Roadmap</p>
        </div>
        <button
          onClick={() => navigate(`/roadmap/${user.selectedRoadmap.id}`)}
          className="text-[#AFA9EC] text-xs flex items-center gap-1"
        >
          View Roadmap <ChevronRight size={14} />
        </button>
      </div>

      <p className="text-white text-lg font-medium mb-1">
        {user.selectedRoadmap.title}
      </p>
      <p className="text-gray-400 text-sm mb-4">
        Step {user.progress.currentStep} of {totalSteps} — keep going!
      </p>

      {/* Progress bar */}
      <div className="w-full bg-white/10 rounded-full h-2 mb-2">
        <div
          className="bg-[#7F77DD] h-2 rounded-full transition-all"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
      <p className="text-gray-500 text-xs">
        {completedSteps}/{totalSteps} steps completed ({progressPercent}%)
      </p>
    </div>
        );
    }

    export default ActiveRoadmapCard;