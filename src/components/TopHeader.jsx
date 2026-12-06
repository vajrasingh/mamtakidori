import React from 'react';
import { useApp } from '../context/AppContext';
import {
  ArrowLeft,
  PhoneCall,
  HeartHandshake,
  WifiOff,
  RefreshCw,
  CheckCircle2
} from 'lucide-react';

export const TopHeader = () => {
  const {
    currentScreen,
    goBack,
    navigateTo,
    role,
    language,
    isSpeaking,
    syncStatus,
    unreadAshaCount,
    unreadMotherCount,
    t
  } = useApp();

  const isEn = language === 'en';
  const isHome = currentScreen === 6;
  const isSupportActive = currentScreen === 16 || currentScreen === 18;
  const supportBadgeCount = role === 'asha' ? unreadAshaCount : unreadMotherCount;

  return (
    <header className="top-app-bar" style={{ padding: '10px 16px', gap: '8px' }}>
      {/* Left Side: Logo ONLY on Home; clean Back button on all other screens */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
        {isHome ? (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'default',
              userSelect: 'none',
              minWidth: 0
            }}
          >
            <div style={{ position: 'relative', flexShrink: 0 }}>
              <img
                src="/assets/mamta_ai_avatar.jpg"
                alt="Mamta Ki Dori"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  objectPosition: 'center 18%',
                  border: '2px solid var(--powder-blue)',
                  boxShadow: isSpeaking ? '0 0 12px var(--warm-rose)' : 'none',
                  transition: 'all 0.3s'
                }}
              />
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: '15.5px', fontWeight: 800, color: 'var(--deep-navy)', lineHeight: 1.15, whiteSpace: 'nowrap' }}>
                {t.app.name}
              </div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  color: syncStatus === 'offline' ? 'var(--color-warning)' : 'var(--color-success)',
                  marginTop: '1px',
                  whiteSpace: 'nowrap'
                }}
              >
                {syncStatus === 'offline' ? (
                  <>
                    <WifiOff size={12} />
                    <span>{isEn ? 'Offline • Saved' : 'ऑफ़लाइन • सुरक्षित'}</span>
                  </>
                ) : syncStatus === 'syncing' ? (
                  <>
                    <RefreshCw size={12} style={{ animation: 'spin-clockwise 1s linear infinite' }} />
                    <span>{isEn ? 'Syncing...' : 'सहेजा जा रहा...'}</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={12} />
                    <span>{isEn ? 'Saved on phone' : 'फ़ोन में सुरक्षित'}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={goBack}
            className="header-icon-btn"
            title={isEn ? 'Back' : 'पीछे जाएं'}
            aria-label={isEn ? 'Back' : 'पीछे जाएं'}
            style={{
              background: 'var(--powder-blue)',
              border: 'none',
              borderRadius: '22px',
              minHeight: '44px',
              padding: '0 16px 0 12px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              cursor: 'pointer',
              color: 'var(--deep-navy)',
              fontSize: '15px',
              fontWeight: 800,
              flexShrink: 0
            }}
          >
            <ArrowLeft size={20} />
            <span>{isEn ? 'Back' : 'पीछे'}</span>
          </button>
        )}
      </div>

      {/* Right Side: Support (moved from bottom nav) + 108 Emergency */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
        <button
          type="button"
          onClick={() => {
            if (role === 'asha') navigateTo(18);
            else navigateTo(16);
          }}
          style={{
            minHeight: '44px',
            padding: '8px 12px',
            borderRadius: '22px',
            border: isSupportActive ? '2px solid var(--primary-blue)' : '1.5px solid var(--powder-blue)',
            background: isSupportActive ? 'var(--primary-blue)' : 'var(--powder-blue-light)',
            color: isSupportActive ? '#FFFFFF' : 'var(--deep-navy)',
            fontSize: '13.5px',
            fontWeight: 800,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            cursor: 'pointer',
            position: 'relative'
          }}
          title={isEn ? 'Support' : 'सहायता'}
        >
          <HeartHandshake size={16} />
          <span>{isEn ? 'Support' : 'सहायता'}</span>
          {supportBadgeCount > 0 && (
            <span
              style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                minWidth: '20px',
                height: '20px',
                borderRadius: '50%',
                background: 'var(--color-error)',
                color: '#FFFFFF',
                fontSize: '11.5px',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid #FFFFFF'
              }}
            >
              {supportBadgeCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => navigateTo(16)}
          className="btn-sos"
          style={{
            minHeight: '44px',
            padding: '8px 12px',
            fontSize: '13.5px',
            borderRadius: '22px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px'
          }}
          title={t.app.urgentHelp}
        >
          <PhoneCall size={15} />
          <span>108</span>
        </button>
      </div>
    </header>
  );
};
