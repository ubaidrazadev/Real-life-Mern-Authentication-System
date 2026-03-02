import React, { useState } from "react";
import axios from "axios";
import Input from "../Components/InputFields.jsx";
import { Link } from "react-router-dom";

const Signup = () => {
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setMessage(""); // Puraana message clear karein
  try {
    const res = await axios.post(`${import.meta.env.VITE_BASE_URL}/register`, formData);
    
    // Backend se success check karein
    if (res.status === 201 || res.data.success) {
      setMessage("Registration successful! Please check your email.");
    }
  } catch (err) {
    // Agar backend 400 ya 500 bhejta hai to catch block chalega
    setMessage(err.response?.data?.message || "Registration failed. Try again.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-gray-100 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Create Account</h2>
        <p className="text-gray-500 mb-8 text-sm">Join us to start taking smart notes</p>

        <form onSubmit={handleSubmit}>
          <Input label="Username" type="text" name="username" placeholder="John Doe" onChange={handleChange} />
          <Input label="Email Address" type="email" name="email" placeholder="john@example.com" onChange={handleChange} />
          <Input label="Password" type="password" name="password" placeholder="••••••••" onChange={handleChange} />

          <button
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-50"
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        {message && <p className="mt-4 text-sm font-medium text-indigo-600">{message}</p>}

        <p className="mt-6 text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-600 font-bold hover:underline">Log In</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;