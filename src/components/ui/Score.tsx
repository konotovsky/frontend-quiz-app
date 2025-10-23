import Logo, { type LogoProps } from "./Logo";

export interface ScoreProps extends LogoProps {
  current: number;
  total: number;
}

export default function Score({
  imgSrc,
  title,
  bgIconColor,
  current,
  total,
}: ScoreProps) {
  return (
    <div className="dark:bg-blue-850 flex max-w-[564px] flex-col items-center justify-center gap-4 rounded-xl bg-white p-8 shadow-[0_16px_40px_0_rgba(143,160,193,0.14)] md:rounded-3xl md:p-12 dark:shadow-[0_16px_40px_0_rgba(49,62,81,0.14)]">
      <Logo imgSrc={imgSrc} title={title} bgIconColor={bgIconColor} />
      <p className="font-rubik text-8xl font-medium text-blue-900 md:mt-6 md:text-[144px] dark:text-white">
        {current}
      </p>
      <span className="font-rubik text-grey-500 text-lg font-medium md:text-2xl xl:font-normal dark:text-blue-300">
        out of {total}
      </span>
    </div>
  );
}
