import React from 'react';
import { useApp } from '../context/AppContext';
import { Home, User, Sparkles } from 'lucide-react';

export const BottomNav = () => {
  const { currentScreen, navigateTo, language, isSpeaking } = useApp();

  // Hide bottom nav on splash, language, onboarding, registration, and login OTP
  if ([1, 2, 3, 4, 5, 20].includes(currentScreen)) {
    return null;
  }

  const isHomeActive = currentScreen === 6;
  const isAiActive = [7, 10].includes(currentScreen);
  const isProfileActive = [21, 17, 11].includes(currentScreen);

  return (
    <nav className="bottom-nav-bar" aria-label="Main Navigation">
      {/* 1. Home */}
      <button
        className={`nav-tab-item ${isHomeActive ? 'is-active' : ''}`}
        onClick={() => navigateTo(6)}
      >
        <div className="nav-icon-container">
          <Home size={24} strokeWidth={isHomeActive ? 2.5 : 2} />
        </div>
        <span>{language === 'en' ? 'Home' : 'होम'}</span>
      </button>

      {/* 2. Center Prominent Glowing Agentic AI (Mamta Ki Dori) — always shown in both flows */}
      <button
        className={`nav-tab-item ai-center-tab ${isAiActive ? 'is-active' : ''} ${isSpeaking ? 'is-speaking' : ''}`}
        onClick={() => navigateTo(7)}
        aria-label="Mamta AI Agentic Assistant"
        title={language === 'en' ? 'Mamta AI' : 'ममता AI'}
      >
        <div className="ai-center-outer-ring">
          <div className="ai-center-middle-ring">
            <div className="ai-center-inner-circle">
              <img
                src="/assets/mamta_ai_avatar.jpg"
                alt="Mamta AI"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center 18%',
                  display: 'block'
                }}
              />
            </div>
          </div>

          <div className="ai-center-sparkle-badge">
            <Sparkles size={11} color="white" strokeWidth={2.5} />
          </div>
        </div>

        <span style={{ fontWeight: 800, marginTop: '4px', color: 'var(--deep-navy)', fontSize: '12px' }}>
          {language === 'en' ? 'Mamta AI' : 'ममता AI'}
        </span>
      </button>

      {/* 3. Profile (includes Health Records) */}
      <button
        className={`nav-tab-item ${isProfileActive ? 'is-active' : ''}`}
        onClick={() => navigateTo(21)}
      >
        <div className="nav-icon-container">
          <User size={24} strokeWidth={isProfileActive ? 2.5 : 2} />
        </div>
        <span>{language === 'en' ? 'Profile' : 'प्रोफ़ाइल'}</span>
      </button>
    </nav>
  );
};
