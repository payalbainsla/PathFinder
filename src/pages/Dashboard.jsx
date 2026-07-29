import { useUser } from "../context/UserContext";
import WelcomeModal from "../components/dashboard/WelcomeModal";
import GreetingCard from "../components/dashboard/GreetingCard";
import ActiveRoadmapCard from "../components/dashboard/ActiveRoadmapCard";
import SkillsTracker from "../components/dashboard/SkillsTracker";
import QuizStats from "../components/dashboard/QuizStats";

function Dashboard() {
  const { user, setUser } = useUser();

  const handleCloseModal = () => {
    setUser({ ...user, isNewUser: false });
  };

  return (
    <div>
      {user.isNewUser && (
        <WelcomeModal onClose={handleCloseModal} />
      )}
      <GreetingCard />
      <ActiveRoadmapCard /> 
      <QuizStats />
      <SkillsTracker />                                                                         
    </div>
  );
}

export default Dashboard;