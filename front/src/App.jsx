// src/App.jsx
import { useState } from "react";
import Home from "./components/Home";
import Tournament from "./components/Tournament";
import Result from "./components/Result";
import Loading from "./components/Loading";
import { useMovies } from "./hooks/useMovies";
import { pickRandomMovies } from "./utils/pickRandomMovies";

export default function App() {
  const { movies, loading } = useMovies();
  const [stage, setStage] = useState("home"); // home | tournament | result
  const [roundMovies, setRoundMovies] = useState([]);
  const [winner, setWinner] = useState(null);

  if (loading) return <Loading />;

  function handleSelectRound(roundCount) {
    const selected = pickRandomMovies(movies, roundCount);
    setRoundMovies(selected);
    setStage("tournament");
  }

  function handleFinish(movie) {
    setWinner(movie);
    setStage("result");
  }

  function handleRestart() {
    setWinner(null);
    setRoundMovies([]);
    setStage("home");
  }

  return (
    <div>
      {stage === "home" && <Home onSelectRound={handleSelectRound} />}
      {stage === "tournament" && (
        <Tournament
          movies={roundMovies}
          onFinish={handleFinish}
          onBack={() => setStage("home")}
        />
      )}
      {stage === "result" && (
        <Result movie={winner} onRestart={handleRestart} />
      )}
    </div>
  );
}
