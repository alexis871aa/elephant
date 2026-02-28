import { useState } from "react";

// Не используй function, используй стрелочную функцию
export const Elephant = ({ onFinish, resetGame }) => {
  // Всегда используй в props деструктуризацию, забудь про слово props!
  const [weight, setWeight] = useState(100);

  const handleFeedHealthyFood = () => {
    setWeight(weight + 20);
    if (weight + 20 === 200 && onFinish) {
      onFinish();
    }
  };

  const handleFeedJunkFood = () => {
    setWeight(weight - 20);
    if (weight - 20 === 0 && onFinish) {
      onFinish();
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
