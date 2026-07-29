import { useState } from "react";
import { useUser } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import { CheckCircle, Clock, Circle, ChevronDown, ChevronUp } from "lucide-react";

function Skills() {
  const { user } = useUser();
  const navigate = useNavigate();
  const { learned, pending } = user.skills;
  const totalSkills = learned.length + pending.length;
  const progressPercent = totalSkills > 0 ? Math.round((learned.length / totalSkills) * 100) : 0;
  const isRoadmapComplete = totalSkills > 0 && learned.length === totalSkills;
  const [showDetail, setShowDetail] = useState(false);

  if (!user.selectedRoadmap) {
    return (
      <div className="max-w-2xl">
        <h1 className="text-white text-2xl font-medium mb-2">Skills</h1>
        <p className="text-gray-400 text-sm mb-8">Track your skills progress</p>
        <div className="bg-white/[0.03] border border-white/10 rounded-xl p-8 text-center">
          <p className="text-white font-medium mb-2">No roadmap selected</p>
          <p className="text-gray-400 text-sm mb-4">Select a roadmap first to start tracking your skills!</p>
          <button onClick={() => navigate("/roadmap")} className="bg-[#7F77DD] text-white px-5 py-2 rounded-lg text-sm">
            Explore Roadmaps
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-white text-2xl font-medium mb-2">Skills</h1>
      <p className="text-gray-400 text-sm mb-6">{user.selectedRoadmap.title} — your learning progress</p>

    {/* Progress Circle */}
<div className="flex justify-center mb-8">
  <div className="relative">
    <svg width="160" height="160" viewBox="0 0 160 160">
      {/* Background circle */}
      <circle
        cx="80"
        cy="80"
        r="65"
        fill="none"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="12"
      />
      {/* Progress arc */}
      <circle
        cx="80"
        cy="80"
        r="65"
        fill="none"
        stroke="#7F77DD"
        strokeWidth="12"
        strokeLinecap="round"
        strokeDasharray={`${2 * Math.PI * 65}`}
        strokeDashoffset={`${2 * Math.PI * 65 * (1 - progressPercent / 100)}`}
        transform="rotate(-90 80 80)"
        style={{ transition: "stroke-dashoffset 0.5s ease" }}
      />
    </svg>

    {/* Center text */}
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <p className="text-white text-3xl font-medium">{progressPercent}%</p>
      <p className="text-gray-500 text-xs mt-1">Complete</p>
    </div>
  </div>
</div>

      {/* Overview cards */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white/[0.03] border border-white/10 rounded-xl p-4 text-center">
          <p className="text-white text-2xl font-medium">{totalSkills}</p>
          <p className="text-gray-500 text-xs mt-1">Total Skills</p>
        </div>
        <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-4 text-center">
          <p className="text-green-400 text-2xl font-medium">{learned.length}</p>
          <p className="text-gray-500 text-xs mt-1">Learned ✅</p>
        </div>
        <div className="bg-white/[0.03] border border-white/10 rounded-xl p-4 text-center">
          <p className="text-gray-400 text-2xl font-medium">{pending.length}</p>
          <p className="text-gray-500 text-xs mt-1">Pending ⏳</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="bg-white/[0.03] border border-white/10 rounded-xl p-5 mb-8">
        <div className="flex justify-between mb-2">
          <p className="text-white text-sm font-medium">Overall Progress</p>
          <p className="text-[#AFA9EC] text-sm">{progressPercent}%</p>
        </div>
        <div className="w-full bg-white/10 rounded-full h-2">
          <div className="bg-[#7F77DD] h-2 rounded-full transition-all" style={{ width: `${progressPercent}%` }} />
        </div>
        <p className="text-gray-500 text-xs mt-2">{learned.length} of {totalSkills} skills learned</p>
      </div>

      {/* Roadmap Complete Card */}
      {isRoadmapComplete && (
        <div onClick={() => setShowDetail(!showDetail)} className="bg-green-500/10 border border-green-500/30 rounded-xl p-5 mb-4 cursor-pointer">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CheckCircle size={22} color="#4ade80" />
              <div>
                <p className="text-green-400 font-medium">{user.selectedRoadmap.title} — Completed! 🎉</p>
                <p className="text-gray-400 text-xs mt-0.5">All {totalSkills} skills learned — click to view details</p>
              </div>
            </div>
            {showDetail ? <ChevronUp size={16} color="#4ade80" /> : <ChevronDown size={16} color="#4ade80" />}
          </div>
        </div>
      )}

      {/* Step-wise detail */}
      {(!isRoadmapComplete || showDetail) && (
        <>
          <p className="text-gray-500 text-xs tracking-wide mb-4">SKILLS BY STEP</p>
          <div className="flex flex-col gap-4">
            {user.selectedRoadmap.steps.map((step) => {
              const stepSkills = step.skills || [];
              const learnedInStep = stepSkills.filter((s) => learned.includes(s));
              const isStepComplete = learnedInStep.length === stepSkills.length;
              const isStepStarted = learnedInStep.length > 0;

              return (
                <div key={step.stepNumber} className="bg-white/[0.03] border border-white/10 rounded-xl p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      {isStepComplete ? <CheckCircle size={18} color="#4ade80" /> : isStepStarted ? <Clock size={18} color="#facc15" /> : <Circle size={18} color="#6B7280" />}
                      <div>
                        <p className="text-white text-sm font-medium">Step {step.stepNumber} — {step.title}</p>
                        <p className="text-gray-500 text-xs">{learnedInStep.length}/{stepSkills.length} skills learned</p>
                      </div>
                    </div>
                    <div className="w-16 bg-white/10 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full transition-all ${isStepComplete ? "bg-green-400" : "bg-[#7F77DD]"}`}
                        style={{ width: stepSkills.length > 0 ? `${Math.round((learnedInStep.length / stepSkills.length) * 100)}%` : "0%" }}
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {stepSkills.map((skill) => {
                      const isLearned = learned.includes(skill);
                      return (
                        <span key={skill} className={`text-xs px-3 py-1 rounded-full border ${isLearned ? "bg-green-500/10 text-green-400 border-green-500/20" : "bg-white/[0.03] text-gray-500 border-white/10"}`}>
                          {isLearned ? "✓ " : ""}{skill}
                        </span>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export default Skills;