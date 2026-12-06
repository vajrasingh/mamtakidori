import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Share2, X } from 'lucide-react';

export const ShareConsentModal = () => {
  const { shareConsentRequest, closeShareConsent, showFeedback, language } = useApp();

  if (!shareConsentRequest) return null;

  const isEn = language === 'en';

  const handleConfirm = () => {
    if (typeof shareConsentRequest.onConfirm === 'function') {
      shareConsentRequest.onConfirm();
    }
    showFeedback(
      isEn
        ? `Shared safely with ${shareConsentRequest.recipientEn}`
        : `${shareConsentRequest.recipientHi} के साथ सुरक्षित रूप से साझा किया गया`
    );
    closeShareConsent();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(19, 43, 66, 0.72)',
        backdropFilter: 'blur(6px)',
        zIndex: 220,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}
      onClick={closeShareConsent}
    >
      <div
        className="screen-fade-in"
        style={{
          background: '#FFFFFF',
          borderRadius: '28px',
          padding: '26px 22px 22px',
          width: '100%',
          maxWidth: '370px',
          boxShadow: '0 20px 44px rgba(19, 43, 66, 0.28)',
          textAlign: 'center'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            width: '68px',
            height: '68px',
            borderRadius: '50%',
            background: 'var(--powder-blue)',
            color: 'var(--primary-blue)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 14px'
          }}
        >
          <ShieldCheck size={34} />
        </div>

        <h3 style={{ fontSize: '21px', fontWeight: 800, color: 'var(--deep-navy)', margin: '0 0 10px' }}>
          {isEn ? 'Permission to Share?' : 'जानकारी साझा करने की अनुमति?'}
        </h3>

        <p style={{ fontSize: '17px', color: 'var(--text-secondary)', lineHeight: 1.45, margin: '0 0 22px' }}>
          {isEn
            ? `Share "${shareConsentRequest.itemLabelEn}" with ${shareConsentRequest.recipientEn}?`
            : `क्या आप "${shareConsentRequest.itemLabelHi}" को ${shareConsentRequest.recipientHi} के साथ साझा करना चाहती हैं?`}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <button
            type="button"
            onClick={handleConfirm}
            className="btn-primary"
            style={{ minHeight: '54px', fontSize: '18px', borderRadius: '20px' }}
          >
            <Share2 size={20} />
            <span>{isEn ? 'Yes, Share Safely' : 'हाँ, सुरक्षित साझा करें'}</span>
          </button>

          <button
            type="button"
            onClick={closeShareConsent}
            className="btn-secondary"
            style={{ minHeight: '52px', fontSize: '17px', borderRadius: '20px' }}
          >
            <X size={20} />
            <span>{isEn ? 'Cancel' : 'नहीं, रद्द करें'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
