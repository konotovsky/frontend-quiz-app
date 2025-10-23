import ButtonWithIcon from "../ui/ButtonWithIcon";
import ModeButton from "../ui/ModeButton";
import type { Quiz } from "../App";

interface StartPageProps {
  quizzes: Quiz[];
  onSelect: (quiz: Quiz) => void;
}

export default function StartPage({ quizzes, onSelect }: StartPageProps) {
  return (
    <div className="container mx-auto px-6 md:px-18">
      <div className="flex justify-end py-[26px] md:py-[54px] md:pb-12 xl:py-[98px]">
        <ModeButton />
      </div>
      <div className="xl:flex xl:justify-between">
        <div className="py-8 md:py-0 xl:w-[51%]">
          <h1 className="font-rubik text-[40px] leading-[100%] font-light text-blue-900 md:text-[64px] dark:text-white">
            Welcome to the
            <br />
            <span className="mt-2 block leading-[100%] font-medium">
              Frontend Quiz!
            </span>
          </h1>
          <p className="font-rubik text-grey-500 mt-4 text-sm italic md:text-xl xl:mt-12 dark:text-blue-300">
            Pick a subject to get started.
          </p>
        </div>
        <ul className="mt-2 flex flex-col gap-4 md:mt-16 md:gap-6 xl:mt-0 xl:w-[49%] xl:gap-4">
          {quizzes.map((quiz) => {
            return (
              <li
                key={quiz.title}
                onClick={() => onSelect(quiz)}
                className="cursor-pointer"
              >
                <ButtonWithIcon
                  imgSrc={quiz.icon}
                  title={quiz.title}
                  bgIconColor={quiz.bgIconColor}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
