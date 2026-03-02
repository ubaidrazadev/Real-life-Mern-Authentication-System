import React, { useState } from "react";

const Input = ({ label, name, value, onChange, placeholder, error, type = "text" }) => {
  const [showPassword, setShowPassword] = useState(false);

  // Agar field password hai, toh state ke mutabiq type change karo
  const inputType = type === "password" && showPassword ? "text" : type;

  return (
    <div className="mb-4 text-left relative">
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      
      <div className="relative">
        <input
          type={inputType}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all ${
            error ? "border-red-500" : "border-gray-300"
          }`}
        />

        {/* Password Eye Button */}
        {type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-indigo-600 text-sm font-medium"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        )}
      </div>

      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};

export default Input;