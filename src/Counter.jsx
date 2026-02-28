import { useState } from "react";

export const Counter = (props) => {
  const [value, setValue] = useState(1);

  const handleClick = () => {
    setValue(value + 1);
    if (value + 1 === 5 && props.onFinish) {
      props.onFinish();
    }
  };
  return (
    <div>
      <h1>"Нажми на кнопку 4 раза, чтобы увидеть слона"</h1>
      <button onClick={handleClick}>+ {value}</button>
    </div>
  );
};
