import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../context/UserContext";

function SignUp() {
  const navigate = useNavigate();
   const { setUser } = useUser();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is not valid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    
    setUser({
  name: formData.name,
  email: formData.email,
  phone: "",
  profilePhoto: null,
  isNewUser: true,
  isLoggedIn: true,
  selectedRoadmap: null,
  progress: {
    completedSteps: [],
    currentStep: 1,
    totalTimeSpent: 0,
  },
  skills: {
    learned: [],
    inProgress: [],
    pending: []
  },
  quizStats: {
    totalTests: 0,
    passed: 0,
    failed: 0,
  },
  points: 0,
  badges: []
});

    navigate("/dashboard");
  };  

   

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0F0B1A] px-4">
      <form 
        onSubmit={handleSubmit}
        className="bg-[#1A1525] p-8 rounded-xl w-full max-w-md"
      >
        <h2 className="text-white text-2xl font-medium mb-6 text-center">
          Create your account
        </h2>

        <div className="mb-4">
          <label className="text-gray-300 text-sm block mb-1">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full bg-[#0F0B1A] text-white border border-white/10 rounded-lg px-4 py-2"
          />
          {errors.name && (
            <p className="text-red-400 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        <div className="mb-4">
          <label className="text-gray-300 text-sm block mb-1">Email</label>
          <input
            type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-[#0F0B1A] text-white border border-white/10 rounded-lg px-4 py-2"
          />
          {errors.email && (
            <p className="text-red-400 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        <div className="mb-4">
          <label className="text-gray-300 text-sm block mb-1">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full bg-[#0F0B1A] text-white border border-white/10 rounded-lg px-4 py-2"
          />
          {errors.password && (
            <p className="text-red-400 text-sm mt-1">{errors.password}</p>
          )}
        </div>

        <div className="mb-6">
          <label className="text-gray-300 text-sm block mb-1">Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="w-full bg-[#0F0B1A] text-white border border-white/10 rounded-lg px-4 py-2"
          />
          {errors.confirmPassword && (
            <p className="text-red-400 text-sm mt-1">{errors.confirmPassword}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-[#7F77DD] text-white py-3 rounded-lg font-medium"
        >
          Sign Up
        </button>

        <p className="text-gray-400 text-sm text-center mt-4">
          Already have an account?{" "}
          <span 
            className="text-[#AFA9EC] cursor-pointer"
            onClick={() => navigate("/signin")}
          >
            Sign In
          </span>
        </p>
      </form>
    </div>
  );
}

export default SignUp;