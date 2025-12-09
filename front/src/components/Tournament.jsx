// src/components/Tournament.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import Loading from "./Loading";
import Match from "./Match";
import Result from "./Result"; // ✅ 우승 화면에 사용할 컴포넌트

const API_BASE_URL = "http://localhost:8080/api";

function TournamentPage({ genre = "ALL", round = 32, onFinish }) {
  const [movies, setMovies] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0); // 현재 쌍 시작 인덱스
  const [nextRound, setNextRound] = useState([]); // 각 라운드 승자 모음
  const [initialCount, setInitialCount] = useState(0); // 처음 영화 개수 (ex 16)
  const [matchCount, setMatchCount] = useState(0); // 총 진행 경기 수
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [winner, setWinner] = useState(null); // ✅ 최종 우승 영화

  // 후보 불러오기
  useEffect(() => {
    if (!round) return;
    setLoading(true);
    setErrorMsg("");
    setWinner(null);

    axios
      .get(`${API_BASE_URL}/game/candidates`, {
        params: {
          round,
          genre: genre === "ALL" ? undefined : genre,
        },
      })
      .then((res) => {
        const raw = res.data || [];

        // ✅ DB에서는 title인데, 컴포넌트에서는 name을 쓰고 있으니까 맞춰줌
        const list = raw.map((m) => ({
          ...m,
          name: m.name || m.title || m.original_title || "제목 없음",
        }));

        setMovies(list);
        setInitialCount(list.length); // ex) 16, 32
        setCurrentIndex(0);
        setNextRound([]);
        setMatchCount(0);
      })
      .catch((err) => {
        console.error(err);
        setErrorMsg("영화 후보를 불러오는 중 오류가 발생했습니다.");
      })
      .finally(() => setLoading(false));
  }, [genre, round]);

  // 영화 선택 (왼/오)
  const handleSelect = async (winnerMovie) => {
    const left = movies[currentIndex];
    const right = movies[currentIndex + 1];
    if (!left || !right) return;

    const winnerId = winnerMovie.id;
    const loserId = left.id === winnerId ? right.id : left.id;

    // 결과 저장 (에러 나도 게임은 계속 진행)
    try {
      await axios.post(`${API_BASE_URL}/game/result`, { winnerId, loserId });
    } catch (e) {
      console.error("결과 저장 실패:", e);
    }

    // 진행 경기 수 +1 (전체 기준)
    setMatchCount((prev) => prev + 1);

    // 다음 라운드 후보에 승자 추가
    const updatedNextRound = [...nextRound, winnerMovie];
    setNextRound(updatedNextRound);

    const nextIndex = currentIndex + 2;
    const isRoundFinished = nextIndex >= movies.length;

    if (isRoundFinished) {
      // 🔚 이번 라운드 끝

      if (updatedNextRound.length === 1) {
        // ✅ 최종 우승
        const final = updatedNextRound[0];
        setWinner(final);
        onFinish?.(final); // 필요하면 상위 컴포넌트에 알려줌
        return;
      }

      // 👉 다음 라운드 시작: 승자들만 모아서 새 라운드
      setMovies(updatedNextRound);
      setCurrentIndex(0);
      setNextRound([]);

      // 라운드가 바뀌면 "그 라운드 내에서의 진행도"를 다시 세고 싶으면 여기서 0으로 초기화
      // setMatchCount(0);  // ← 전체 진행도 대신 라운드별 진행도로 쓰고 싶으면 주석 해제
    } else {
      // 아직 이번 라운드 매치 남음
      setCurrentIndex(nextIndex);
    }
  };

  // ✅ 최종 우승 화면
  if (winner) {
    return (
      <Result
        movie={winner}
        onRestart={() => {
          // 페이지 새로고침해서 다시 시작하거나,
          // 상태만 초기화해서 다시 후보 불러오도록 만들어도 됨
          window.location.reload();
        }}
      />
    );
  }

  if (loading) return <Loading />;
  if (errorMsg) return <div style={{ textAlign: "center" }}>{errorMsg}</div>;
  if (movies.length === 0)
    return <div style={{ textAlign: "center" }}>진행할 영화가 없습니다.</div>;

  const left = movies[currentIndex];
  const right = movies[currentIndex + 1];
  if (!left || !right)
    return <div style={{ textAlign: "center" }}>쌍이 맞지 않습니다.</div>;

  // 🔢 현재 라운드 크기 (16 → 8 → 4 → 2)
  const currentRoundSize = movies.length;
  const currentRoundLabel =
    currentRoundSize >= 2 ? `${currentRoundSize}강` : "결승";

  // 🧮 진행도 (현재 매치 / 이번 라운드 총 매치)
  const totalMatchesThisRound = currentRoundSize / 2; // ex) 16강이면 8경기
  const currentMatchInRound = currentIndex / 2 + 1; // 0,2,4... → 1,2,3...
  const progressText = `${currentMatchInRound} / ${totalMatchesThisRound}`;

  return (
    <div className="tournament-container">
      <h1>{round}강</h1>
      <h2>{currentRoundLabel}</h2>
      <p>{progressText}</p> {/* 예: 1 / 8 이런 느낌 */}

      <Match left={left} right={right} onSelect={handleSelect} />
    </div>
  );
}

export default TournamentPage;
