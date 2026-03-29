import './board.css';
import { useMemo, useState } from 'react';

export default function Board({ playerOne, playerTwo }) {
  const [winnerSymbol, setWinnerSymbol] = useState(null);
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const currentPlayerName = xIsNext ? playerOne : playerTwo;
  const winnerName = winnerSymbol === 'X' ? playerOne : playerTwo;

  const isDraw = useMemo(() => {
    return squares.every((sq) => sq !== null) && !winnerSymbol;
  }, [squares, winnerSymbol]);

  function calculateWinner(nextSquares) {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (let i = 0; i < lines.length; i += 1) {
      const [a, b, c] = lines[i];
      if (nextSquares[a] && nextSquares[a] === nextSquares[b] && nextSquares[a] === nextSquares[c]) {
        return nextSquares[a];
      }
    }
    return null;
  }

  function handleClick(i) {
    if (squares[i] || winnerSymbol) {
      return;
    }

    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? 'X' : 'O';

    const nextWinner = calculateWinner(nextSquares);

    setSquares(nextSquares);
    setXIsNext(!xIsNext);
    if (nextWinner) {
      setWinnerSymbol(nextWinner);
    }
  }

  function handleReset() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
    setWinnerSymbol(null);
  }

  function Square({ value, onClick }) {
    return (
      <button type="button" onClick={onClick} className="square">
        {value}
      </button>
    );
  }

  return (
    <div className="game-layout">
      <div className="players-panel">
        <div className={`player-tag ${xIsNext ? 'active' : ''}`}>
          <span className="player-label">X</span>
          <span className="player-name">{playerOne}</span>
        </div>
        <div className={`player-tag ${!xIsNext ? 'active' : ''}`}>
          <span className="player-label">O</span>
          <span className="player-name">{playerTwo}</span>
        </div>
      </div>

      <div className="status-banner">
        {winnerSymbol && <span className="winner-text">🏆 {winnerName} wins!</span>}
        {!winnerSymbol && !isDraw && <span className="turn-text">Turn: {currentPlayerName}</span>}
        {isDraw && !winnerSymbol && <span className="draw-text">It&apos;s a draw!</span>}
      </div>

      <div className="board">
        {squares.map((value, index) => (
          <Square key={index} value={value} onClick={() => handleClick(index)} />
        ))}
      </div>

      <button type="button" className="reset-button" onClick={handleReset}>
        Reset game
      </button>
    </div>
  );
}

