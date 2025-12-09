// src/hooks/useMovies.js
import { useEffect, useState } from "react";
import Papa from "papaparse";

export function useMovies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Papa.parse("/movie_worldcup_alltime_1024.csv", {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        // result.data: array of objects
        // 정리: poster_path 혹은 backdrop_path가 있는지 확인
        const cleaned = result.data
          .map((row) => {
            // 일부 필드는 공백 포함될 수 있어 trim 처리
            return {
              ...row,
              backdrop_path: row.backdrop_path ? row.backdrop_path.trim() : "",
              poster_path: row.poster_path ? row.poster_path.trim() : "",
              title: row.title
                ? row.title.trim()
                : row.original_title
                ? row.original_title.trim()
                : "제목 없음",
            };
          })
          // id가 없는 라인 제거
          .filter((r) => r.id && (r.backdrop_path || r.poster_path));
        setMovies(cleaned);
        setLoading(false);
      },
      error: (err) => {
        console.error("CSV parse error:", err);
        setLoading(false);
      },
    });
  }, []);

  return { movies, loading };
}
