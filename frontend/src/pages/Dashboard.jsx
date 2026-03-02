import React from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const flowSteps = [
    {
      title: "1. User Registration",
      desc: "User details (Username, Email, Password) collect kiye jate hain. Password ko 'bcrypt' ke zariye hash kar ke database mein secure kiya jata hai.",
      icon: "📝",
    },
    {
      title: "2. Email Verification",
      desc: "JWT token generate kar ke email bheji jati hai. Jab tak user link click nahi karta, 'isVerified' status false rehta hai.",
      icon: "📧",
    },
    {
      title: "3. Secure Login",
      desc: "Login par hum 'Access Token' (Short-lived) aur 'Refresh Token' (Long-lived) provide karte hain jo localStorage mein save hotay hain.",
      icon: "🔐",
    },
    {
      title: "4. Password Recovery",
      desc: "Forgot password flow mein 6-digit OTP use hota hai jiski ek 'Expiry Time' hoti hai taaki security compromised na ho.",
      icon: "🔄",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center border-b border-gray-100">
        <h1 className="text-xl font-bold text-indigo-600 tracking-tight">AuthMaster Pro</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600 font-medium">Hi, {user?.username || "User"}</span>
          <button 
            onClick={handleLogout}
            className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-red-100 transition-all"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto py-12 px-4">
        <header className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Authentication Flow Overview</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Aapne ek real-life, industry-standard authentication system successfully implement kar liya hai. 
            Niche iska technical breakdown diya gaya hai.
          </p>
        </header>

        {/* Flow Steps Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {flowSteps.map((step, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="text-3xl mb-4">{step.icon}</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">{step.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Security Badge Section */}
        <section className="mt-12 bg-indigo-600 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg shadow-indigo-200">
          <div>
            <h3 className="text-2xl font-bold mb-2">System is Secure!</h3>
            <p className="text-indigo-100 text-sm">
              Current features: JWT Auth, Password Hashing, OTP Expiry, Email Templating, & Middleware Protection.
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-md px-6 py-3 rounded-full font-mono text-sm border border-white/30">
            v1.0.0 Stable
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;