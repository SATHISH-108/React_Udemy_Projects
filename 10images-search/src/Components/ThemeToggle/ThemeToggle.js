import React from "react";
import { useGlobalContext } from "../Context/Context";
import { BsFillMoonFill, BsFillSunFill } from "react-icons/bs";
export default function ThemeToggle() {
  const { isDarkTheme, setIsDarkTheme, toggleDarkTheme } = useGlobalContext();

  return (
    <div>
      ThemeToggle
      <hr />
      <button onClick={toggleDarkTheme}>
        {isDarkTheme ? (
          <BsFillMoonFill
          //   style={{ background: "red" }}
          />
        ) : (
          <BsFillSunFill
          //    style={{ color: "green" }}
          />
        )}
      </button>
    </div>
  );
}
