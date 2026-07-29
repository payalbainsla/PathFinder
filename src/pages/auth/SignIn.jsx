import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../context/UserContext";

function SignIn() {
  const navigate = useNavigate();
  const { user, setUser } = useUser();
  const [formData, setFormData] = useState({
    email: "",
    password: ""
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

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is not valid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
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
    ...user,
    isNewUser: false,
    isLoggedIn: true,
  });
  navigate("/dashboard");

    // Baad me yahan backend API call hoga
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0F0B1A] px-4">
      <form 
        onSubmit={handleSubmit}
        className="bg-[#1A1525] p-8 rounded-xl w-full max-w-md"
      >
        <h2 className="text-white text-2xl font-medium mb-6 text-center">
          Welcome back
        </h2>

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

        <div className="mb-6">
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

        <button
          type="submit"
          className="w-full bg-[#7F77DD] text-white py-3 rounded-lg font-medium"
        >
          Sign In
        </button>

        <p className="text-gray-400 text-sm text-center mt-4">
          Don't have an account?{" "}
          <span 
            className="text-[#AFA9EC] cursor-pointer"
            onClick={() => navigate("/signup")}
          >
            Sign Up
          </span>
        </p>
      </form>
    </div>
  );
}

export default SignIn;