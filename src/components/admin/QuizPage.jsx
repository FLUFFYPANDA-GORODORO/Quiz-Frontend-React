import React, { useState, useEffect } from "react";
import { authFetch } from "../../api/api";
import { Toaster, toast } from "react-hot-toast";

export default function QuizPage() {
  const [quizzes, setQuizzes] = useState([]);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [questions, setQuestions] = useState([
    {
      questionTitle: "",
      option1: "",
      option2: "",
      option3: "",
      option4: "",
      rightAnswer: "",
      difficultyLevel: "",
      category: "",
    },
  ]);
  const [editId, setEditId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const fetchQuizzes = async () => {
    try {
      const res = await authFetch.get("/quiz/all");
      setQuizzes(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch quizzes");
    }
  };

  const handleQuestionChange = (index, field, value) => {
    const updated = [...questions];
    updated[index][field] = value;
    setQuestions(updated);
  };

  const handleAddQuestionField = () => {
    setQuestions([
      ...questions,
      {
        questionTitle: "",
        option1: "",
        option2: "",
        option3: "",
        option4: "",
        rightAnswer: "",
        difficultyLevel: "",
        category: "",
      },
    ]);
  };

  const removeQuestionField = (index) => {
    if (questions.length <= 1) return;
    const updated = [...questions];
    updated.splice(index, 1);
    setQuestions(updated);
  };

  const resetQuestionField = (index) => {
    const updated = [...questions];
    updated[index] = {
      questionTitle: "",
      option1: "",
      option2: "",
      option3: "",
      option4: "",
      rightAnswer: "",
      difficultyLevel: "",
      category: "",
    };
    setQuestions(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (editId) {
        await authFetch.put(`/quiz/update/${editId}`, {
          title,
          category,
          questions,
        });
        toast.success("Quiz updated successfully");
      } else {
        await authFetch.post("/quiz/createWithQuestions", {
          title,
          category,
          questions,
        });
        toast.success("Quiz created successfully");
      }

      setTitle("");
      setCategory("");
      setQuestions([
        {
          questionTitle: "",
          option1: "",
          option2: "",
          option3: "",
          option4: "",
          rightAnswer: "",
          difficultyLevel: "",
          category: "",
        },
      ]);
      setEditId(null);
      fetchQuizzes();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data || "Failed to save quiz");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await authFetch.delete(`/quiz/delete/${id}`);
      toast.error("Quiz deleted successfully");
      fetchQuizzes();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data || "Failed to delete quiz");
    }
  };

  const handleEdit = (q) => {
    setEditId(q.id);
    setTitle(q.title ?? "");
    setCategory(q.category ?? "");
    setQuestions(
      q.questions?.length
        ? q.questions.map((qs) => ({
            questionTitle: qs.questionTitle ?? "",
            option1: qs.option1 ?? "",
            option2: qs.option2 ?? "",
            option3: qs.option3 ?? "",
            option4: qs.option4 ?? "",
            rightAnswer: qs.rightAnswer ?? "",
            difficultyLevel: qs.difficultyLevel ?? "",
            category: qs.category ?? "",
          }))
        : [
            {
              questionTitle: "",
              option1: "",
              option2: "",
              option3: "",
              option4: "",
              rightAnswer: "",
              difficultyLevel: "",
              category: "",
            },
          ]
    );
    window.scrollTo(0, 0);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <Toaster position="top-center" />

      {/* CREATE / EDIT QUIZ FORM */}
      <div className="mb-8 max-h-[70vh] overflow-y-auto p-4 border border-gray-200 rounded-lg">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          {editId ? "Edit Quiz" : "Create New Quiz"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Quiz Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="text"
              placeholder="Quiz Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium text-gray-800">Questions</h3>
              <button
                type="button"
                onClick={handleAddQuestionField}
                className="text-blue-600 hover:text-blue-800"
              >
                + Add Question
              </button>
            </div>

            {questions.map((q, index) => (
              <div
                key={index}
                className="border border-gray-200 p-3 rounded-lg bg-gray-50"
              >
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-medium text-gray-700">
                    Question {index + 1}
                  </h4>
                  <div className="flex space-x-2">
                    <button
                      type="button"
                      onClick={() => resetQuestionField(index)}
                      className="text-gray-600 hover:text-gray-900"
                    >
                      Reset
                    </button>
                    {questions.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeQuestionField(index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Question Title"
                    value={q.questionTitle}
                    onChange={(e) =>
                      handleQuestionChange(index, "questionTitle", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Question Category"
                    value={q.category}
                    onChange={(e) =>
                      handleQuestionChange(index, "category", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />

                  {[1, 2, 3, 4].map((n) => (
                    <input
                      key={n}
                      type="text"
                      placeholder={`Option ${n}`}
                      value={q[`option${n}`]}
                      onChange={(e) =>
                        handleQuestionChange(index, `option${n}`, e.target.value)
                      }
                      className="w-full border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  ))}

                  <input
                    type="text"
                    placeholder="Right Answer"
                    value={q.rightAnswer}
                    onChange={(e) =>
                      handleQuestionChange(index, "rightAnswer", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Difficulty Level"
                    value={q.difficultyLevel}
                    onChange={(e) =>
                      handleQuestionChange(index, "difficultyLevel", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>
            ))}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          >
            {isLoading ? "Saving..." : editId ? "Update Quiz" : "Create Quiz"}
          </button>
        </form>
      </div>

      {/* ALL QUIZZES */}
      <h2 className="text-xl font-bold text-gray-800 mb-4">All Quizzes</h2>
      <div className="space-y-4">
        {quizzes.length === 0 && (
          <p className="text-gray-500 text-center py-4">No quizzes found</p>
        )}
        {quizzes.map((q) => (
          <div
            key={q.id}
            className="flex justify-between items-center p-4 bg-white border border-gray-200 rounded-lg shadow-sm"
          >
            <div>
              <h3 className="font-medium text-gray-800">{q.title}</h3>
              <p className="text-sm text-gray-500">
                {q.questions?.length || 0} questions
              </p>
            </div>
            <div className="flex space-x-2">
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
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
