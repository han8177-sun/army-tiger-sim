import type { FC } from 'react';
import './IntroScreen.css';

interface IntroScreenProps {
  onStart: () => void;
}

const IntroScreen: FC<IntroScreenProps> = ({ onStart }) => {
  return (
    <div className="intro-container">
      <div className="glitch-wrapper">
        <h1 className="glitch" data-text="Army TIGER" translate="no">Army TIGER</h1>
      </div>
      <h2 className="subtitle" translate="no">유무인 복합전술 시뮬레이션</h2>
      
      <div className="message-box">
        <p className="typing-text">"위험한 임무는 무인 전력이 먼저,</p>
        <p className="typing-text delay">유인 전력은 안전하게!"</p>
      </div>

      <button className="start-btn" onClick={onStart}>
        <span className="btn-text">SYSTEM INITIATE</span>
        <span className="btn-glitch"></span>
      </button>
    </div>
  );
};

export default IntroScreen;
