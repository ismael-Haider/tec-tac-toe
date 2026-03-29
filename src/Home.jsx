import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css';

export default function Home() {
  const [playerOne, setPlayerOne] = useState('');
  const [playerTwo, setPlayerTwo] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!playerOne.trim() || !playerTwo.trim()) return;

    navigate('/play', {
      state: {
        playerOne: playerOne.trim(),
        playerTwo: playerTwo.trim(),
      },
    });
  };

  return (
    <div className="app-shell">
      <div className="glass-card">
        <h1 className="app-title">Tic Tac Toe</h1>
        <p className="app-subtitle">Enter player names to start the game</p>

        <form className="player-form" onSubmit={handleSubmit}>
          <div className="field">
            <label>First player (X)</label>
            <input
              type="text"
              placeholder="Enter first player name"
              value={playerOne}
              onChange={(e) => setPlayerOne(e.target.value)}
            />
          </div>

          <div className="field">
            <label>Second player (O)</label>
            <input
              type="text"
              placeholder="Enter second player name"
              value={playerTwo}
              onChange={(e) => setPlayerTwo(e.target.value)}
            />
          </div>

          <button type="submit" className="primary-button">
            Start Game
          </button>
        </form>
      </div>
    </div>
  );
}

