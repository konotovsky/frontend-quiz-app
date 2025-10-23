interface ButtonSubmitProps {
  text: string;
  onClick: () => void;
}

export default function ButtonSubmit({ text, onClick }: ButtonSubmitProps) {
  return (
    <button
      className="font-rubik w-full cursor-pointer rounded-xl bg-purple-600 p-4 text-lg font-medium text-white hover:bg-purple-600/50 md:rounded-3xl md:p-8 md:text-[28px]"
      type="button"
      onClick={onClick}
    >
      {text}
    </button>
  );
}
