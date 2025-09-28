import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const QuizResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const attempt = location.state?.attempt;

  if (!attempt) {
    // If someone refreshes the page without state, redirect
    navigate("/student");
    return null;
  }

  const scorePercentage = (attempt.score / attempt.totalQuestions) * 100;

  const getResult = () => {
    if (scorePercentage >= 80) return { msg: "Excellent!", color: "text-green-600" };
    if (scorePercentage >= 60) return { msg: "Good job!", color: "text-blue-600" };
    if (scorePercentage >= 40) return { msg: "Not bad!", color: "text-yellow-600" };
    return { msg: "Keep practicing!", color: "text-red-600" };
  };

  const { msg, color } = getResult();

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        {/* Header */}
        <div className="bg-blue-600 px-6 py-4 text-white text-center">
          <h2 className="text-2xl font-bold">Quiz Completed!</h2>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="text-center mb-6">
            <div className="w-32 h-32 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-3xl font-bold text-blue-600">
                {attempt.score}/{attempt.totalQuestions}
              </span>
            </div>
            <h3 className={`text-xl font-semibold ${color} mb-2`}>{msg}</h3>
            <p className="text-gray-600">
              You scored {attempt.score} out of {attempt.totalQuestions} questions correctly.
            </p>
          </div>

          <button
            onClick={() => navigate("/student")}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuizResults;
