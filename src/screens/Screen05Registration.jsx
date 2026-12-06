import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Baby,
  ShieldCheck,
  CheckCircle2,
  Volume2
} from 'lucide-react';

export const Screen05Registration = () => {
  const {
    careStage,
    setCareStage,
    setUserProfile,
    navigateTo,
    speakText,
    voiceCommandEnabled,
    showFeedback,
    language
  } = useApp();

  const isEn = language === 'en';
  const [selectedStage, setSelectedStage] = useState(careStage || 'pregnant');

  const stageOptions = [
    {
      id: 'pregnant',
      title: isEn ? 'I am Pregnant' : 'मैं गर्भवती हूँ',
      subtitle: isEn ? 'Monthly care & checkups' : 'हर महीने की देखभाल व जांच',
      image: '/assets/maternal_joy_hero.jpg',
      imgBg: '#FCF8F1',
      imgFit: 'cover',
      imgPos: 'center center',
      icon: Heart,
      accent: 'var(--warm-rose-dark)',
      accentBg: '#FFF3F7',
      borderColor: 'rgba(240, 98, 146, 0.45)',
      profileStage: isEn ? 'Week 12 (Trimester 1)' : '12वां सप्ताह (तिमाही 1)'
    },
    {
      id: 'delivered',
      title: isEn ? 'Recently Delivered' : 'हाल ही में प्रसव हुआ',
      subtitle: isEn ? '0–1 Year • Mother & newborn care' : '0–1 वर्ष • नई माँ और नवजात देखभाल',
      image: '/assets/mother_holding_newborn.jpg',
      imgBg: '#FFFFFF',
      imgFit: 'contain',
      imgPos: 'center bottom',
      icon: Baby,
      accent: 'var(--primary-blue)',
      accentBg: '#EFF7FF',
      borderColor: 'rgba(37, 118, 200, 0.35)',
      profileStage: isEn ? 'New Mother (0–1 Year Care)' : 'नई माँ (0–1 वर्ष देखभाल)'
    },
    {
      id: 'childcare',
      title: isEn ? 'Child-Care Support' : 'शिशु देखभाल सहायता',
      subtitle: isEn ? '1–6 Years • Vaccines, food & growth' : '1–6 वर्ष • टीके, आहार व विकास',
      image: '/assets/child_care_support.jpg',
      imgBg: '#F6E8D5',
      imgFit: 'cover',
      imgPos: '46% 32%',
      icon: ShieldCheck,
      accent: 'var(--color-success)',
      accentBg: '#E3FAEE',
      borderColor: 'rgba(21, 153, 87, 0.35)',
      profileStage: isEn ? 'Child Care (1–6 Years)' : 'शिशु देखभाल (1–6 वर्ष)'
    }
  ];

  const handleSelect = (option) => {
    setSelectedStage(option.id);
    if (voiceCommandEnabled) {
      speakText(option.title);
    }
  };

  const handleContinue = () => {
    const chosen = stageOptions.find(o => o.id === selectedStage) || stageOptions[0];
    setCareStage(chosen.id);
    setUserProfile(prev => ({
      ...prev,
      stage: chosen.profileStage
    }));
    showFeedback(
      isEn ? `Saved: ${chosen.title}` : `सहेजा गया: ${chosen.title}`
    );
    navigateTo(6);
  };

  return (
    <div
      className="screen-fade-in"
      style={{
        padding: '18px 20px 28px',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100%'
      }}
    >
      {/* Top Back Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
        <button
          type="button"
          onClick={() => navigateTo(20)}
          style={{
            background: 'var(--powder-blue)',
            border: 'none',
            borderRadius: '50%',
            width: '46px',
            height: '46px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--deep-navy)',
            cursor: 'pointer'
          }}
          aria-label={isEn ? 'Back' : 'पीछे'}
        >
          <ArrowLeft size={22} />
        </button>

        {voiceCommandEnabled && (
          <button
            type="button"
            onClick={() =>
              speakText(
                isEn
                  ? 'Tap one card: I am pregnant, recently delivered, or child-care support.'
                  : 'अपनी स्थिति चुनें: मैं गर्भवती हूँ, हाल ही में प्रसव हुआ, या शिशु देखभाल सहायता।'
              )
            }
            className="btn-listen"
            style={{ minHeight: '44px', padding: '8px 14px', fontSize: '15px' }}
          >
            <Volume2 size={18} />
            <span>{isEn ? 'Listen' : 'सुनें'}</span>
          </button>
        )}
      </div>

      {/* Clear Heading */}
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <h1 className="rural-heading" style={{ marginBottom: '6px' }}>
          {isEn ? 'Choose Your Stage' : 'अपनी स्थिति चुनें'}
        </h1>
        <p className="rural-body" style={{ fontSize: '17px' }}>
          {isEn ? 'Tap the picture that matches you' : 'जो आपके लिए सही हो, उस कार्ड पर टैप करें'}
        </p>
      </div>

      {/* 3 Large Selectable Illustrated Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px', flex: 1 }}>
        {stageOptions.map((option) => {
          const isSelected = selectedStage === option.id;
          const IconComponent = option.icon;

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => handleSelect(option)}
              style={{
                width: '100%',
                minHeight: '126px',
                borderRadius: '26px',
                padding: '16px 18px',
                background: isSelected ? option.accentBg : '#FFFFFF',
                border: isSelected ? `3px solid ${option.accent}` : '1.5px solid rgba(65, 111, 152, 0.16)',
                boxShadow: isSelected
                  ? '0 10px 26px rgba(19, 43, 66, 0.12)'
                  : '0 4px 16px rgba(19, 43, 66, 0.05)',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              {/* Soft Culturally Relevant Illustration (Full-Bleed Matched Frame, No Inner Box Seam or Cropping) */}
              <div
                style={{
                  width: '108px',
                  height: '98px',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  flexShrink: 0,
                  background: option.imgBg,
                  padding: 0,
                  border: `2px solid ${option.borderColor}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <img
                  src={option.image}
                  alt={option.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: option.imgFit,
                    objectPosition: option.imgPos,
                    display: 'block'
                  }}
                />
              </div>

              {/* Paired Icon + Large High-Contrast Label */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <IconComponent size={20} color={option.accent} style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: '20px', fontWeight: 800, color: 'var(--deep-navy)', lineHeight: 1.2 }}>
                    {option.title}
                  </span>
                </div>
                <div style={{ fontSize: '15.5px', color: 'var(--text-secondary)', fontWeight: 600, lineHeight: 1.3 }}>
                  {option.subtitle}
                </div>
              </div>

              {/* Large Clear Selection Indicator */}
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: isSelected ? option.accent : '#FFFFFF',
                  border: isSelected ? 'none' : '2px solid #A9BACB',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                {isSelected && <CheckCircle2 size={22} />}
              </div>
            </button>
          );
        })}
      </div>

      {/* Single Clear Primary Action */}
      <div style={{ marginTop: 'auto' }}>
        <button
          type="button"
          onClick={handleContinue}
          className="btn-primary"
          style={{
            minHeight: '58px',
            borderRadius: '22px',
            fontSize: '19px',
            fontWeight: 800
          }}
        >
          <span>{isEn ? 'Continue' : 'आगे बढ़ें'}</span>
          <ArrowRight size={22} />
        </button>
      </div>
    </div>
  );
};
