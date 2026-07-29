import { useState } from "react";
import { useUser } from "../../context/UserContext";
import { ChevronDown, ChevronUp } from "lucide-react";

function SkillsTracker() {
  const { user } = useUser();
  const [isExpanded, setIsExpanded] = useState(false);

  const { learned, inProgress, pending } = user.skills;

  if (!user.selectedRoadmap) return null;

  const totalSkills = learned.length + pending.length;
  const isCompleted = pending.length === 0 && learned.length > 0;

  return (
    <div className="bg-white/[0.03] border border-white/10 rounded-xl p-5 mb-6">
      
      {/* Header — hamesha dikhega */}
      <div 
        className="flex items-center justify-between cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-3">
          <div>
            <p className="text-white text-sm font-medium">
              {user.selectedRoadmap.title} — Skills
            </p>
            <p className="text-gray-500 text-xs mt-0.5">
              {isCompleted 
                ? "🎉 All skills completed!" 
                : `${learned.length}/${totalSkills} skills learned`
              }
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Progress mini bar */}
          <div className="w-24 bg-white/10 rounded-full h-1.5">
            <div
              className="bg-[#7F77DD] h-1.5 rounded-full transition-all"
              style={{ width: totalSkills > 0 ? `${Math.round((learned.length / totalSkills) * 100)}%` : "0%" }}
            />
          </div>
          <span className="text-gray-500 text-xs">
            {totalSkills > 0 ? Math.round((learned.length / totalSkills) * 100) : 0}%
          </span>
          {isExpanded 
            ? <ChevronUp size={16} color="#6B7280" /> 
            : <ChevronDown size={16} color="#6B7280" />
          }
        </div>
      </div>

      {/* Expandable content */}
      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Learned */}
            <div>
              <p className="text-green-400 text-xs font-medium mb-2">
                ✅ Learned ({learned.length})
              </p>
              <div className="flex flex-wrap gap-2">
                {learned.length > 0 ? learned.map((skill) => (
                  <span key={skill} className="bg-green-500/10 text-green-400 border border-green-500/20 text-xs px-3 py-1 rounded-full">
                    {skill}
                  </span>
                )) : (
                  <p className="text-gray-500 text-xs">No skills learned yet</p>
                )}
              </div>
            </div>

            {/* Pending */}
            <div>
              <p className="text-gray-400 text-xs font-medium mb-2">
                ⏳ Pending ({pending.length})
              </p>
              <div className="flex flex-wrap gap-2">
                {pending.length > 0 ? pending.map((skill) => (
                  <span key={skill} className="bg-white/[0.03] text-gray-400 border border-white/10 text-xs px-3 py-1 rounded-full">
                    {skill}
                  </span>
                )) : (
                  <p className="text-gray-500 text-xs">All skills completed! 🎉</p>
                )}
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default SkillsTracker;