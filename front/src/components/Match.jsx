// src/components/Match.jsx
import "../styles/match.css";

function getImagePath(movie) {
  if (!movie) return "";
  // backdrop 우선, 없다면 poster 사용
  const path =
    movie.backdrop_path && movie.backdrop_path !== "null"
      ? movie.backdrop_path
      : movie.poster_path;
  if (!path) return "";
  // path가 '/xxx.jpg' 형태인지 확인하고, 또는 'xxx.jpg' 처리
  const cleaned = path.startsWith("/") ? path : `/${path}`;
  return `https://image.tmdb.org/t/p/w300${cleaned}`;
}

export default function Match({ left, right, onSelect }) {
  const leftImg = getImagePath(left);
  const rightImg = getImagePath(right);

  return (
    <div className="match-container">
      <div className="movie" onClick={() => onSelect(left)}>
        {leftImg ? (
          <img src={leftImg} alt={left?.title} />
        ) : (
          <div className="no-image">이미지 없음</div>
        )}
        <p>{left?.title}</p>
      </div>

      <h2 className="vs-label">VS</h2>

      <div className="movie" onClick={() => onSelect(right)}>
        {rightImg ? (
          <img src={rightImg} alt={right?.title} />
        ) : (
          <div className="no-image">이미지 없음</div>
        )}
        <p>{right?.title}</p>
      </div>
    </div>
  );
}
