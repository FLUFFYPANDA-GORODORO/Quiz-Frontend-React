import React, { useState, useEffect } from "react";
import { authFetch } from "../api/api";
import { useNavigate } from "react-router-dom";
import StudentSidebar from "../components/student/StudentSidebar";
import StudentNavbar from "../components/student/StudentNavbar";

export default function StudentDashboard() {
  const [quizzes, setQuizzes] = useState([]);
  const [activeTab, setActiveTab] = useState("quizzes");
  const [collapsed, setCollapsed] = useState(false);
  const [loading, setLoading] = useState(true); // <-- loading state
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const res = await authFetch.get("/quiz/all");
        setQuizzes(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Failed to fetch quizzes:", err);
        setQuizzes([]);
      } finally {
        setLoading(false); // <-- stop loader
      }
    };
    fetchQuizzes();
  }, []);

  const startQuiz = (quiz) => {
    navigate("/quiz", { state: { quiz } });
  };

  const toggleSidebar = () => setCollapsed((prev) => !prev);

  const quizImage =
    "https://images.unsplash.com/photo-1524678714210-9917a6c619c2?q=80&w=1169&auto=format&fit=crop";

  return (
    <div className="h-screen flex flex-col">
      {/* Navbar */}
      <StudentNavbar toggleSidebar={toggleSidebar} />

      {/* Main Layout */}
      <div className="flex flex-1 pt-[64px]">
        {/* Sidebar */}
        <StudentSidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          collapsed={collapsed}
          onToggle={toggleSidebar}
        />

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {activeTab === "quizzes" ? (
            <>
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                Available Quizzes
              </h3>

              {/* Loader */}
              {loading ? (
                <div className="flex justify-center items-center h-40">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-600 border-solid"></div>
                </div>
              ) : quizzes.length === 0 ? (
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                  <p className="text-gray-500">
                    No quizzes available at the moment.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {quizzes.map((q) => (
                    <div
                      key={q.id}
                      className="bg-white rounded-lg shadow-md border hover:shadow-lg transition overflow-hidden"
                    >
                      <img
                        src={quizImage}
                        alt={q.title}
                        className="w-full h-32 object-cover"
                      />
                      <div className="p-4">
                        <h4 className="font-bold text-md text-gray-800 mb-1">
                          {q.title}
                        </h4>
                        <p className="text-sm text-gray-600 mb-1">
                          <span className="font-medium">Category:</span>{" "}
                          {q.category}
                        </p>
                        <p className="text-sm text-gray-600 mb-2">
                          <span className="font-medium">Questions:</span>{" "}
                          {q.questions?.length || 0}
                        </p>
                        <button
                          onClick={() => startQuiz(q)}
                          className="w-full bg-blue-600 text-white py-1.5 rounded-md hover:bg-blue-700 text-sm"
                        >
                          Start Quiz
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 mb-4">
              <p className="font-medium">Note:</p>
              <p>
                This section is under progress. Learning content will be
                available soon.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
