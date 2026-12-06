import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, AlertTriangle, Info } from 'lucide-react';

export const FeedbackToast = () => {
  const { actionFeedback } = useApp();

  if (!actionFeedback) return null;

  const isWarning = actionFeedback.type === 'warning';
  const isInfo = actionFeedback.type === 'info';

  return (
    <div
      role="status"
      aria-live="polite"
      className="action-feedback-toast"
      style={{
        background: isWarning ? 'var(--color-error)' : isInfo ? 'var(--primary-blue)' : 'var(--deep-navy)'
      }}
    >
      {isWarning ? (
        <AlertTriangle size={22} color="#FFFFFF" style={{ flexShrink: 0 }} />
      ) : isInfo ? (
        <Info size={22} color="#FFFFFF" style={{ flexShrink: 0 }} />
      ) : (
        <CheckCircle2 size={22} color="#86EFAC" style={{ flexShrink: 0 }} />
      )}
      <span style={{ lineHeight: 1.3 }}>{actionFeedback.message}</span>
    </div>
  );
};
