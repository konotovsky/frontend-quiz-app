import errorIcon from "/assets/images/icon-error.svg";

interface WrongNotificationProps {
  text: string;
}

export default function WrongNotification({ text }: WrongNotificationProps) {
  return (
    <span className="font-rubik flex items-center gap-2 text-lg font-medium text-red-500 md:text-2xl md:font-normal">
      <img src={errorIcon} alt="Error icon" />
      {text}
    </span>
  );
}
