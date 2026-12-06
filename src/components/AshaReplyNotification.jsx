import React from 'react';
import { useApp } from '../context/AppContext';
import { Bell, Volume2, X, CheckCircle2, ShieldAlert } from 'lucide-react';

export const AshaReplyNotification = () => {
  const {
    currentScreen,
    ashaVoiceNotes,
    remedyRequests,
    unreadMotherCount,
    motherNotificationDismissed,
    setMotherNotificationDismissed,
    markMotherRepliesRead,
    markMotherRemedyUpdatesRead,
    navigateTo,
    speakText,
    language
  } = useApp();

  // Only show on active mother screens (hide on splash, language, onboarding, login, and ASHA dashboard)
  if ([1, 2, 3, 4, 5, 18, 20].includes(currentScreen)) return null;
  if (unreadMotherCount === 0 || motherNotificationDismissed) return null;

  const latestRemedyUpdate = remedyRequests.find(r => r.unreadByMother && r.status === 'verified');
  const latestReplyNote = ashaVoiceNotes.find(n => n.unreadByMother && n.reply);

  if (!latestRemedyUpdate && !latestReplyNote) return null;

  const isEn = language === 'en';

  // Priority 1: Doctor & ASHA Remedy Verification Update Notification
  if (latestRemedyUpdate) {
    const isAllowed = latestRemedyUpdate.verdict === 'allowed';
    const handleOpenRemedyUpdate = () => {
      speakText(isEn ? latestRemedyUpdate.adviceEn : latestRemedyUpdate.adviceHi, { force: true });
      markMotherRemedyUpdatesRead();
      navigateTo(7);
    };

    return (
      <div
        role="alert"
        style={{
          position: 'absolute',
          top: '112px',
          left: '14px',
          right: '14px',
          zIndex: 130,
          background: isAllowed
            ? 'linear-gradient(135deg, #135E3A 0%, #159957 100%)'
            : 'linear-gradient(135deg, #8F1D24 0%, #DC2626 100%)',
          color: '#FFFFFF',
          borderRadius: '22px',
          padding: '14px 16px',
          boxShadow: '0 14px 32px rgba(19, 43, 66, 0.34)',
          border: '2px solid rgba(255, 255, 255, 0.22)',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          animation: 'fadeIn 0.25s ease-out'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.22)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              {isAllowed ? <CheckCircle2 size={22} color="#FFFFFF" /> : <ShieldAlert size={22} color="#FFFFFF" />}
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: '12px', fontWeight: 800, color: 'rgba(255,255,255,0.9)', textTransform: 'uppercase' }}>
                {isEn ? 'Doctor & ASHA Update' : 'डॉक्टर व आशा दीदी का अपडेट'}
              </div>
              <div style={{ fontSize: '15.5px', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.25 }}>
                {isAllowed
                  ? (isEn ? 'Remedy Allowed ✓' : 'नुस्खा सुरक्षित है ✓')
                  : (isEn ? 'Remedy Not Allowed ✕' : 'नुस्खा सुरक्षित नहीं है ✕')}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMotherNotificationDismissed(true)}
            style={{
              background: 'rgba(255, 255, 255, 0.18)',
              border: 'none',
              borderRadius: '50%',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              cursor: 'pointer',
              flexShrink: 0
            }}
            aria-label="Dismiss notification"
          >
            <X size={16} />
          </button>
        </div>

        <div
          style={{
            fontSize: '14.5px',
            color: '#FFFFFF',
            background: 'rgba(0, 0, 0, 0.16)',
            borderRadius: '14px',
            padding: '9px 12px',
            lineHeight: 1.35
          }}
        >
          <strong>"{isEn ? latestRemedyUpdate.queryEn : latestRemedyUpdate.queryHi}"</strong>
          <div style={{ marginTop: '4px', opacity: 0.95 }}>
            {isEn ? latestRemedyUpdate.adviceEn : latestRemedyUpdate.adviceHi}
          </div>
        </div>

        <button
          type="button"
          onClick={handleOpenRemedyUpdate}
          style={{
            width: '100%',
            minHeight: '44px',
            borderRadius: '16px',
            border: 'none',
            background: '#FFFFFF',
            color: 'var(--deep-navy)',
            fontSize: '15.5px',
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            cursor: 'pointer'
          }}
        >
          <Volume2 size={18} color={isAllowed ? 'var(--color-success)' : 'var(--color-error)'} />
          <span>{isEn ? 'View & Listen Update' : 'अपडेट देखें और सुनें'}</span>
        </button>
      </div>
    );
  }

  // Priority 2: ASHA Voice Note Reply Notification
  const handleOpenAndListen = () => {
    const reply = latestReplyNote.reply;
    if (reply.audioUrl) {
      try {
        const audio = new Audio(reply.audioUrl);
        audio.play().catch(() => {
          speakText(isEn ? reply.textEn : reply.textHi, { force: true });
        });
      } catch {
        speakText(isEn ? reply.textEn : reply.textHi, { force: true });
      }
    } else {
      speakText(isEn ? reply.textEn : reply.textHi, { force: true });
    }
    markMotherRepliesRead();
    navigateTo(16);
  };

  return (
    <div
      role="alert"
      style={{
        position: 'absolute',
        top: '112px',
        left: '14px',
        right: '14px',
        zIndex: 130,
        background: 'linear-gradient(135deg, #153A5E 0%, #2576C8 100%)',
        color: '#FFFFFF',
        borderRadius: '22px',
        padding: '14px 16px',
        boxShadow: '0 14px 32px rgba(19, 43, 66, 0.34)',
        border: '2px solid rgba(255, 255, 255, 0.18)',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        animation: 'fadeIn 0.25s ease-out'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              background: 'var(--color-success)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 4px 12px rgba(21, 153, 87, 0.45)'
            }}
          >
            <Bell size={20} color="#FFFFFF" />
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: '12.5px', fontWeight: 800, color: '#A7F3D0', textTransform: 'uppercase' }}>
              {isEn ? 'ASHA Didi Replied' : 'आशा दीदी का जवाब आया'}
            </div>
            <div style={{ fontSize: '15.5px', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.25 }}>
              {isEn ? 'Sunita Didi sent a voice reply' : 'सुनीता दीदी ने वॉइस जवाब भेजा है'}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMotherNotificationDismissed(true)}
          style={{
            background: 'rgba(255, 255, 255, 0.16)',
            border: 'none',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            cursor: 'pointer',
            flexShrink: 0
          }}
          aria-label="Dismiss notification"
        >
          <X size={16} />
        </button>
      </div>

      <div
        style={{
          fontSize: '14.5px',
          color: 'rgba(255, 255, 255, 0.92)',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '14px',
          padding: '9px 12px',
          lineHeight: 1.35
        }}
      >
        "{isEn ? latestReplyNote.reply.textEn : latestReplyNote.reply.textHi}"
      </div>

      <button
        type="button"
        onClick={handleOpenAndListen}
        style={{
          width: '100%',
          minHeight: '44px',
          borderRadius: '16px',
          border: 'none',
          background: '#FFFFFF',
          color: 'var(--deep-navy)',
          fontSize: '15.5px',
          fontWeight: 800,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          cursor: 'pointer'
        }}
      >
        <Volume2 size={18} color="var(--primary-blue)" />
        <span>{isEn ? 'Listen Reply Now' : 'अभी जवाब सुनें'}</span>
      </button>
    </div>
  );
};
