import React, { useContext, useState } from "react";
import "./Context.css";
export let appContext = React.createContext();
export let useGlobalContext = () => {
  return useContext(appContext);
};
const Display = ({ children }) => {
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const toggleDarkTheme = () => {
    setIsDarkTheme(!isDarkTheme);
  };
  let className = isDarkTheme ? "dark" : "light";

  return (
    <div className={className}>
      Display
      <hr />
      <appContext.Provider
        value={{
          name: "sathish",
          age: 24,
          location: "hyderabad",
          isDarkTheme,
          setIsDarkTheme,
          toggleDarkTheme,
        }}
      >
        {children}
      </appContext.Provider>
    </div>
  );
};
export default Display;
