import { useUser } from "../context/UserContext";
import FocusTimer from "../components/studyenv/FocusTimer";
import TodoList from "../components/studyenv/TodoList";
import QuickNotes from "../components/studyenv/QuickNotes";
import BadgesPanel from "../components/studyenv/BadgesPanel";

function StudyEnv() {
  const { user, setUser } = useUser();

  const earnBadge = (badgeId, points) => {
    if (user.badges?.includes(badgeId)) return;
    setUser({
      ...user,
      points: (user.points || 0) + points,
      badges: [...(user.badges || []), badgeId]
    });
  };

  const handleSessionComplete = (minutes) => {
    earnBadge("first_session", 50);
    if (minutes >= 60) earnBadge("focus_master", 100);
  };

  return (
    <div>
      <h1 className="text-white text-2xl font-medium mb-2">Study Environment</h1>
      <p className="text-gray-400 text-sm mb-6">Your personal space to focus, plan and grow 🌱</p>

      {/* Top section — 2 columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <FocusTimer onSessionComplete={handleSessionComplete} />
        <TodoList earnBadge={earnBadge} />
      </div>

      {/* Quick Notes — full width */}
      <QuickNotes earnBadge={earnBadge} />

      {/* Badges — full width */}
      <BadgesPanel />
    </div>
  );
}

export default StudyEnv;