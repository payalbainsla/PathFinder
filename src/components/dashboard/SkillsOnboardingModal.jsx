import { useState } from "react";
import { X } from "lucide-react";

function SkillsOnboardingModal({ field, onComplete }) {
  // Saari skills ek flat array me nikalo (sabhi steps ki skills)
  const allSkills = field.steps.flatMap((step) => step.skills || []);
  
  const [selectedSkills, setSelectedSkills] = useState([]);

  const handleToggleSkill = (skill) => {
    setSelectedSkills((prev) =>
      prev.includes(skill)
        ? prev.filter((s) => s !== skill)
        : [...prev, skill]
    );
  };

  const handleComplete = () => {
    onComplete(selectedSkills);
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
      <div className="bg-[#1A1525] border border-white/10 rounded-2xl p-6 max-w-lg w-full max-h-[80vh] overflow-y-auto">
        
        {/* Header */}
        <h2 className="text-white text-lg font-medium mb-1">
          Before you start — {field.title}
        </h2>
        <p className="text-gray-400 text-sm mb-5">
          Select skills you already know — we'll skip those and track the rest.
        </p>

        {/* Skills checkboxes */}
        <div className="flex flex-wrap gap-2 mb-6">
          {allSkills.map((skill) => (
            <button
              key={skill}
              onClick={() => handleToggleSkill(skill)}
              className={`px-3 py-1.5 rounded-full text-sm border transition-all ${
                selectedSkills.includes(skill)
                  ? "bg-[#7F77DD]/20 text-[#AFA9EC] border-[#7F77DD]/50"
                  : "bg-white/[0.03] text-gray-400 border-white/10"
              }`}
            >
              {selectedSkills.includes(skill) ? "✓ " : ""}{skill}
            </button>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={handleComplete}
            className="bg-[#7F77DD] text-white px-5 py-2 rounded-lg text-sm font-medium flex-1"
          >
            {selectedSkills.length > 0 
              ? `Start — ${selectedSkills.length} skills already known` 
              : "Start from beginning"}
          </button>
          <button
            onClick={() => onComplete([])}
            className="border border-white/20 text-gray-400 px-4 py-2 rounded-lg text-sm"
          >
            Skip
          </button>
        </div>

      </div>
    </div>
  );
}

export default SkillsOnboardingModal;