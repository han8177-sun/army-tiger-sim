import { useEffect, useState } from 'react';
import type { FC } from 'react';
import './ResultScreen.css';

interface ResultScreenProps {
  score: number;
  onRestart: () => void;
}

const ResultScreen: FC<ResultScreenProps> = ({ score, onRestart }) => {
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    // Animate score counting up
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;
    const increment = score / steps;
    
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= score) {
        current = score;
        clearInterval(timer);
      }
      setDisplayScore(Math.floor(current));
    }, stepTime);

    return () => clearInterval(timer);
  }, [score]);

  let grade = 'C';
  let message = '전술적 보완이 필요합니다.';
  if (score >= 90) {
    grade = 'S';
    message = '완벽한 유무인 복합전술! 완승입니다.';
  } else if (score >= 75) {
    grade = 'A';
    message = '훌륭한 전술 운용이었습니다.';
  } else if (score >= 60) {
    grade = 'B';
    message = '임무는 완수했으나 효율성이 떨어집니다.';
  }

  return (
    <div className="result-container">
      <div className="result-card">
        <h2 className="result-title">MISSION SUCCESS</h2>
        
        <div className="grade-badge" data-grade={grade}>
          {grade}
        </div>

        <div className="score-display">
          <span className="score-label">TACTICAL SCORE</span>
          <span className="score-value">{displayScore}</span>
          <span className="score-max">/ 100</span>
        </div>

        <p className="result-message">{message}</p>

        <div className="score-breakdown">
          <div className="breakdown-item">
            <span>지형 매칭 (최대 40)</span>
            <div className="bar-bg"><div className="bar-fill" style={{ width: `${Math.min(40, score * 0.4)}%` }}></div></div>
          </div>
          <div className="breakdown-item">
            <span>시너지 효과 (최대 40)</span>
            <div className="bar-bg"><div className="bar-fill" style={{ width: `${Math.min(40, score * 0.4)}%` }}></div></div>
          </div>
        </div>

        <button className="start-btn restart-btn" onClick={onRestart}>
          RETURN TO BASE
        </button>
      </div>
    </div>
  );
};

export default ResultScreen;
