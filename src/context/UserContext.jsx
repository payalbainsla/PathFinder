import { createContext, useState, useContext } from "react";

const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState({
    name: "Payal Bainsla",
    email: "bainslapayal377@gmail.com",
    phone: "",
    profilePhoto: null,
    isNewUser: false,
    isLoggedIn: false, //default: false, user is not logged in initially

    selectedRoadmap: null,
    progress: {
      completedSteps: [],
      currentStep: null,
      totalTimeSpent: 0, // in seconds

       points: 0,
       badges: [],
    },

    skills: {
      learned: [],
      inProgress: [],
      pending: [],
    },

    quizStats: {
      totalTests: 0,
      passed: 0,
      failed: 0,
    }
  });

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}