import { useState, useEffect } from "react";
import sunDarkIcon from "../../assets/images/icon-sun-dark.svg";
import sunLightIcon from "../../assets/images/icon-sun-light.svg";
import moonDarkIcon from "../../assets/images/icon-moon-dark.svg";
import moonLightIcon from "../../assets/images/icon-moon-light.svg";

export default function ModeButton() {
  const [checked, setChecked] = useState(false);

  // Зчитуємо тему при завантаженні
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setChecked(true);
      document.body.classList.add("dark");
    }
  }, []);

  // При зміні перемикача — застосовуємо тему і зберігаємо в localStorage
  useEffect(() => {
    if (checked) {
      document.body.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [checked]);

  const handleChecked = () => {
    setChecked((prev) => !prev);
  };

  return (
    <div className="inline-flex items-center gap-2 md:gap-4">
      <img
        src={checked ? sunLightIcon : sunDarkIcon}
        alt="Sun icon"
        className="h-4 w-4 md:h-6 md:w-6"
      />
      <label className="relative inline-flex h-5 w-8 cursor-pointer md:h-7 md:w-12">
        <input
          type="checkbox"
          onChange={handleChecked}
          checked={checked}
          className="sr-only"
        />
        <span className="left absolute inset-0 rounded-full bg-purple-600"></span>
        <span
          className={`absolute top-1 left-1 h-3 w-3 rounded-full bg-white transition-transform duration-200 md:h-5 md:w-5 ${
            checked
              ? "translate-x-[0.75rem] md:translate-x-[1.25rem]"
              : "translate-x-0"
          }`}
        ></span>
      </label>
      <img
        src={checked ? moonLightIcon : moonDarkIcon}
        alt="Moon icon"
        className="h-4 w-4 md:h-6 md:w-6"
      />
    </div>
  );
}
