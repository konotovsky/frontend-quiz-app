import clsx from "clsx";

export interface IconProps {
  imgSrc: string;
  bgIconColor?: string;
}

export default function Icon({ imgSrc, bgIconColor }: IconProps) {
  return (
    <div className={clsx("rounded-lg p-1.5 md:p-2", bgIconColor)}>
      <img
        src={imgSrc}
        alt="Icon"
        className="h-7 w-7 object-contain md:h-10 md:w-10"
      />
    </div>
  );
}
