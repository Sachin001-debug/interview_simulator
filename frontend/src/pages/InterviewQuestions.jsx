import { useEffect, useState } from "react";
import axios from "axios";

const InterviewQns = () => {
  const [questions, setQuestions] = useState([]);
  const API = import.meta.env.VITE_API || "http://localhost:5000/api";
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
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
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      {questions.map((q, index) => (
        <p key={index}>
          {index + 1}. {q.question}
        </p>
      ))}
    </div>
  );
};

export default InterviewQns;