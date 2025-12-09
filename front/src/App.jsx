// src/App.jsx
import { useState } from "react";
import Home from "./components/Home";
import TournamentPage from "./components/Tournament";
import Result from "./components/Result";

function App() {
  const [phase, setPhase] = useState("home"); // "home" | "tournament" | "result"
  const [genre, setGenre] = useState("ALL");
  const [round, setRound] = useState(null);
  const [winner, setWinner] = useState(null);

  // Home에서 "시작하기" 눌렀을 때
  const handleStart = (selectedGenre, selectedRound) => {
    setGenre(selectedGenre);
    setRound(selectedRound);
    setWinner(null);
    setPhase("tournament");
  };

  // Tournament에서 우승자가 결정됐을 때
  const handleFinish = (winnerMovie) => {
    setWinner(winnerMovie);
    setPhase("result");
  };

  // Result에서 "다시하기"
  const handleRestart = () => {
    setGenre("ALL");
    setRound(null);
    setWinner(null);
    setPhase("home");
  };

  return (
    <>
      {phase === "home" && <Home onStart={handleStart} />}

      {phase === "tournament" && (
        <TournamentPage genre={genre} round={round} onFinish={handleFinish} />
      )}

      {phase === "result" && (
        <Result movie={winner} onRestart={handleRestart} />
      )}
    </>
  );
}

export default App;
