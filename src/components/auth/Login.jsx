import React, { useState } from "react";
import { authFetch } from "../../api/api";
import { Brain } from "lucide-react";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await authFetch.post("/auth/login", { username, password });

      // Save token + role
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userRole", res.data.role);

      // Redirect based on role
      if (res.data.role === "ADMIN") {
        window.location.href = "/admin";
      } else {
        window.location.href = "/student";
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Login failed. Please check your credentials.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 p-4 space-y-4">
      {/* Test Login Note */}
      <div className="max-w-md w-full text-center text-sm text-white bg-blue-500/80 p-3 rounded-md shadow-md">
        <p className="font-semibold mb-1">Note: Use these credentials for testing:</p>
        <p>
          Admin: <span className="font-mono">gaurav</span> /{" "}
          <span className="font-mono">gaurav123</span>
        </p>
        <p>
          Student: <span className="font-mono">student1</span> /{" "}
          <span className="font-mono">student123</span>
        </p>
        <p>Or register a new student account from the register page.</p>
      </div>

      <div className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-2xl shadow-xl overflow-hidden">
        {/* Logo Header */}
        <div className="p-6 text-center bg-gradient-to-r from-blue-400 to-blue-600">
          <div className="flex items-center justify-center mb-2">
            <Brain className="w-12 h-12 text-white mr-3" />
            <h1 className="text-3xl font-bold text-white">BrainQuest</h1>
          </div>
          <p className="text-white/80 text-sm">
            Sign in to continue your learning journey
          </p>
        </div>

        <form onSubmit={handleLogin} className="px-6 py-6 space-y-4">
          {/* Username */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <i className="fas fa-user text-gray-400"></i>
            </div>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {/* Password */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <i className="fas fa-lock text-gray-400"></i>
            </div>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <i className="fas fa-spinner fa-spin mr-2"></i> Signing in...
              </span>
            ) : (
              "Sign In"
            )}
          </button>

          {/* Register link */}
          <div className="text-center mt-4">
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <a
                href="/register"
                className="text-blue-600 font-semibold hover:underline"
              >
                Register
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
