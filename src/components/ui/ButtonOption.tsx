import clsx from "clsx";

import correctIcon from "/assets/images/icon-correct.svg";
import incorrectIcon from "/assets/images/icon-incorrect.svg";

interface ButtonOptionProps {
  label: string;
  text: string;
  isSelected?: boolean;
  isCorrect?: boolean;
  revealAnswer?: boolean;
  onClick: () => void;
}

export default function ButtonOption({
  label,
  text,
  isSelected,
  isCorrect,
  revealAnswer,
  onClick,
}: ButtonOptionProps) {
  return (
    <li
      onClick={onClick}
      className={clsx(
        "dark:bg-blue-850 flex cursor-pointer items-center gap-4 rounded-xl border-[3px] bg-white p-[13px] shadow-[0_16px_40px_0_rgba(143,160,193,0.14)] md:gap-8 md:rounded-3xl xl:p-6 dark:shadow-[0_16px_40px_0_rgba(49,62,81,0.14)]",
        {
          "border-transparent":
            (!revealAnswer && !isSelected) || (revealAnswer && !isSelected),
          "border-purple-600": !revealAnswer && isSelected,
          "border-green-500": revealAnswer && isSelected && isCorrect,
          "border-red-500": revealAnswer && isSelected && !isCorrect,
        },
      )}
    >
      <span
        className={clsx(
          "font-rubik flex h-10 w-10 items-center justify-center rounded-md p-5 text-lg font-medium md:h-14 md:w-14 md:text-3xl",
          {
            "bg-grey-50 text-grey-500":
              (!revealAnswer && !isSelected) || (revealAnswer && !isSelected),
            "dark:text-blue-850 bg-purple-600 text-white":
              !revealAnswer && isSelected,
            "dark:text-blue-850 bg-green-500 text-white":
              revealAnswer && isSelected && isCorrect,
            "dark:text-blue-850 bg-red-500 text-white":
              revealAnswer && isSelected && !isCorrect,
          },
        )}
      >
        {label}
      </span>
      <p className="font-rubik text-lg font-medium text-blue-900 md:text-3xl dark:text-white">
        {text}
      </p>
      {isCorrect && revealAnswer && (
        <img className="ml-auto" src={correctIcon} alt="Icon" />
      )}
      {!isCorrect && revealAnswer && isSelected && (
        <img className="ml-auto" src={incorrectIcon} alt="Icon" />
      )}
    </li>
  );
}
