// Login.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import {
  Mail,
  Lock,
  Sparkles,
  Heart,
  Shield,
  User,
  Users,
  Stethoscope,
  Settings,
} from "lucide-react";

interface UserData {
  email: string;
  password: string;
  role: "user" | "hr" | "doctor" | "admin";
}

const Login: React.FC = () => {
  const defaultValues: UserData = {
    email: "",
    password: "",
    role: "user",
  };

  const [userData, setUserData] = useState<UserData>(defaultValues);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const roles = [
    {
      name: "User",
      icon: User,
      color: "from-emerald-500 to-teal-500",
      description: "Wellness Seeker",
    },
    {
      name: "HR",
      icon: Users,
      color: "from-teal-500 to-cyan-500",
      description: "Human Resources",
    },
    {
      name: "Doctor",
      icon: Stethoscope,
      color: "from-cyan-500 to-blue-500",
      description: "Medical Professional",
    },
    {
      name: "Admin",
      icon: Settings,
      color: "from-blue-500 to-indigo-500",
      description: "System Administrator",
    },
  ] as const;

  const handleRoleChange = (roleName: string) => {
    const roleMap: Record<string, UserData["role"]> = {
      User: "user",
      HR: "hr",
      Doctor: "doctor",
      Admin: "admin",
    };
    setUserData({ ...userData, role: roleMap[roleName] });
  };

  const handleLogin = async () => {
    try {
      setLoading(true);

      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      login(data.user);
      localStorage.setItem("token", data.token);

      switch (data.user.role) {
        case "user":
          navigate("/");
          break;
        case "hr":
          navigate("/dashboard/hr");
          break;
        case "doctor":
          navigate("/dashboard/doctor");
          break;
        case "admin":
          navigate("/dashboard/hr");
          break;
        default:
          navigate("/");
      }
    } catch (err: any) {
      console.error(err);
      alert(err.message || "Error logging in");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden card-sacred spiritual-aura">
        <div className="flex flex-col lg:flex-row min-h-[600px]">
          {/* Left Side - Image Section */}
          <div className="lg:w-1/2 relative z-0 overflow-hidden cosmic-gradient">
            {/* Decorative Circles */}
            <div className="absolute inset-0">
              <div className="absolute top-20 left-20 w-32 h-32 bg-emerald-300/20 rounded-full blur-3xl animate-pulse"></div>
              <div
                className="absolute top-40 right-32 w-24 h-24 bg-teal-300/25 rounded-full blur-2xl animate-pulse"
                style={{ animationDelay: "2s" }}
              ></div>
              <div
                className="absolute bottom-32 left-1/3 w-28 h-28 bg-cyan-300/20 rounded-full blur-3xl animate-pulse"
                style={{ animationDelay: "4s" }}
              ></div>
            </div>

            {/* Floating particles */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-32 left-16 w-4 h-4 bg-emerald-300/45 rounded-full animate-sacred-pulse"></div>
              <div
                className="absolute top-48 right-24 w-5 h-5 bg-teal-300/35 rounded-full animate-spiritual-float"
                style={{ animationDelay: "1s" }}
              ></div>
              <div
                className="absolute bottom-40 left-1/3 w-3 h-3 bg-cyan-300/55 rounded-full animate-ping"
                style={{ animationDelay: "2s" }}
              ></div>
              <div
                className="absolute top-1/2 right-1/4 w-6 h-6 bg-emerald-200/30 rounded-full animate-sacred-pulse"
                style={{ animationDelay: "0.5s" }}
              ></div>
              <div
                className="absolute top-1/3 left-1/5 w-2 h-2 bg-teal-200/25 rounded-full animate-bounce"
                style={{ animationDelay: "1.5s" }}
              ></div>
              <div
                className="absolute bottom-1/3 right-1/5 w-4 h-4 bg-cyan-200/30 rounded-full animate-pulse"
                style={{ animationDelay: "2.5s" }}
              ></div>
            </div>

            {/* Left Content */}
            <div className="relative z-10 flex flex-col justify-center items-center text-white p-8 lg:p-12 text-center h-full">
              <div className="mb-8">
                <Sparkles className="h-16 w-16 text-emerald-300 mx-auto mb-4 animate-pulse" />
                <h2 className="text-3xl lg:text-4xl font-bold mb-4 bg-gradient-to-r from-white via-emerald-100 to-teal-200 bg-clip-text text-transparent">
                  Welcome to Nirvaha
                </h2>
                <p className="text-lg lg:text-xl text-emerald-100 max-w-md">
                  Your sacred journey to inner peace and spiritual wellness
                  begins here
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 max-w-md">
                <div className="glass-quantum rounded-3xl p-4 border border-white/20 divine-radiance">
                  <Heart className="h-6 w-6 lg:h-8 lg:w-8 text-emerald-300 mx-auto mb-2" />
                  <h3 className="font-semibold text-sm mb-1">Safe Space</h3>
                  <p className="text-xs text-emerald-100">
                    Judgment-free community
                  </p>
                </div>
                <div className="glass-quantum rounded-3xl p-4 border border-white/20 divine-radiance">
                  <Shield className="h-6 w-6 lg:h-8 lg:w-8 text-teal-300 mx-auto mb-2" />
                  <h3 className="font-semibold text-sm mb-1">Expert Care</h3>
                  <p className="text-xs text-teal-100">
                    Professional guidance
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="lg:w-1/2 flex items-center justify-center p-8 relative z-10">
            <div className="w-full max-w-md">
              {/* Title */}
              <div className="text-center mb-8">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <Sparkles className="h-8 w-8 text-emerald-500 animate-pulse" />
                  <span className="text-emerald-600 font-semibold tracking-wide">
                    SACRED LOGIN
                  </span>
                </div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-emerald-800 to-teal-800 bg-clip-text text-transparent mb-2">
                  Sign In
                </h1>
                <p className="text-gray-600">Enter your sacred space</p>
              </div>

              {/* Role Selector */}
              <div className="mb-8">
                <div className="flex justify-center items-center gap-8">
                  {roles.map((role) => (
                    <button
                      key={role.name}
                      onClick={() => handleRoleChange(role.name)}
                      className={`text-lg font-medium transition-all duration-200 ${
                        userData.role === role.name.toLowerCase()
                          ? "text-emerald-600 font-semibold border-b-2 border-emerald-500 pb-1"
                          : "text-gray-500 hover:text-gray-700"
                      }`}
                    >
                      {role.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Login Form */}
              <form
                className="space-y-6"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleLogin();
                }}
              >
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={userData.email}
                    onChange={(e) =>
                      setUserData({ ...userData, email: e.target.value })
                    }
                    className="w-full pl-12 pr-4 py-4 rounded-3xl border border-emerald-200 bg-white/95 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all text-gray-800 card-sacred"
                    required
                  />
                </div>

                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="password"
                    placeholder="Password"
                    value={userData.password}
                    onChange={(e) =>
                      setUserData({ ...userData, password: e.target.value })
                    }
                    className="w-full pl-12 pr-4 py-4 rounded-3xl border border-emerald-200 bg-white/95 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all text-gray-800 card-sacred"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-sacred text-white py-4 px-8 text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Signing In...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-5 w-5" />
                      Sign In
                    </>
                  )}
                </button>
              </form>

              {/* Create Account Button */}
              <div className="text-center mt-8">
                <p className="text-gray-600">
                  Don't have an account?{" "}
                  <button
                    onClick={() => navigate("/create-account")}
                    className="text-emerald-600 hover:text-emerald-700 font-semibold transition-colors"
                  >
                    Create Account
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
