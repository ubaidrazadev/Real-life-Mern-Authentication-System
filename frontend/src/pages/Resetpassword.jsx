import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Input from "../Components/InputFields.jsx";

const ResetPassword = () => {
  const { email } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ otp: "", newPassword: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const verifyRes = await axios.post(`${import.meta.env.VITE_BASE_URL}/verify-otp/${email}`, { otp: formData.otp });
      
      if (verifyRes.data.success) {
        const changeRes = await axios.post(`${import.meta.env.VITE_BASE_URL}/change-password/${email}`, {
          newPassword: formData.newPassword,
          confirmPassword: formData.confirmPassword
        });

        if (changeRes.data.success) {
          alert("Password changed successfully!");
          navigate("/login");
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Reset Password</h2>
        
        {error && <p className="mb-4 text-red-500 text-sm text-center">{error}</p>}

        <form onSubmit={handleSubmit}>
          <Input label="6-Digit OTP" type="text" name="otp" placeholder="123456" onChange={handleChange} />
          <Input label="New Password" type="password" name="newPassword" placeholder="••••••••" onChange={handleChange} />
          <Input label="Confirm Password" type="password" name="confirmPassword" placeholder="••••••••" onChange={handleChange} />

          <button
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-all"
          >
            {loading ? "Processing..." : "Update Password"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;