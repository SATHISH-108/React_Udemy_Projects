import React, { useContext, useState } from "react";
import Message from "./Message";
export const appContext = React.createContext();
export const userDetails = () => {
  return useContext(appContext);
};
export default function Chat() {
  const [userName, setUserName] = useState("sathish");
  return (
    <div>
      <h2>Chat Page</h2>
      <appContext.Provider
        value={{ userName, setUserName, age: 24, location: "Hyderabad" }}
      >
        <Message />
      </appContext.Provider>
      <hr />
    </div>
  );
}
