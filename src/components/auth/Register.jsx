import React, { useState } from "react";
import { authFetch } from "../../api/api";
import { Brain } from "lucide-react";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      // ✅ FIX: correct backend endpoint
      await authFetch.post("/auth/register", {
        username,
        password,
        role: "STUDENT",
      });

      alert("✅ Registration successful! Please login.");
      window.location.href = "/"; // redirect to login
    } catch (err) {
      console.error(err);
      alert(
        err.response?.data?.message ||
          "❌ Registration failed. Username might be taken."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 p-4">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-2xl shadow-xl overflow-hidden">
        {/* Logo Header */}
        <div className="p-6 text-center bg-gradient-to-r from-blue-400 to-blue-600">
          <div className="flex items-center justify-center mb-2">
            <Brain className="w-12 h-12 text-white mr-3" />
            <h1 className="text-3xl font-bold text-white">BrainQuest</h1>
          </div>
          <p className="text-white/80 text-sm">
            Create an account to start your learning journey
          </p>
        </div>

        <form onSubmit={handleRegister} className="px-6 py-6 space-y-4">
          {/* Username */}
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            required
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            required
          />

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50"
          >
            {isLoading ? "Creating account..." : "Create Account"}
          </button>

          {/* Login redirect */}
          <p className="text-center text-sm text-gray-600">
            Already have an account?{" "}
            <a href="/" className="text-blue-600 font-semibold hover:underline">
              Login
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
