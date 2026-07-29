import { Routes, Route } from "react-router-dom";
import Homepage from "../pages/Homepage";
import SignIn from "../pages/auth/SignIn";
import SignUp from "../pages/auth/SignUp";
import DashboardLayout from "../components/dashboard/DashboardLayout";
import Dashboard from "../pages/Dashboard";
import Roadmap from "../pages/Roadmap";
import RoadmapDetails from "../pages/RoadmapDetails";
import Skills from "../pages/Skills";
import InterviewPrep from "../pages/InterviewPrep";
import Resume from "../pages/Resume";
import StudyEnv from "../pages/StudyEnv";
import Profile from "../pages/Profile"; 
import ProtectedRoute from "../components/common/ProtectedRoute";
import Quiz from "../pages/Quiz";

function AppRoutes() {
  return (
   <Routes>
  <Route path="/" element={<Homepage />} />
  <Route path="/signin" element={<SignIn />} />
  <Route path="/signup" element={<SignUp />} />

  <Route element={<ProtectedRoute>
    <DashboardLayout />
  </ProtectedRoute>}>
    <Route path="/profile" element={<Profile />} />
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/roadmap" element={<Roadmap />} />
    <Route path="/roadmap/:fieldId" element={<RoadmapDetails />} />
    <Route path="/skills" element={<Skills />} />
    <Route path="/quiz" element={<Quiz />} />
    <Route path="/interview-prep" element={<InterviewPrep />} />
    <Route path="/resume" element={<Resume />} />
    <Route path="/study-env" element={<StudyEnv />} />
  </Route>

</Routes>
  );
}
export default AppRoutes;