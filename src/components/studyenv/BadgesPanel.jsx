import { useUser } from "../../context/UserContext";
import { Trophy, Lock } from "lucide-react";

const ALL_BADGES = [
  {
    id: "first_session",
    icon: "⏱️",
    title: "First Session",
    description: "Complete your first focus session",
    points: 50
  },
  {
    id: "focus_master",
    icon: "🎯",
    title: "Focus Master",
    description: "Complete a 60 minute session",
    points: 100
  },
  {
    id: "hydration_hero",
    icon: "💧",
    title: "Hydration Hero",
    description: "Take a water break",
    points: 30
  },
  {
    id: "task_crusher",
    icon: "✅",
    title: "Task Crusher",
    description: "Complete 5 tasks in one day",
    points: 75
  },
  {
    id: "note_taker",
    icon: "📝",
    title: "Note Taker",
    description: "Save your first note",
    points: 25
  },
  {
    id: "roadmap_starter",
    icon: "🗺️",
    title: "Roadmap Starter",
    description: "Select your first roadmap",
    points: 50
  },
  {
    id: "skill_learner",
    icon: "⚡",
    title: "Skill Learner",
    description: "Learn 5 skills",
    points: 100
  },
  {
    id: "quiz_taker",
    icon: "🧠",
    title: "Quiz Taker",
    description: "Complete your first quiz",
    points: 75
  }
];

function BadgesPanel() {
  const { user } = useUser();
  const earnedBadges = user.badges || [];
  const points = user.points || 0;

  return (
    <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 mb-6">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Trophy size={20} color="#AFA9EC" />
          <h2 className="text-white font-medium">Badges & Points</h2>
        </div>
        <div className="bg-[#7F77DD]/15 px-3 py-1 rounded-full">
          <p className="text-[#AFA9EC] text-sm font-medium">
            ⭐ {points} points
          </p>
        </div>
      </div>

      {/* Badges grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {ALL_BADGES.map((badge) => {
          const isEarned = earnedBadges.includes(badge.id);
          return (
            <div
              key={badge.id}
              className={`rounded-xl p-4 text-center border transition-all ${
                isEarned
                  ? "bg-[#7F77DD]/10 border-[#7F77DD]/30"
                  : "bg-white/[0.02] border-white/[0.05] opacity-50"
              }`}
            >
              <p className="text-2xl mb-2">
                {isEarned ? badge.icon : "🔒"}
              </p>
              <p className={`text-xs font-medium mb-1 ${
                isEarned ? "text-white" : "text-gray-500"
              }`}>
                {badge.title}
              </p>
              <p className="text-gray-600 text-xs">
                {isEarned ? `+${badge.points} pts` : badge.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Progress */}
      <div className="mt-4 pt-4 border-t border-white/10">
        <div className="flex justify-between mb-1">
          <p className="text-gray-500 text-xs">
            {earnedBadges.length}/{ALL_BADGES.length} badges earned
          </p>
          <p className="text-gray-500 text-xs">
            {Math.round((earnedBadges.length / ALL_BADGES.length) * 100)}%
          </p>
        </div>
        <div className="w-full bg-white/10 rounded-full h-1.5">
          <div
            className="bg-[#7F77DD] h-1.5 rounded-full transition-all"
            style={{
              width: `${Math.round((earnedBadges.length / ALL_BADGES.length) * 100)}%`
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default BadgesPanel;