interface ProgressBarProps {
  progressPercent: number;
}

export default function ProgressBar({ progressPercent }: ProgressBarProps) {
  return (
    <div className="dark:bg-blue-850 h-4 w-full rounded-full bg-white p-1">
      <span
        style={{ width: `${progressPercent}%` }}
        className="block h-2 w-full rounded-full bg-purple-600"
      ></span>
    </div>
  );
}
