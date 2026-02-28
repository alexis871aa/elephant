import "./App.css";
import { Game } from "./Game.jsx";

// Используй export в таком виде, в зависимости от принятых правил в разных командах конечно, но обычно используют обычный export. default экспорт используется обычно при ленивой загрузке (lazy-loading)
export const App = () => <Game />;
