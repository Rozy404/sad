// src/components/Home.jsx
import "../styles/home.css";

export default function Home({ onSelectRound }) {
  return (
    <div className="home-container">
      <h1>🎬 영화 월드컵</h1>
      <p>원하는 라운드를 선택하세요</p>

      <div className="round-buttons">
        {[16, 32, 64, 128].map((r) => (
          <button key={r} onClick={() => onSelectRound(r)}>
            {r}강 시작
          </button>
        ))}
      </div>
    </div>
  );
}
