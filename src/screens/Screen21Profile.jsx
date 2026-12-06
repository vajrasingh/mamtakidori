import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  PhoneCall,
  Volume2,
  VolumeX,
  Mic,
  Globe,
  FileText,
  Heart,
  ChevronRight,
  UserCheck,
  Users
} from 'lucide-react';

export const Screen21Profile = () => {
  const {
    userProfile,
    careStage,
    navigateTo,
    speakText,
    stopAudio,
    isSpeaking,
    voiceCommandEnabled,
    toggleVoiceCommand,
    toggleLanguage,
    showFeedback,
    language
  } = useApp();

  const isEn = language === 'en';
  const [isPlayingBio, setIsPlayingBio] = useState(false);

  const stageLabel = {
    pregnant: isEn ? 'Pregnant • Week 12' : 'गर्भवती • 12वां सप्ताह',
    delivered: isEn ? 'Recently Delivered (0–1 Yr)' : 'हाल ही में प्रसव (0–1 वर्ष)',
    childcare: isEn ? 'Child-Care (1–6 Years)' : 'शिशु देखभाल (1–6 वर्ष)'
  }[careStage] || (isEn ? 'Pregnant • Week 12' : 'गर्भवती • 12वां सप्ताह');

  const handleListenBio = () => {
    if (isPlayingBio || isSpeaking) {
      stopAudio();
      setIsPlayingBio(false);
      return;
    }
    setIsPlayingBio(true);
    speakText(
      isEn
        ? `Hello Rani Devi. Current stage: ${stageLabel}. Your ASHA worker is Sunita Devi. Your next checkup is on 5 November.`
        : `नमस्ते रानी जी। आपकी वर्तमान स्थिति है ${stageLabel}। आपकी आशा दीदी सुनीता देवी हैं और अगला चेकअप 5 नवंबर को है।`
    );
  };

  const handleToggleVoice = () => {
    const nextState = !voiceCommandEnabled;
    toggleVoiceCommand();
    showFeedback(
      isEn
        ? (nextState ? 'Voice Command enabled' : 'Voice Command turned off')
        : (nextState ? 'वॉइस कमांड चालू किया गया' : 'वॉइस कमांड बंद किया गया')
    );
  };

  return (
    <div
      className="screen-fade-in"
      style={{
        padding: '18px 18px 28px',
        display: 'flex',
        flexDirection: 'column',
        gap: '18px'
      }}
    >
      {/* 1. Simple, Friendly Mother Profile Card */}
      <div className="rural-card" style={{ margin: 0, padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '82px',
                height: '82px',
                borderRadius: '22px',
                overflow: 'hidden',
                flexShrink: 0,
                border: '2px solid var(--powder-blue)',
                background: '#FCF8F1',
                padding: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <img
                src="/assets/maternal_joy_hero.jpg"
                alt="Rani Devi"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center', display: 'block' }}
              />
            </div>

            <div>
              <h1 className="rural-heading" style={{ fontSize: '23px', marginBottom: '4px' }}>
                {isEn ? 'Rani Devi' : (userProfile.name || 'रानी देवी')}
              </h1>
              <div style={{ fontSize: '15.5px', color: 'var(--text-secondary)', fontWeight: 600 }}>
                {isEn ? 'Rampur Village' : 'ग्राम रामपुर'} • B+
              </div>
              <span
                style={{
                  display: 'inline-block',
                  marginTop: '6px',
                  background: 'var(--soft-blush)',
                  color: 'var(--deep-navy)',
                  padding: '4px 12px',
                  borderRadius: '12px',
                  fontSize: '14px',
                  fontWeight: 800
                }}
              >
                {stageLabel}
              </span>
            </div>
          </div>

          {voiceCommandEnabled && (
            <button
              type="button"
              onClick={handleListenBio}
              style={{
                background: isPlayingBio ? 'var(--warm-rose)' : 'var(--powder-blue)',
                border: 'none',
                borderRadius: '50%',
                width: '48px',
                height: '48px',
                color: isPlayingBio ? '#FFFFFF' : 'var(--primary-blue)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0
              }}
              aria-label="Listen Profile"
            >
              {isPlayingBio ? <VolumeX size={22} /> : <Volume2 size={22} />}
            </button>
          )}
        </div>
      </div>

      {/* 2. Health Records Card (Shifted here from Navbar — prominent & easy to access) */}
      <button
        type="button"
        onClick={() => navigateTo(17)}
        className="rural-card m-card-blue"
        style={{
          margin: 0,
          padding: '20px',
          border: '2px solid rgba(65, 111, 152, 0.28)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '14px',
          cursor: 'pointer',
          textAlign: 'left'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', minWidth: 0 }}>
          <div
            style={{
              width: '54px',
              height: '54px',
              borderRadius: '18px',
              background: '#FFFFFF',
              color: 'var(--primary-blue)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 4px 12px rgba(65, 111, 152, 0.12)'
            }}
          >
            <FileText size={26} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: '19.5px', fontWeight: 800, color: 'var(--deep-navy)', lineHeight: 1.2 }}>
              {isEn ? 'Health Records' : 'स्वास्थ्य रिकॉर्ड्स'}
            </div>
            <div style={{ fontSize: '15px', color: 'var(--text-secondary)', fontWeight: 600, marginTop: '3px' }}>
              {isEn ? 'Blood test, BP, weight, reports & privacy' : 'खून, बीपी, वजन, पर्चियां व गोपनीयता'}
            </div>
          </div>
        </div>
        <ChevronRight size={24} color="var(--primary-blue)" style={{ flexShrink: 0 }} />
      </button>

      {/* 3. Care Support Circle (ASHA Didi & Mother-in-law) */}
      <div className="rural-card" style={{ margin: 0, padding: '20px' }}>
        <h2 className="rural-subheading" style={{ marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Users size={22} color="var(--primary-blue)" />
          <span>{isEn ? 'Your Care Circle' : 'आपके देखभाल साथी'}</span>
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* ASHA Didi Card */}
          <div
            style={{
              padding: '14px 16px',
              borderRadius: '20px',
              background: '#EEF8F2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  width: '58px',
                  height: '58px',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  flexShrink: 0,
                  background: '#FFFFFF',
                  padding: '5px 3px 0',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'center'
                }}
              >
                <img src="/assets/asha_didi_vector.jpg" alt="ASHA Didi" style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center bottom' }} />
              </div>
              <div>
                <div style={{ fontSize: '17.5px', fontWeight: 800, color: 'var(--deep-navy)' }}>
                  {isEn ? 'Sunita Didi' : 'सुनीता दीदी'}
                </div>
                <div style={{ fontSize: '14.5px', color: 'var(--color-success)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <UserCheck size={15} />
                  <span>{isEn ? 'ASHA Worker' : 'आशा कार्यकर्ता'}</span>
                </div>
              </div>
            </div>

            <a
              href="tel:+919876543210"
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: 'var(--color-success)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
                flexShrink: 0
              }}
              aria-label="Call ASHA Didi"
            >
              <PhoneCall size={20} />
            </a>
          </div>

          {/* Family / Mother-in-law Support */}
          <div
            style={{
              padding: '14px 16px',
              borderRadius: '20px',
              background: '#FFF7F9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  width: '58px',
                  height: '58px',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  flexShrink: 0,
                  background: '#FFFFFF',
                  padding: '5px 3px 0',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'center'
                }}
              >
                <img src="/assets/family_support_mil.jpg" alt="Family Support" style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center bottom' }} />
              </div>
              <div>
                <div style={{ fontSize: '17.5px', fontWeight: 800, color: 'var(--deep-navy)' }}>
                  {isEn ? 'Kanti Devi & Ramesh' : 'कांति देवी व रमेश'}
                </div>
                <div style={{ fontSize: '14.5px', color: 'var(--warm-rose-dark)', fontWeight: 700 }}>
                  {isEn ? 'Family Support' : 'परिवार सहयोग'}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigateTo(14)}
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: '#FFFFFF',
                border: '1.5px solid var(--warm-rose)',
                color: 'var(--warm-rose-dark)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0
              }}
              aria-label="Open Family Support"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      </div>

      {/* 3. Voice Command Assistance Toggle (On-Demand) */}
      <div
        className="rural-card"
        style={{
          margin: 0,
          padding: '18px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '16px',
              background: voiceCommandEnabled ? 'var(--powder-blue)' : '#EEF2F6',
              color: voiceCommandEnabled ? 'var(--primary-blue)' : 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            {voiceCommandEnabled ? <Mic size={24} /> : <VolumeX size={24} />}
          </div>
          <div>
            <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--deep-navy)' }}>
              {isEn ? 'Voice Command' : 'वॉइस कमांड सहायता'}
            </div>
            <div style={{ fontSize: '14.5px', color: 'var(--text-secondary)', fontWeight: 600 }}>
              {voiceCommandEnabled
                ? (isEn ? 'Active across screens' : 'सभी स्क्रीन पर चालू है')
                : (isEn ? 'Off — turn on when needed' : 'बंद है — ज़रूरत पड़ने पर चालू करें')}
            </div>
          </div>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={voiceCommandEnabled}
          onClick={handleToggleVoice}
          style={{
            width: '56px',
            height: '32px',
            borderRadius: '999px',
            border: 'none',
            background: voiceCommandEnabled ? 'var(--primary-blue)' : '#CBD5E1',
            position: 'relative',
            cursor: 'pointer',
            transition: 'background 0.2s ease',
            flexShrink: 0
          }}
          aria-label={isEn ? 'Toggle Voice Command' : 'वॉइस कमांड बदलें'}
        >
          <span
            style={{
              position: 'absolute',
              top: '4px',
              left: voiceCommandEnabled ? '28px' : '4px',
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              background: '#FFFFFF',
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
              transition: 'left 0.2s ease'
            }}
          />
        </button>
      </div>

      {/* 4. Simple Settings & Shortcuts (Large Touch Targets) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <button
          type="button"
          onClick={() => navigateTo(5)}
          className="rural-card"
          style={{
            margin: 0,
            padding: '16px 20px',
            minHeight: '60px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Heart size={22} color="var(--warm-rose-dark)" />
            <span style={{ fontSize: '18px', fontWeight: 800, color: 'var(--deep-navy)' }}>
              {isEn ? 'Change Care Stage' : 'अपनी स्थिति बदलें'}
            </span>
          </div>
          <ChevronRight size={22} color="var(--text-secondary)" />
        </button>

        <button
          type="button"
          onClick={toggleLanguage}
          className="rural-card"
          style={{
            margin: 0,
            padding: '16px 20px',
            minHeight: '60px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Globe size={22} color="var(--primary-blue)" />
            <span style={{ fontSize: '18px', fontWeight: 800, color: 'var(--deep-navy)' }}>
              {isEn ? 'Change Language' : 'भाषा बदलें'}
            </span>
          </div>
          <ChevronRight size={22} color="var(--text-secondary)" />
        </button>
      </div>
    </div>
  );
};
