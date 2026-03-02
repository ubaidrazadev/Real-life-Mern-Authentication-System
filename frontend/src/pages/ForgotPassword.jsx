import React, { useState } from "react";
import axios from "axios";
import Input from "../Components/InputFields.jsx";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(`${import.meta.env.VITE_BASE_URL}/forgot-password`, { email });
      if (res.data.success) {
        setMessage("OTP sent! Redirecting to reset page...");
        setTimeout(() => navigate(`/reset-password/${email}`), 2000);
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "User not found");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-gray-100 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Forgot Password?</h2>
        <p className="text-gray-500 mb-8 text-sm">Enter your email to receive a 6-digit OTP</p>

        <form onSubmit={handleSubmit}>
          <Input label="Email Address" type="email" placeholder="john@example.com" onChange={(e) => setEmail(e.target.value)} />
          <button
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition-all disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send OTP"}
          </button>
        </form>
        {message && <p className="mt-4 text-sm text-indigo-600 font-medium">{message}</p>}
      </div>
    </div>
  );
};

export default ForgotPassword;