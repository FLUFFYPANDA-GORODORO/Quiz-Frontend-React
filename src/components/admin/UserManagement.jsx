import React, { useState, useEffect } from "react";
import { authFetch } from "../../api/api";
import { Toaster, toast } from "react-hot-toast";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [formUser, setFormUser] = useState({
    id: null,
    username: "",
    password: "",
    role: "STUDENT",
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await authFetch.get("/user/all");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch users");
    }
  };

  const handleChange = (e) =>
    setFormUser({ ...formUser, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      if (formUser.id) {
        await authFetch.put(`/user/update/${formUser.id}`, formUser);
        toast.success("User updated successfully");
      } else {
        await authFetch.post("/user/register", formUser);
        toast.success("User added successfully");
      }
      setFormUser({ id: null, username: "", password: "", role: "STUDENT" });
      fetchUsers();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data || "Failed to save user");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (user) =>
    setFormUser({
      id: user.id,
      username: user.username,
      password: "",
      role: user.role,
    });

  const handleDelete = async (id) => {
    try {
      await authFetch.delete(`/user/delete/${id}`);
      toast.error("User deleted successfully");
      fetchUsers();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data || "Failed to delete user");
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <Toaster position="top-center" />
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        {formUser.id ? "Edit User" : "Add New User"}
      </h2>

      {/* Form */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Username
          </label>
          <input
            name="username"
            value={formUser.username}
            onChange={handleChange}
            placeholder="Username"
            className="w-full border border-gray-300 rounded-md px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={formUser.password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full border border-gray-300 rounded-md px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Role
          </label>
          <select
            name="role"
            value={formUser.role}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
          >
            <option value="STUDENT">STUDENT</option>
            <option value="ADMIN">ADMIN</option>
          </select>
        </div>
      </div>

      <button
        onClick={handleSubmit}
        disabled={isLoading}
        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50 mb-8"
      >
        {isLoading ? "Saving..." : formUser.id ? "Update User" : "Add User"}
      </button>

      {/* Users Table */}
      <h2 className="text-xl font-bold text-gray-800 mb-4">All Users</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Username
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Role
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {users.map((u) => (
              <tr key={u.id}>
                <td className="px-6 py-4 text-sm text-gray-500">{u.id}</td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  {u.username}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">{u.role}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  <button
                    onClick={() => handleEdit(u)}
                    className="text-yellow-600 hover:text-yellow-900 bg-yellow-100 px-3 py-1 rounded-md text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(u.id)}
                    className="text-red-600 hover:text-red-900 bg-red-100 px-3 py-1 rounded-md text-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
