// src/components/Home.jsx
import { useState } from "react";
import { GENRE_LIST } from "../data/genres"; // 이미 있는 파일
import "../styles/home.css";

export default function Home({ onStart }) {
  const [selectedGenre, setSelectedGenre] = useState("ALL");
  const [selectedRound, setSelectedRound] = useState(null);

  const ROUND_OPTIONS = [16, 32, 64, 128];

  return (
    <div className="home-container">
      <h1>🎬 영화 월드컵</h1>
      <p>장르와 라운드를 선택하세요</p>

      {/* 장르 선택 */}
      <div className="genre-buttons">
        {GENRE_LIST.map((g) => (
          <button
            key={g.id}
            className={selectedGenre === g.id ? "active" : ""}
            onClick={() => setSelectedGenre(g.id)}
          >
            {g.name}
          </button>
        ))}
      </div>

      {/* 라운드 선택 */}
      <div className="round-buttons">
        {ROUND_OPTIONS.map((r) => (
          <button
            key={r}
            className={selectedRound === r ? "active" : ""}
            onClick={() => setSelectedRound(r)}
          >
            {r}강
          </button>
        ))}
      </div>

      {/* 시작 버튼 */}
      <button
        className="start-button"
        disabled={!selectedRound}
        onClick={() => onStart(selectedGenre, selectedRound)}
      >
        월드컵 시작
      </button>
    </div>
  );
}
