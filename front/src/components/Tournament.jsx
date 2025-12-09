// src/components/Tournament.jsx
import { useState } from "react";
import Match from "./Match";
import "../styles/tournament.css";

export default function Tournament({ movies = [], onFinish, onBack }) {
  const [currentRound, setCurrentRound] = useState(movies);
  const [winners, setWinners] = useState([]);
  const [matchIndex, setMatchIndex] = useState(0);

  // 만약 movies prop이 바뀌면 reset 필요 (App에서 라운드 선택 시)
  // 부모에서 새로운 movies를 넘겨줄 때 간단한 리셋을 원하면 아래 주석 해제
  // useEffect(() => {
  //   setCurrentRound(movies);
  //   setWinners([]);
  //   setMatchIndex(0);
  // }, [movies]);

  if (!currentRound || currentRound.length === 0) {
    return (
      <div style={{ textAlign: "center", marginTop: 60 }}>
        <p>선택된 영화가 없습니다.</p>
        <button onClick={onBack}>돌아가기</button>
      </div>
    );
  }

  const left = currentRound[matchIndex];
  const right = currentRound[matchIndex + 1];

  const totalMatches = currentRound.length / 2;
  const currentMatchNumber = Math.floor(matchIndex / 2) + 1;

  function handleSelect(movie) {
    const nextWinners = [...winners, movie];
    setWinners(nextWinners);

    // 다음 매치 존재하면 인덱스 증가
    if (matchIndex + 2 < currentRound.length) {
      setMatchIndex(matchIndex + 2);
      return;
    }

    // 라운드 끝
    if (nextWinners.length === 1) {
      // 최종 우승
      onFinish(nextWinners[0]);
      return;
    }

    // 다음 라운드로 승자들 대체
    setCurrentRound(nextWinners);
    setWinners([]);
    setMatchIndex(0);
  }

  return (
    <div>
      <div className="tournament-header">
        <button onClick={onBack} style={{ marginRight: 12 }}>
          ◀ 뒤로
        </button>
        <span>
          {currentRound.length}강 — 매치 {currentMatchNumber} / {totalMatches}
        </span>
      </div>

      {left && right ? (
        <Match left={left} right={right} onSelect={handleSelect} />
      ) : (
        <p>대결 준비 중...</p>
      )}
    </div>
  );
}
