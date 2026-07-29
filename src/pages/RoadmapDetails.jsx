import { useParams, useNavigate } from "react-router-dom";
import { roadmapFields } from "../data/RoadmapData"; 
import { ArrowLeft, CheckCircle } from "lucide-react";
import { useUser } from "../context/UserContext";
import { useState } from "react";
import SkillsOnboardingModal from "../components/dashboard/SkillsOnboardingModal";

function RoadmapDetails() {
  const { fieldId } = useParams();
  const navigate = useNavigate();
  const { user, setUser } = useUser();
  const [showOnboarding, setShowOnboarding] = useState(false);

  const field = roadmapFields.find((f) => f.id === fieldId);

  const handleSetActive = () => {
    setShowOnboarding(true);
  };

  const handleOnboardingComplete = (preExistingSkills) => {
  const allSkills = field.steps.flatMap((step) => step.skills || []);
  const pendingSkills = allSkills.filter(
    (skill) => !preExistingSkills.includes(skill)
  );

  // Auto-complete steps jinki SAARI skills pehle se aati hain
  const autoCompletedSteps = field.steps
    .filter((step) => {
      const stepSkills = step.skills || [];
      return (
        stepSkills.length > 0 &&
        stepSkills.every((skill) => preExistingSkills.includes(skill))
      );
    })
    .map((step) => step.stepNumber);

  setUser({
    ...user,
    selectedRoadmap: field,
    progress: {
      completedSteps: autoCompletedSteps,  // ← auto-completed steps
      currentStep: autoCompletedSteps.length > 0 
        ? Math.max(...autoCompletedSteps) + 1 
        : 1,
      totalTimeSpent: 0,
    },
    skills: {
      learned: preExistingSkills,
      inProgress: [],
      pending: pendingSkills
    }
  });

  setShowOnboarding(false);
};
 const handleStepComplete = (stepNumber) => {
  
   console.log("fieldId from URL:", fieldId);
  console.log("field found:", field?.title);
  console.log("field.steps:", field?.steps?.length);
  console.log("stepNumber:", stepNumber, typeof stepNumber);

  const isCompleted = user.progress.completedSteps.includes(stepNumber);
  const updatedSteps = isCompleted
    ? user.progress.completedSteps.filter((s) => s !== stepNumber)
    : [...user.progress.completedSteps, stepNumber];

  // ← Number me convert karo — yeh fix hai
  const step = field.steps.find((s) => Number(s.stepNumber) === Number(stepNumber));
  const stepSkills = step?.skills || [];

  console.log("Found step:", step);
  console.log("Step skills:", stepSkills);

  let updatedLearned = [...user.skills.learned];
  let updatedPending = [...user.skills.pending];

  if (!isCompleted) {
    updatedLearned = [...new Set([...updatedLearned, ...stepSkills])];
    updatedPending = updatedPending.filter((s) => !stepSkills.includes(s));
  } else {
    updatedLearned = updatedLearned.filter((s) => !stepSkills.includes(s));
    updatedPending = [...new Set([...updatedPending, ...stepSkills])];
  }

  setUser({
    ...user,
    progress: {
      ...user.progress,
      completedSteps: updatedSteps,
      currentStep: updatedSteps.length > 0 ? Math.max(...updatedSteps) + 1 : 1
    },
    skills: {
      ...user.skills,
      learned: updatedLearned,
      pending: updatedPending
    }
  });
};
  if (!field) {
    return (
      <div className="text-white">
        <p>Field not found.</p>
        <button onClick={() => navigate("/roadmap")} className="text-[#AFA9EC] mt-4">
          ← Back to Roadmaps
        </button>
      </div>
    );
  }

  const isComingSoon = field.steps.length === 0;

  return (
    <div className="max-w-3xl">

      {showOnboarding && (
        <SkillsOnboardingModal
          field={field}
          onComplete={handleOnboardingComplete}
        />
      )}

      <button
        onClick={() => navigate("/roadmap")}
        className="flex items-center gap-2 text-gray-400 text-sm mb-6 hover:text-white"
      >
        <ArrowLeft size={16} />
        Back to Roadmaps
      </button>

      <div className="flex items-center justify-between mb-2">
        <h1 className="text-white text-2xl font-medium">{field.title}</h1>
        {!isComingSoon && (
          <button
            onClick={handleSetActive}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              user.selectedRoadmap?.id === field.id
                ? "bg-green-500/20 text-green-400 border border-green-500/30"
                : "bg-[#7F77DD] text-white"
            }`}
          >
            {user.selectedRoadmap?.id === field.id ? "✓ Active Roadmap" : "Set as Active"}
          </button>
        )}
      </div>

      <p className="text-gray-400 text-sm mb-8">{field.description}</p>

      {isComingSoon ? (
        <div className="bg-white/[0.03] border border-white/10 rounded-xl p-8 text-center">
          <p className="text-gray-400">This roadmap is coming soon. Check back later!</p>
          <button onClick={() => navigate("/roadmap")} className="mt-4 text-[#AFA9EC] text-sm">
            Explore other roadmaps →
          </button>
        </div>
      ) : (
        <>
          {field.prerequisites.length > 0 && (
            <div className="bg-[#7F77DD]/10 border border-[#7F77DD]/20 rounded-xl p-5 mb-8">
              <p className="text-[#AFA9EC] text-sm font-medium mb-3">
                📋 Prerequisites — Know these before you start
              </p>
              <ul className="flex flex-col gap-2">
                {field.prerequisites.map((prereq, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-300 text-sm">
                    <CheckCircle size={16} color="#AFA9EC" className="mt-0.5 flex-shrink-0" />
                    {prereq}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="text-gray-500 text-xs tracking-wide mb-4">YOUR LEARNING PATH</p>

          <div className="flex flex-col gap-4">
            {field.steps.map((step, index) => (
              <div key={step.stepNumber} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-[#7F77DD]/20 border border-[#7F77DD]/40 flex items-center justify-center flex-shrink-0">
                    <span className="text-[#AFA9EC] text-xs font-medium">{step.stepNumber}</span>
                  </div>
                  {index < field.steps.length - 1 && (
                    <div className="w-px h-full bg-white/10 mt-2" />
                  )}
                </div>

                <div className="bg-white/[0.03] border border-white/10 rounded-xl p-4 flex-1 mb-4">
                  
                  {/* Title + Mark Done button */}
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-white font-medium">{step.title}</p>
                    {user.selectedRoadmap?.id === field.id && (
                      <button
                        onClick={() => handleStepComplete(step.stepNumber)}
                        className={`text-xs px-3 py-1 rounded-full border ${
                          user.progress.completedSteps.includes(step.stepNumber)
                            ? "bg-green-500/20 text-green-400 border-green-500/30"
                            : "border-white/20 text-gray-400"
                        }`}
                      >
                        {user.progress.completedSteps.includes(step.stepNumber) ? "✓ Done" : "Mark Done"}
                      </button>
                    )}
                  </div>

                  <p className="text-gray-400 text-sm mb-3">{step.description}</p>

                  {step.resources && step.resources.length > 0 && (
                    <div>
                      <p className="text-gray-500 text-xs mb-2">📚 Resources:</p>
                      <div className="flex flex-wrap gap-2">
                        {step.resources.map((resource, i) => (
                          <a
                            key={i}
                            href={resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#7F77DD]/10 text-[#AFA9EC] text-xs px-3 py-1 rounded-full hover:bg-[#7F77DD]/20 flex items-center gap-1"
                          >
                            {resource.lang === "Hindi" ? "🇮🇳" : "🌐"} {resource.name}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default RoadmapDetails;