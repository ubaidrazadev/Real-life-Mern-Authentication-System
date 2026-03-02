import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";

const VerifyEmail = () => {
  const { token } = useParams();
  const [status, setStatus] = useState("verifying");
  const [message, setMessage] = useState("Please wait while we verify your email...");
  const navigate = useNavigate();

  useEffect(() => {
    const verifyUserEmail = async () => {
      try {
        const res = await axios.post(`${import.meta.env.VITE_BASE_URL}/verify`, { token });
        
        if (res.data.success) {
          setStatus("success");
          setMessage("Email verified successfully! You can now log in.");
          setTimeout(() => navigate("/login"), 3000);
        }
      } catch (err) {
        setStatus("error");
        setMessage(err.response?.data?.message || "Verification failed. The link may be expired.");
      }
    };

    if (token) {
      verifyUserEmail();
    }
  }, [token, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 text-center">
      <div className="max-w-md w-full bg-white p-10 rounded-2xl shadow-xl border border-gray-100">
        
        <div className="mb-6 flex justify-center">
          {status === "verifying" && (
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
          )}
          {status === "success" && (
            <div className="h-16 w-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl font-bold">
              ✓
            </div>
          )}
          {status === "error" && (
            <div className="h-16 w-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-3xl font-bold">
              ✕
            </div>
          )}
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          {status === "verifying" ? "Verifying Email" : status === "success" ? "All Set!" : "Verification Failed"}
        </h2>
        
        <p className={`text-sm mb-8 ${status === "error" ? "text-red-500" : "text-gray-500"}`}>
          {message}
        </p>

        {status !== "verifying" && (
          <Link
            to="/login"
            className="inline-block bg-indigo-600 text-white px-8 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-all"
          >
            Go to Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;