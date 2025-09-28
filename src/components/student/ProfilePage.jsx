import React, { useState, useEffect } from "react";
import { authFetch } from "../../api/api";
import { Toaster, toast } from "react-hot-toast";

export default function ProfilePage() {
  const [profile, setProfile] = useState({
    id: null,
    username: "",
    fullName: "",
    email: "",
    phone: "",
    role: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  // ✅ Load current profile
  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await authFetch.get("/user/me");
      setProfile(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load profile");
    }
  };

  const handleChange = (e) =>
    setProfile({ ...profile, [e.target.name]: e.target.value });

  const handleSave = async () => {
    setIsLoading(true);
    try {
      await authFetch.put("/user/updateProfile", profile);
      toast.success("Profile updated successfully");
      fetchProfile();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data || "Failed to update profile");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto mt-8">
      <Toaster position="top-center" />
      <h2 className="text-2xl font-bold text-gray-800 mb-6">My Profile</h2>

      {/* Form */}
      <div className="grid grid-cols-1 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Username
          </label>
          <input
            name="username"
            value={profile.username}
            disabled
            className="w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-100"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Full Name
          </label>
          <input
            name="fullName"
            value={profile.fullName || ""}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full border border-gray-300 rounded-md px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={profile.email || ""}
            onChange={handleChange}
            placeholder="Email"
            className="w-full border border-gray-300 rounded-md px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone
          </label>
          <input
            name="phone"
            value={profile.phone || ""}
            onChange={handleChange}
            placeholder="Phone"
            className="w-full border border-gray-300 rounded-md px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Role
          </label>
          <input
            name="role"
            value={profile.role}
            disabled
            className="w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-100"
          />
        </div>
      </div>

      <button
        onClick={handleSave}
        disabled={isLoading}
        className="mt-6 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
      >
        {isLoading ? "Saving..." : "Save Changes"}
      </button>
    </div>
  );
}
