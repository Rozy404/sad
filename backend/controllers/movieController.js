// backend/controllers/movieController.js

const { Sequelize } = require("sequelize");
const Movie = require("../models/Movie");

// 허용 라운드
const allowedRounds = [4, 8, 16, 32, 64, 128, 256, 512, 1024];

// ------------------------------
// 1. 게임 후보 뽑기
// ------------------------------
exports.getCandidates = async (req, res) => {
  console.log("--------------------------------");
  console.log("🔍 요청 들어옴:", req.query);

  const genre = req.query.genre;         // ex) "28" or "ALL"
  const round = parseInt(req.query.round);

  const limitCount = allowedRounds.includes(round) ? round : 32;

  let whereCondition = {};

  // genre가 있고, "ALL"이 아닐 때만 장르 필터 적용
  if (genre && genre !== "ALL") {
    whereCondition = Sequelize.literal(
      `JSON_CONTAINS(genreIds, '[${genre}]')`
    );
  }

  try {
    const candidates = await Movie.findAll({
      where: whereCondition,
      order: Sequelize.literal("RAND()"),
      limit: limitCount,
    });

    if (candidates.length < limitCount) {
      console.log(
        `⚠️ 영화가 부족합니다. (요청: ${limitCount}, 실제: ${candidates.length})`
      );
    }

    res.json(candidates);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "후보 추천 실패" });
  }
};

// ------------------------------
// 2. 게임 결과 저장
// ------------------------------
exports.saveResult = async (req, res) => {
  const { winnerId, loserId } = req.body;

  try {
    // 승자: winCount +1, matchCount +1
    await Movie.increment(
      { winCount: 1, matchCount: 1 },
      { where: { id: winnerId } }
    );

    // 패자: matchCount +1
    await Movie.increment(
      { matchCount: 1 },
      { where: { id: loserId } }
    );

    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "결과 저장 실패" });
  }
};

// ------------------------------
// 3. 랭킹 조회
// ------------------------------
exports.getRanks = async (req, res) => {
  try {
    const movies = await Movie.findAll();

    const rankedMovies = movies
      .map((m) => {
        const data = m.toJSON();
        const winRate =
          data.matchCount === 0 ? 0 : (data.winCount / data.matchCount) * 100;

        return { ...data, winRate };
      })
      .sort((a, b) => b.winRate - a.winRate);

    res.json(rankedMovies.slice(0, 30)); // 상위 30개
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "랭킹 조회 실패" });
  }
};

// ------------------------------
// 4. 전체 영화 조회 (이미지 포함)
// ------------------------------
exports.getAllMovies = async (req, res) => {
  try {
    const movies = await Movie.findAll(); // img에 풀 URL 들어있음
    res.json(movies);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "서버 오류" });
  }
};
