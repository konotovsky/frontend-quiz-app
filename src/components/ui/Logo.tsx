import Icon, { type IconProps } from "./Icon";

export interface LogoProps extends IconProps {
  title: string;
}

export default function Logo({ imgSrc, title, bgIconColor }: LogoProps) {
  return (
    <div className="flex items-center gap-4 md:gap-8">
      <Icon imgSrc={imgSrc} bgIconColor={bgIconColor} />
      <span className="font-rubik text-lg font-medium text-blue-900 md:text-[28px] dark:text-white">
        {title}
      </span>
    </div>
  );
}
