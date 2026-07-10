import { useEffect, useState } from "react";
import axios from "axios";

const InterviewQns = () => {
  const API = import.meta.env.VITE_API || "http://localhost:5000/api";
  const token = localStorage.getItem("token");

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      setLoading(true);

      const res = await axios.post(
        `${API}/generate-questions`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setQuestions(res.data.questions);
      setAnswers(new Array(res.data.questions.length).fill(""));
    } catch (err) {
      console.error(err);
      alert("Failed to generate interview questions.");
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (index, value) => {
    const updated = [...answers];
    updated[index] = value;
    setAnswers(updated);
  };

  const submitAnswers = async () => {
    // Validate
    const hasEmptyAnswer = answers.some(
      (answer) => answer.trim() === ""
    );

    if (hasEmptyAnswer) {
      alert("Please answer all questions before submitting.");
      return;
    }

    try {
      setSubmitting(true);

      const res = await axios.post(
        `${API}/check-answers`,
        {
          questions,
          answers,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setResult(res.data.result);
    } catch (err) {
      console.error(err);
      alert("Failed to evaluate answers.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh] text-white text-xl">
        Generating Interview Questions...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-8">

      {questions.map((q, index) => (
        <div
          key={index}
          className="mb-12 bg-gray-900 rounded-3xl p-8 border border-gray-700 shadow-xl"
        >
          {/* Question */}
          <div className="flex items-start gap-4 mb-6">
            <div className="w-10 h-10 rounded-2xl bg-pink-600 flex items-center justify-center text-white font-semibold flex-shrink-0">
              {index + 1}
            </div>

            <h2 className="text-2xl font-semibold text-white leading-relaxed">
              {q.question}
            </h2>
          </div>

          {/* Answer */}
          <div className="relative">
            <textarea
              value={answers[index] || ""}
              onChange={(e) =>
                handleAnswerChange(index, e.target.value)
              }
              placeholder="Write your detailed answer..."
              className="w-full h-48 p-6 bg-gray-800 border border-gray-600 rounded-3xl focus:outline-none focus:border-pink-500 focus:ring-4 focus:ring-pink-500/20 text-lg text-white placeholder:text-gray-400 resize-none"
            />

            <button
              type="button"
              className="absolute bottom-5 right-5 w-14 h-14 rounded-2xl bg-pink-600 hover:bg-pink-500 text-white text-2xl shadow-lg"
              title="Voice Answer (Coming Soon)"
            >
              🎤
            </button>
          </div>
        </div>
      ))}

      {/* Submit */}
      {questions.length > 0 && (
        <div className="flex justify-center">
          <button
            onClick={submitAnswers}
            disabled={submitting}
            className="px-12 py-4 bg-pink-600 hover:bg-pink-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-lg font-semibold rounded-3xl shadow-lg transition"
          >
            {submitting ? "Checking Answers..." : "Submit All Answers"}
          </button>
        </div>
      )}

      {/* Result */}
      {result && (
        <div className="mt-16 bg-gray-900 rounded-3xl border border-gray-700 p-8">

          <h2 className="text-3xl font-bold text-white mb-6">
            Interview Result
          </h2>

          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-green-400">
              Overall Score: {result.overallScore}/100
            </h3>

            <p className="text-gray-300 mt-3">
              {result.summary}
            </p>
          </div>

          <div className="space-y-8">
            {result.results.map((item, index) => (
              <div
                key={index}
                className="border border-gray-700 rounded-2xl p-6"
              >
                <h3 className="text-white font-semibold text-xl mb-3">
                  {index + 1}. {item.question}
                </h3>

                <p className="text-pink-400 font-bold text-lg">
                  Score: {item.score}/10
                </p>

                <div className="mt-4">
                  <h4 className="text-white font-semibold">
                    Feedback
                  </h4>

                  <p className="text-gray-300 mt-2">
                    {item.feedback}
                  </p>
                </div>

                <div className="mt-5">
                  <h4 className="text-white font-semibold">
                    Ideal Answer
                  </h4>

                  <p className="text-gray-300 mt-2">
                    {item.idealAnswer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default InterviewQns;