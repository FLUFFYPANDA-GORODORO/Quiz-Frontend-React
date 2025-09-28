import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { authFetch } from "../../api/api";

const Quiz = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { quiz } = location.state;

  // Initialize selectedAnswers with questionId + selectedAnswer
  const [selectedAnswers, setSelectedAnswers] = useState(
    quiz.questions.map((q) => ({ questionId: q.id, selectedAnswer: "" }))
  );

  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [timer, setTimer] = useState(quiz.questions.length * 60);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Timer countdown
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAnswerSelect = (option) => {
    const updated = [...selectedAnswers];
    updated[currentQIndex] = {
      questionId: quiz.questions[currentQIndex].id,
      selectedAnswer: option,
    };
    setSelectedAnswers(updated);
  };

  const nextQuestion = () => {
    if (currentQIndex < quiz.questions.length - 1) {
      setCurrentQIndex(currentQIndex + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQIndex > 0) {
      setCurrentQIndex(currentQIndex - 1);
    }
  };

  const handleSubmit = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      console.log("Submitting answers:", selectedAnswers);

      // Submit attempt
      const res = await authFetch.post(`/attempt/submit/${quiz.id}`, selectedAnswers);

      navigate("/quiz-result", { state: { attempt: res.data } });
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to submit quiz. Please try again.");
      setIsSubmitting(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const currentQ = quiz.questions[currentQIndex];
  const progress = ((currentQIndex + 1) / quiz.questions.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        {/* Header */}
        <div className="bg-blue-600 px-6 py-4 text-white">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-xl font-bold">{quiz.title}</h2>
            <div className="text-lg font-semibold bg-blue-800 px-3 py-1 rounded">
              <i className="far fa-clock mr-1"></i> {formatTime(timer)}
            </div>
          </div>
          <p className="text-blue-100">{quiz.category}</p>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-gray-200 h-2">
          <div className="bg-blue-500 h-2" style={{ width: `${progress}%` }}></div>
        </div>

        {/* Question */}
        <div className="p-6">
          <div className="mb-2 text-sm text-gray-500">
            Question {currentQIndex + 1} of {quiz.questions.length}
          </div>
          <h3 className="text-lg font-medium text-gray-800 mb-6">
            {currentQ.questionTitle}
          </h3>

          {/* Options */}
          <div className="space-y-3 mb-6">
            {[currentQ.option1, currentQ.option2, currentQ.option3, currentQ.option4].map(
              (opt, i) => {
                const selectedForThisQ = selectedAnswers[currentQIndex]?.selectedAnswer;
                return (
                  <div
                    key={i}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedForThisQ === opt
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-300 hover:border-blue-300"
                    }`}
                    onClick={() => handleAnswerSelect(opt)}
                  >
                    <div className="flex items-center">
                      <div
                        className={`w-6 h-6 rounded-full border flex items-center justify-center mr-3 ${
                          selectedForThisQ === opt
                            ? "border-blue-500 bg-blue-500 text-white"
                            : "border-gray-400"
                        }`}
                      >
                        {String.fromCharCode(65 + i)}
                      </div>
                      <span>{opt}</span>
                    </div>
                  </div>
                );
              }
            )}
          </div>

          {/* Navigation */}
          <div className="flex justify-between">
            <button
              onClick={prevQuestion}
              disabled={currentQIndex === 0}
              className="bg-gray-200 text-gray-800 py-2 px-4 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 disabled:opacity-50"
            >
              Previous
            </button>
            {currentQIndex < quiz.questions.length - 1 ? (
              <button
                onClick={nextQuestion}
                disabled={!selectedAnswers[currentQIndex]?.selectedAnswer}
                className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!selectedAnswers[currentQIndex]?.selectedAnswer || isSubmitting}
                className="bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50"
              >
                {isSubmitting ? "Submitting..." : "Submit Quiz"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
