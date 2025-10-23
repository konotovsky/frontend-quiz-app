import Logo, { type LogoProps } from "./Logo";

export type ButtonWithIconProps = LogoProps;

export default function ButtonWithIcon({
  imgSrc,
  title,
  bgIconColor,
}: ButtonWithIconProps) {
  return (
    <div className="dark:bg-blue-850 rounded-xl bg-white p-4 shadow-xl md:rounded-3xl xl:p-6">
      <Logo imgSrc={imgSrc} title={title} bgIconColor={bgIconColor} />
    </div>
  );
}
