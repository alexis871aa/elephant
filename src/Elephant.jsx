import { useState } from "react";

// Не используй function, используй стрелочную функцию. Так виднне + тут обычный компонент
export const Elephant = ({ resetGame }) => {
  // Всегда используй в props деструктуризацию (не знаешь что это гугли))) ) , забудь про слово props!
  const [weight, setWeight] = useState(100);

  const handleFeedHealthyFood = () => {
    setWeight(weight + 20);

    // поменял условие смотри внимательно у тебя в компоненте Elephant нет колбека onFinish, ты передаёшь только resetGame
    if (weight === 200 && resetGame) {
      resetGame();
    }
  };

  // с коллбеком тут таже история
  const handleFeedJunkFood = () => {
    setWeight(weight - 20);
    if (weight - 20 === 0 && resetGame) {
      resetGame();
    }
  };

  const elephantStyle = {
    fontSize: `${weight}px`,
  };

  return (
    <div>
      <h1>Покорми слона</h1>
      <button onClick={handleFeedHealthyFood}>
        Кормить слона полезной едой 🥬🍉🍌
      </button>
      <br />
      <button onClick={handleFeedJunkFood}>
        Кормить слона вредной едой 🍔🍬🍕
      </button>
      <div style={elephantStyle}>🐘</div>
      <button type="button" onClick={resetGame}>
        "Давай сыграем ещё раз"
      </button>
    </div>
  );
};
