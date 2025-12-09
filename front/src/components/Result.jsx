// src/components/Result.jsx
import "../styles/match.css";

function getImage(movie) {
  if (!movie) return "";
  const path =
    movie.backdrop_path && movie.backdrop_path !== "null"
      ? movie.backdrop_path
      : movie.poster_path;
  const cleaned = path?.startsWith("/") ? path : `/${path}`;
  return `https://image.tmdb.org/t/p/w500${cleaned}`;
}

export default function Result({ movie, onRestart }) {
  if (!movie)
    return (
      <div style={{ textAlign: "center", marginTop: 60 }}>결과가 없습니다.</div>
    );

  return (
    <div style={{ textAlign: "center", marginTop: 40 }}>
      <h1>🏆 우승: {movie.title}</h1>
      <img
        src={getImage(movie)}
        alt={movie.title}
        style={{ width: 600, maxWidth: "90%", borderRadius: 8 }}
      />
      <p style={{ maxWidth: 900, margin: "20px auto" }}>{movie.overview}</p>
      <button onClick={onRestart}>다시하기</button>
    </div>
  );
}
