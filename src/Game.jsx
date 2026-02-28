import { useState } from "react";
import { Counter } from "./Counter.jsx";
import { Elephant } from "./Elephant.jsx";

export const Game = () => {
  const [activePage, setActivePage] = useState("counter"); // обычно использую react-router для навигации, видимо тут учебный проект - тогда забей не очень важно

  const handleFinish = () => {
    setActivePage("elephant");
  };

  const resetGame = () => {
    setActivePage("counter");
  };

  return (
    <div>
      {activePage === "counter" && <Counter onFinish={handleFinish} />}
      {activePage === "elephant" && <Elephant resetGame={resetGame} />}
    </div>
  );
};
