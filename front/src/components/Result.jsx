// src/components/Result.jsx
import "../styles/match.css";

export default function Result({ movie, onRestart }) {
  if (!movie) {
    return (
      <div style={{ textAlign: "center", marginTop: 60 }}>
        결과가 없습니다.
      </div>
    );
  }

  return (
    <div style={{ textAlign: "center", marginTop: 40 }}>
      <h1>🏆 우승: {movie.name}</h1>

      <img
        src={movie.img}
        alt={movie.name}
        style={{ width: 600, maxWidth: "90%", borderRadius: 8 }}
      />

      {movie.overview && (
        <p style={{ maxWidth: 900, margin: "20px auto" }}>{movie.overview}</p>
      )}

      <button onClick={onRestart}>다시하기</button>
    </div>
  );
}
