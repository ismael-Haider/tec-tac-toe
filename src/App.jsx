import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Board from './board';
import Home from './Home';
import './App.css';

function GameRouteWrapper() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state || {};

  const playerOne = state.playerOne || 'Player X';
  const playerTwo = state.playerTwo || 'Player O';

  const handleRestart = () => {
    navigate('/', { replace: true });
  };

  return (
    <div className="app-shell">
      <button className="restart" onClick={handleRestart}>
        Back
      </button>
      <Board playerOne={playerOne} playerTwo={playerTwo} />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/play" element={<GameRouteWrapper />} />
    </Routes>
  );
}

export default App;
