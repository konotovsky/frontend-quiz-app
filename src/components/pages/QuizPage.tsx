import { useState } from "react";
import Logo from "../ui/Logo";
import ModeButton from "../ui/ModeButton";
import type { Quiz } from "../App";
import ProgressBar from "../ui/ProgressBar";
import ButtonOption from "../ui/ButtonOption";
import ButtonSubmit from "../ui/ButtonSubmit";
import ResultPage from "./ResultPage";
import WrongNotification from "../ui/WrongNotification";

interface QuizPageProps {
  quiz: Quiz;
  reset: () => void;
}

export default function QuizPage({ quiz, reset }: QuizPageProps) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [revealAnswer, setRevealAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [error, setError] = useState(false);

  const question = quiz.questions[index];
  const progressPercent = ((index + 1) / quiz.questions.length) * 100;

  const handleSubmit = () => {
    setError(false);

    if (!selected) {
      setError(true);

      return;
    }

    setRevealAnswer(true);

    if (selected === question.answer) {
      setScore((prev) => prev + 1);
    }

    setTimeout(() => {
      setRevealAnswer(false);
      setSelected(null);
      setIndex((prev) => prev + 1);
    }, 1000);
  };

  if (index >= quiz.questions.length) {
    return (
      <ResultPage
        imgSrc={quiz.icon}
        title={quiz.title}
        bgIconColor={quiz.bgIconColor}
        current={score}
        total={quiz.questions.length}
        reset={reset}
      />
    );
  }

  return (
    <div className="container mx-auto px-6 md:px-16">
      <div className="flex items-center justify-between py-4 md:py-10 xl:py-[84px]">
        <Logo
          imgSrc={quiz.icon}
          title={quiz.title}
          bgIconColor={quiz.bgIconColor}
        />
        <ModeButton />
      </div>
      <div className="xl:flex xl:justify-between">
        <div className="flex flex-col gap-4 py-8 md:gap-6 xl:w-[40%]">
          <p className="font-rubik text-grey-500 text-sm italic md:text-[20px] dark:text-blue-300">
            {`Question ${index + 1} of ${quiz.questions.length}`}
          </p>
          <h2 className="font-rubik text-xl font-medium text-blue-900 md:text-4xl dark:text-white">
            {question.question}
          </h2>
          <div className="mt-2 xl:mt-auto xl:mb-30">
            <ProgressBar progressPercent={progressPercent} />
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-4 md:mb-2 md:gap-8 xl:w-[50%]">
          <div className="flex flex-col gap-4 md:gap-6">
            {question.options.map((option, idx) => (
              <ButtonOption
                key={option}
                label={String.fromCharCode(65 + idx)}
                text={option}
                isSelected={selected === option}
                isCorrect={revealAnswer && option === question.answer}
                revealAnswer={revealAnswer}
                onClick={() => setSelected(option)}
              />
            ))}
          </div>
          <ButtonSubmit text="Submit Answer" onClick={handleSubmit} />
          {error ? (
            <div className="flex justify-center">
              <WrongNotification text="Please select an answer" />
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
