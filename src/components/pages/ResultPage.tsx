import Score from "../ui/Score";
import ModeButton from "../ui/ModeButton";
import Logo from "../ui/Logo";
import type { ScoreProps } from "../ui/Score";
import ButtonSubmit from "../ui/ButtonSubmit";

interface ResultPageProps extends ScoreProps {
  reset: () => void;
}

export default function ResultPage({
  imgSrc,
  title,
  bgIconColor,
  current,
  total,
  reset,
}: ResultPageProps) {
  return (
    <div className="container mx-auto px-6 md:px-18">
      <div className="flex items-center justify-between py-4 md:py-10 xl:py-[84px]">
        <Logo imgSrc={imgSrc} title={title} bgIconColor={bgIconColor} />
        <ModeButton />
      </div>
      <div className="flex flex-col items-start gap-10 xl:flex-row mt-8">
        <div>
          <h1 className="font-rubik text-[40px] leading-[100%] font-light text-blue-900 md:text-[64px] dark:text-white">
            Quiz completed
            <br />
            <span className="mt-2 block leading-[100%] font-medium">
              You scored...
            </span>
          </h1>
        </div>
        <div className="flex w-full flex-col gap-4 md:mx-auto md:w-[564px] md:gap-8 xl:mx-0 xl:ml-auto">
          <Score
            imgSrc={imgSrc}
            title={title}
            bgIconColor={bgIconColor}
            current={current}
            total={total}
          />
          <ButtonSubmit text="Play Again" onClick={reset} />
        </div>
      </div>
    </div>
  );
}
