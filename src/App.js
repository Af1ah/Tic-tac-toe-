import { useState } from 'react';
import './App.css';

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState(null);
  const [gameOver, setGameOver] = useState(false);
  const [showNameModal, setShowNameModal] = useState(true);
  const [showWinnerModal, setShowWinnerModal] = useState(false);
  const [playerX, setPlayerX] = useState('');
  const [playerO, setPlayerO] = useState('');
  const [scores, setScores] = useState({ X: 0, O: 0 });
  const [tournamentWinner, setTournamentWinner] = useState(null);

  const calculateWinner = (squares) => {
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
    
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const handleClick = (index) => {
    if (board[index] || winner || gameOver) {
      return;
    }

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);

    const gameWinner = calculateWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
      setGameOver(true);
      const newScores = { ...scores };
      newScores[gameWinner]++;
      setScores(newScores);
      
      // Check if someone reached 3 wins (tournament winner)
      if (newScores[gameWinner] >= 3) {
        setTournamentWinner(gameWinner === 'X' ? playerX : playerO);
        setTimeout(() => setShowWinnerModal(true), 1500);
      } else {
        // Auto start next game after 2 seconds if no tournament winner yet
        setTimeout(() => {
          setBoard(Array(9).fill(null));
          setIsXNext(true);
          setWinner(null);
          setGameOver(false);
        }, 2000);
      }
    } else if (newBoard.every(square => square !== null)) {
      setGameOver(true);
      // Auto start next game after tie
      setTimeout(() => {
        setBoard(Array(9).fill(null));
        setIsXNext(true);
        setWinner(null);
        setGameOver(false);
      }, 2000);
    } else {
      setIsXNext(!isXNext);
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
    setGameOver(false);
  };

  const resetTournament = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
    setGameOver(false);
    setScores({ X: 0, O: 0 });
    setTournamentWinner(null);
    setShowWinnerModal(false);
    setShowNameModal(true);
  };

  const handleNameSubmit = (e) => {
    e.preventDefault();
    if (playerX.trim() && playerO.trim()) {
      setShowNameModal(false);
    }
  };

  const renderSquare = (index) => {
    return (
      <button
        className="game-square"
        onClick={() => handleClick(index)}
        disabled={board[index] || winner || gameOver}
      >
        {board[index]}
      </button>
    );
  };

  const getStatus = () => {
    if (winner) {
      const winnerName = winner === 'X' ? playerX : playerO;
      return `🎉 ${winnerName} wins this round! Next game starting...`;
    } else if (gameOver) {
      return "🤝 It's a tie! Next game starting...";
    } else {
      const currentPlayerName = isXNext ? playerX : playerO;
      return `${currentPlayerName}'s turn (${isXNext ? 'X' : 'O'})`;
    }
  };

  // Name Input Modal
  if (showNameModal) {
    return (
      <div className="modal-overlay">
        <div className="modal-content modal-content-animated">
          <h2 className="modal-title">
            🎮 Enter Player Names
          </h2>
          <div>
            <div className="form-group">
              <label className="form-label">
                Player X Name:
              </label>
              <input
                type="text"
                value={playerX}
                onChange={(e) => setPlayerX(e.target.value)}
                className="form-input"
                placeholder="Enter Player X name"
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">
                Player O Name:
              </label>
              <input
                type="text"
                value={playerO}
                onChange={(e) => setPlayerO(e.target.value)}
                className="form-input"
                placeholder="Enter Player O name"
                required
              />
            </div>
            <button
              onClick={handleNameSubmit}
              disabled={!playerX.trim() || !playerO.trim()}
              className="button button-primary"
              style={{ width: '100%' }}
            >
              🚀 Start Tournament!
            </button>
          </div>
          <p className="form-note">
            First to win 3 games wins the tournament! 🏆
          </p>
        </div>
      </div>
    );
  }

  // Tournament Winner Modal
  if (showWinnerModal && tournamentWinner) {
    return (
      <div className="modal-overlay modal-overlay-winner">
        <div className="modal-content">
          <div className="winner-trophy">🏆</div>
          <h1 className="winner-title">
            TOURNAMENT WINNER!
          </h1>
          <h2 className="winner-name">
            🎉 {tournamentWinner} 🎉
          </h2>
          <div className="winner-emojis">
            ✨🎊🎈✨
          </div>
          <p className="winner-message">
            Congratulations! You won the tournament by reaching 3 victories first!
          </p>
          <button
            onClick={resetTournament}
            className="button button-gradient"
          >
            🎮 New Tournament
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="game-board">
        <h1 className="game-title">
          Tic-Tac-Toe Tournament
        </h1>
        
        {/* Score Board */}
        <div className="score-board">
          <div className="score-player">
            <div className="score-player-name">{playerX} (X)</div>
            <div className="score-x">{scores.X}</div>
          </div>
          <div className="score-vs">
            <div className="score-vs-text">VS</div>
            <div className="score-vs-subtext">First to 3!</div>
          </div>
          <div className="score-player">
            <div className="score-player-name">{playerO} (O)</div>
            <div className="score-o">{scores.O}</div>
          </div>
        </div>
        
        <div className="status-container">
          <p className="status-text">
            {getStatus()}
          </p>
        </div>

        <div className="game-grid">
          {Array(9).fill(null).map((_, index) => (
            <div key={index}>
              {renderSquare(index)}
            </div>
          ))}
        </div>

        <div className="button-container">
          <button
            onClick={resetGame}
            className="button button-primary"
          >
            🔄 Skip to Next Round
          </button>
          <button
            onClick={resetTournament}
            className="button button-secondary"
          >
            🏁 New Tournament
          </button>
        </div>

        <div className="game-info">
          <p>{playerX} (X) vs {playerO} (O) • First to 3 wins! 🏆</p>
        </div>
      </div>
    </div>
  );
}

export default App;