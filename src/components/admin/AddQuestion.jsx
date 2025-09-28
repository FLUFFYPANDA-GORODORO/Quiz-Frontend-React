import React, { useState, useEffect } from "react";
import { authFetch } from "../../api/api";
import { Toaster, toast } from "react-hot-toast";

export default function AddQuestion() {
  const [form, setForm] = useState({
    category: "",
    questionTitle: "",
    option1: "",
    option2: "",
    option3: "",
    option4: "",
    rightAnswer: "",
    difficultyLevel: "",
  });
  const [questions, setQuestions] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      const res = await authFetch.get("/question/allQuestions");
      setQuestions(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch questions");
    }
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (editingId) {
        await authFetch.put(`/question/update/${editingId}`, form);
        toast.success("Question updated successfully");
      } else {
        await authFetch.post("/question/add", form);
        toast.success("Question added successfully");
      }
      setForm({
        category: "",
        questionTitle: "",
        option1: "",
        option2: "",
        option3: "",
        option4: "",
        rightAnswer: "",
        difficultyLevel: "",
      });
      setEditingId(null);
      fetchQuestions();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data || "Failed to save question");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (q) => {
    setForm(q);
    setEditingId(q.id);
    window.scrollTo(0, 0);
  };

  const handleDelete = async (id) => {
    try {
      await authFetch.delete(`/question/delete/${id}`);
      toast.error("Question deleted successfully");
      fetchQuestions();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data || "Failed to delete question");
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <Toaster position="top-center" />
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        {editingId ? "Edit Question" : "Add New Question"}
      </h2>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8"
      >
        {Object.keys(form).map((key) => (
          <div key={key} className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1 capitalize">
              {key.replace(/([A-Z])/g, " $1").trim()}
            </label>
            <input
              type="text"
              name={key}
              value={form[key]}
              onChange={handleChange}
              placeholder={key.replace(/([A-Z])/g, " $1").trim()}
              className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
        ))}
        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          >
            {isLoading
              ? "Saving..."
              : editingId
              ? "Update Question"
              : "Add Question"}
          </button>
        </div>
      </form>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Question
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {questions.map((q) => (
              <tr key={q.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {q.id}
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  {q.questionTitle}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {q.category}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  <button
                    onClick={() => handleEdit(q)}
                    className="text-yellow-600 hover:text-yellow-900 bg-yellow-100 hover:bg-yellow-200 px-3 py-1 rounded-md text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(q.id)}
                    className="text-red-600 hover:text-red-900 bg-red-100 hover:bg-red-200 px-3 py-1 rounded-md text-sm"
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
