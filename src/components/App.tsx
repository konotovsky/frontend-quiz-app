import { useState, useEffect } from "react";
import StartPage from "./pages/StartPage";
import QuizPage from "./pages/QuizPage";

export interface Question {
  question: string;
  options: string[];
  answer: string;
}

export interface Quiz {
  title: string;
  icon: string;
  bgIconColor: string;
  questions: Question[];
}

export default function App() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [selectedQuiz, setSelectedQuiz] = useState<Quiz | null>(null);

  const handleSelectQuiz = (quiz: Quiz) => {
    setSelectedQuiz(quiz);
  };

  const handleResetQuiz = () => {
    setSelectedQuiz(null);
  };

  useEffect(() => {
    fetch("/data.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Can't load data");
        }

        return response.json();
      })
      .then((data) => {
        setQuizzes(data.quizzes);
      });
  }, []);

  return (
    <main>
      {!selectedQuiz ? (
        <StartPage quizzes={quizzes} onSelect={handleSelectQuiz} />
      ) : (
        <QuizPage quiz={selectedQuiz} reset={handleResetQuiz} />
      )}
    </main>
  );
}
