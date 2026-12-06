import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { speechService } from '../services/speechService';
import {
  UserCheck,
  CheckCircle2,
  Volume2,
  PhoneCall,
  ShieldAlert,
  FileCheck,
  Mic,
  Square,
  Send,
  Play,
  Bell,
  ArrowRight,
  Stethoscope,
  XCircle
} from 'lucide-react';

export const Screen18AshaMode = () => {
  const {
    speakText,
    stopAudio,
    voiceCommandEnabled,
    ashaVoiceNotes,
    replyToVoiceNote,
    remedyRequests,
    resolveRemedyVerification,
    unreadAshaCount,
    showFeedback,
    t,
    language,
    navigateTo
  } = useApp();

  const isEn = language === 'en';
  const [activeWoman, setActiveWoman] = useState(1);
  const [selectedBarrier, setSelectedBarrier] = useState(null);
  const [visitRecorded, setVisitRecorded] = useState(false);

  // ASHA Reply Recorder States
  const [replyingNoteId, setReplyingNoteId] = useState(null);
  const [isRecordingReply, setIsRecordingReply] = useState(false);
  const [replySeconds, setReplySeconds] = useState(0);
  const [replyAudioUrl, setReplyAudioUrl] = useState(null);
  const [replyDraft, setReplyDraft] = useState(null);
  const [lastRepliedNoteId, setLastRepliedNoteId] = useState(null);
  const [lastVerifiedRemedyId, setLastVerifiedRemedyId] = useState(null);

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
        try {
          mediaRecorderRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const quickAshaReplies = [
    {
      id: 'home-visit',
      labelHi: 'आज 2 बजे घर आऊंगी',
      labelEn: 'Visiting Home Today 2 PM',
      hi: 'रानी जी, घबराएं नहीं। मैं आज दोपहर 2 बजे आपके घर जांच करने आ रही हूँ। तब तक आराम करें और पानी पिएं।',
      en: 'Rani ji, do not worry. I am coming to visit your home today at 2 PM. Rest well and drink water until then.'
    },
    {
      id: 'phc-visit',
      labelHi: 'कल सुबह 10 बजे PHC आएं',
      labelEn: 'Meet at PHC Tomorrow 10 AM',
      hi: 'रानी जी, कल सुबह 10 बजे रामपुर स्वास्थ्य केंद्र आ जाएं। मैं वहीं मिलूंगी और आपका बीपी व खून चेक कराऊंगी।',
      en: 'Rani ji, please come to Rampur Health Centre tomorrow at 10 AM. I will meet you there for your BP and blood check.'
    },
    {
      id: 'iron-advice',
      labelHi: 'लाल आयरन गोली व आहार',
      labelEn: 'Iron Pill & Diet Tip',
      hi: 'दोपहर खाने के बाद 1 लाल आयरन गोली पानी से लें और हरी सब्ज़ी व गुड़-चना खाएं। शाम को फिर बताएं।',
      en: 'Take 1 red iron tablet after lunch with water and eat greens with jaggery. Let me know how you feel by evening.'
    }
  ];

  const womenList = [
    {
      id: 1,
      name: t.screen18.woman1Name,
      task: t.screen18.woman1Task,
      status: t.screen18.woman1Status,
      statusType: 'warning',
      phone: '+91 98765 43210'
    },
    {
      id: 2,
      name: t.screen18.woman2Name,
      task: t.screen18.woman2Task,
      status: t.screen18.woman2Status,
      statusType: 'error',
      phone: '+91 91234 56789'
    }
  ];

  const barriers = [
    { id: 1, label: t.screen18.barrier1, icon: '🛺' },
    { id: 2, label: t.screen18.barrier2, icon: '👨‍👩‍👦' },
    { id: 3, label: t.screen18.barrier3, icon: '🏥' }
  ];

  const playVoiceItem = (audioUrl, textHi, textEn) => {
    stopAudio();
    if (audioUrl) {
      try {
        const audio = new Audio(audioUrl);
        audio.play().catch(() => speakText(isEn ? textEn : textHi, { force: true }));
        return;
      } catch {
        // fallback to TTS
      }
    }
    speakText(isEn ? textEn : textHi, { force: true });
  };

  const startReplyRecording = async () => {
    stopAudio();
    setReplyAudioUrl(null);
    setReplyDraft(null);
    setReplySeconds(0);
    setIsRecordingReply(true);

    timerRef.current = setInterval(() => {
      setReplySeconds(prev => prev + 1);
    }, 1000);

    if (typeof navigator !== 'undefined' && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const recorder = new MediaRecorder(stream);
        audioChunksRef.current = [];
        recorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) audioChunksRef.current.push(e.data);
        };
        recorder.onstop = () => {
          stream.getTracks().forEach(track => track.stop());
          if (audioChunksRef.current.length > 0) {
            const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
            setReplyAudioUrl(URL.createObjectURL(blob));
          }
        };
        mediaRecorderRef.current = recorder;
        recorder.start();
      } catch {
        // Smooth fallback without microphone permission
      }
    }

    speechService.startListening({
      lang: language,
      onResult: (text) => {
        if (text) {
          setReplyDraft({ hi: text, en: text });
        }
      },
      onError: () => { },
      onEnd: () => { }
    });
  };

  const stopReplyRecording = () => {
    setIsRecordingReply(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    speechService.stopListening();
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // ignore
      }
    }
    if (!replyDraft) {
      setReplyDraft({
        hi: quickAshaReplies[0].hi,
        en: quickAshaReplies[0].en
      });
    }
  };

  const handleSendReply = (noteId) => {
    const content = replyDraft || quickAshaReplies[0];
    replyToVoiceNote(noteId, {
      textHi: content.hi,
      textEn: content.en,
      durationSec: Math.max(replySeconds, 5),
      audioUrl: replyAudioUrl
    });
    setReplyingNoteId(null);
    setReplyDraft(null);
    setReplyAudioUrl(null);
    setReplySeconds(0);
    setLastRepliedNoteId(noteId);
    showFeedback(
      isEn ? 'Reply sent! Mother has been notified.' : 'जवाब भेज दिया गया! माँ को सूचना भेज दी गई है।'
    );
  };

  const handleRecordVisit = () => {
    setVisitRecorded(true);
    showFeedback(isEn ? 'Home visit recorded safely' : 'गृह भ्रमण सुरक्षित दर्ज हो गया');
    speakText(
      isEn
        ? 'Home visit outcome recorded successfully.'
        : 'गृह भ्रमण का परिणाम सफलतापूर्वक दर्ज कर लिया गया है।'
    );
    setTimeout(() => setVisitRecorded(false), 3000);
  };

  const handleEscalateDoctor = () => {
    showFeedback(
      isEn ? 'Alert sent to Dr. Priya Singh (PHC)' : 'डॉ. प्रिया सिंह (PHC) को अलर्ट भेज दिया गया',
      'warning'
    );
    speakText(
      isEn
        ? 'Escalation notification dispatched to Medical Officer Dr. Priya Singh.'
        : 'प्राथमिक स्वास्थ्य केंद्र के चिकित्सा अधिकारी डॉ. प्रिया सिंह को अलर्ट भेज दिया गया है।'
    );
  };

  const formatDuration = (secs) => `0:${String(secs).padStart(2, '0')}`;

  return (
    <div
      className="screen-fade-in"
      style={{
        padding: '18px 18px 34px',
        display: 'flex',
        flexDirection: 'column',
        gap: '18px'
      }}
    >
      {/* Title */}
      <div>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            background: 'var(--color-success-bg)',
            color: 'var(--color-success)',
            padding: '5px 14px',
            borderRadius: 'var(--radius-full)',
            fontSize: '14px',
            fontWeight: 800,
            marginBottom: '8px'
          }}
        >
          <UserCheck size={16} />
          <span>{isEn ? 'ASHA Worker Dashboard' : 'आशा कार्यकर्ता डैशबोर्ड'}</span>
        </div>

        <h1 className="rural-heading">{isEn ? 'Sunita Didi Portal' : 'सुनीता दीदी पोर्टल'}</h1>
        <p className="rural-body" style={{ fontSize: '16.5px', marginTop: '2px' }}>
          {isEn ? 'Voice notes, remedy reviews & home visits' : 'वॉइस नोट, नुस्खा सत्यापन और गृह भ्रमण'}
        </p>
      </div>

      {/* ================= 1A. DOCTOR & ASHA REMEDY VERIFICATION REQUESTS ================= */}
      {remedyRequests.length > 0 && (
        <div
          className="rural-card m-card-blush"
          style={{
            margin: 0,
            padding: '18px',
            border: '2.5px solid var(--warm-rose)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Stethoscope size={22} color="var(--warm-rose-dark)" />
              <h2 className="rural-subheading" style={{ fontSize: '19px' }}>
                {isEn ? 'Remedy Verification' : 'नुस्खा सत्यापन अनुरोध'}
              </h2>
            </div>
            <span
              style={{
                background: 'var(--warm-rose-dark)',
                color: '#FFFFFF',
                padding: '4px 10px',
                borderRadius: '12px',
                fontSize: '12.5px',
                fontWeight: 800
              }}
            >
              {isEn ? 'Doctor + ASHA' : 'डॉक्टर + आशा'}
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {remedyRequests.map((req) => {
              const isVerified = req.status === 'verified';
              const isAllowed = req.verdict === 'allowed';
              return (
                <div
                  key={req.id}
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '18px',
                    padding: '16px',
                    border: '1.5px solid rgba(240, 98, 146, 0.28)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                    <div style={{ fontSize: '16.5px', fontWeight: 800, color: 'var(--deep-navy)' }}>
                      {isEn ? req.motherNameEn : req.motherNameHi} • {isEn ? req.createdAtEn : req.createdAtHi}
                    </div>
                    {isVerified && (
                      <span
                        style={{
                          padding: '3px 10px',
                          borderRadius: '10px',
                          fontSize: '12.5px',
                          fontWeight: 800,
                          background: isAllowed ? 'var(--color-success-bg)' : 'var(--color-error-bg)',
                          color: isAllowed ? 'var(--color-success)' : 'var(--color-error)'
                        }}
                      >
                        {isAllowed ? (isEn ? 'Allowed ✓' : 'सुरक्षित ✓') : (isEn ? 'Not Allowed ✕' : 'मना है ✕')}
                      </span>
                    )}
                  </div>

                  <div
                    style={{
                      background: '#F4F9FE',
                      borderRadius: '14px',
                      padding: '10px 12px',
                      fontSize: '16px',
                      fontWeight: 800,
                      color: 'var(--deep-navy)'
                    }}
                  >
                    "{isEn ? req.queryEn : req.queryHi}"
                  </div>

                  {!isVerified ? (
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button
                        type="button"
                        onClick={() => {
                          resolveRemedyVerification(req.id, { allowed: true });
                          setLastVerifiedRemedyId(req.id);
                          showFeedback(
                            isEn ? 'Marked Allowed & Mother Notified!' : 'सुरक्षित दर्ज हुआ व माँ को सूचना भेजी गई!'
                          );
                        }}
                        className="btn-primary"
                        style={{
                          flex: 1,
                          minHeight: '48px',
                          borderRadius: '16px',
                          fontSize: '15.5px',
                          background: 'var(--color-success)'
                        }}
                      >
                        <CheckCircle2 size={18} />
                        <span>{isEn ? 'Allow (Safe)' : 'अनुमति दें'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          resolveRemedyVerification(req.id, { allowed: false });
                          setLastVerifiedRemedyId(req.id);
                          showFeedback(
                            isEn ? 'Marked Not Allowed & Mother Notified!' : 'असुरक्षित दर्ज हुआ व माँ को सूचना भेजी गई!',
                            'warning'
                          );
                        }}
                        className="btn-primary"
                        style={{
                          flex: 1,
                          minHeight: '48px',
                          borderRadius: '16px',
                          fontSize: '15.5px',
                          background: 'var(--color-error)'
                        }}
                      >
                        <XCircle size={18} />
                        <span>{isEn ? 'Not Allowed' : 'मना करें'}</span>
                      </button>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <div style={{ fontSize: '14.5px', fontWeight: 700, color: 'var(--text-secondary)' }}>
                        {isEn ? req.adviceEn : req.adviceHi}
                      </div>
                      {lastVerifiedRemedyId === req.id && (
                        <button
                          type="button"
                          onClick={() => navigateTo(6)}
                          className="btn-secondary"
                          style={{ alignSelf: 'flex-start', width: 'auto', minHeight: '44px', padding: '8px 14px', fontSize: '14.5px', borderRadius: '14px' }}
                        >
                          <span>{isEn ? 'See Mother Notification' : 'माँ की सूचना देखें'}</span>
                          <ArrowRight size={16} />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ================= 1B. MOTHER VOICE NOTES INBOX ================= */}
      <div
        className="rural-card m-card-blue"
        style={{
          margin: 0,
          padding: '18px',
          border: unreadAshaCount > 0 ? '2.5px solid var(--primary-blue)' : '1.5px solid rgba(37, 118, 200, 0.25)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Bell size={22} color="var(--primary-blue)" />
            <h2 className="rural-subheading" style={{ fontSize: '19px' }}>
              {isEn ? 'Mother Voice Notes' : 'माँ के वॉइस नोट'}
            </h2>
          </div>

          {unreadAshaCount > 0 && (
            <span
              style={{
                background: 'var(--color-error)',
                color: '#FFFFFF',
                padding: '4px 12px',
                borderRadius: '14px',
                fontSize: '13px',
                fontWeight: 800
              }}
            >
              {unreadAshaCount} {isEn ? 'New' : 'नया'}
            </span>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {ashaVoiceNotes.map((note) => {
            const isReplyingThis = replyingNoteId === note.id;
            return (
              <div
                key={note.id}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '20px',
                  padding: '16px',
                  border: note.unreadByAsha ? '2px solid var(--warm-rose)' : '1.5px solid rgba(37, 118, 200, 0.16)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                  <div>
                    <div style={{ fontSize: '17.5px', fontWeight: 800, color: 'var(--deep-navy)' }}>
                      {isEn ? note.motherNameEn : note.motherNameHi}
                    </div>
                    <div style={{ fontSize: '13.5px', fontWeight: 600, color: 'var(--text-secondary)' }}>
                      {isEn ? `${note.villageEn} • ${note.createdAtEn}` : `${note.villageHi} • ${note.createdAtHi}`}
                    </div>
                  </div>

                  <span
                    style={{
                      padding: '4px 10px',
                      borderRadius: '12px',
                      fontSize: '12.5px',
                      fontWeight: 800,
                      background: note.status === 'replied' ? 'var(--color-success-bg)' : 'var(--soft-blush)',
                      color: note.status === 'replied' ? 'var(--color-success)' : 'var(--warm-rose-dark)'
                    }}
                  >
                    {note.status === 'replied'
                      ? (isEn ? 'Replied ✓' : 'जवाब भेजा ✓')
                      : (isEn ? 'Needs Reply' : 'जवाब दें')}
                  </span>
                </div>

                {/* Playable Mother Voice Note */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <button
                    type="button"
                    onClick={() => playVoiceItem(note.audioUrl, note.transcriptHi, note.transcriptEn)}
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '50%',
                      border: 'none',
                      background: 'var(--primary-blue)',
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      flexShrink: 0
                    }}
                    aria-label="Play mother voice note"
                  >
                    <Play size={20} fill="#FFFFFF" />
                  </button>
                  <div style={{ fontSize: '15.5px', fontWeight: 700, color: 'var(--deep-navy)', lineHeight: 1.35 }}>
                    "{isEn ? note.transcriptEn : note.transcriptHi}"
                  </div>
                </div>

                {/* Existing Reply Preview */}
                {note.reply && (
                  <div
                    style={{
                      background: 'var(--color-success-bg)',
                      borderRadius: '14px',
                      padding: '10px 12px',
                      borderLeft: '4px solid var(--color-success)',
                      fontSize: '14.5px',
                      fontWeight: 700,
                      color: 'var(--deep-navy)'
                    }}
                  >
                    <div style={{ fontSize: '12.5px', fontWeight: 800, color: 'var(--color-success)', marginBottom: '2px' }}>
                      {isEn ? 'Your Voice Reply (Notified Mother):' : 'आपका वॉइस जवाब (माँ को सूचना भेजी गई):'}
                    </div>
                    "{isEn ? note.reply.textEn : note.reply.textHi}"
                  </div>
                )}

                {/* Reply Toggle Button */}
                {!isReplyingThis && (
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      onClick={() => {
                        setReplyingNoteId(note.id);
                        setReplyDraft(null);
                        setReplyAudioUrl(null);
                        setReplySeconds(0);
                      }}
                      className="btn-primary"
                      style={{
                        flex: 1,
                        minHeight: '48px',
                        borderRadius: '16px',
                        fontSize: '16px',
                        background: note.status === 'replied' ? 'var(--primary-blue)' : 'var(--color-success)'
                      }}
                    >
                      <Mic size={19} />
                      <span>
                        {note.status === 'replied'
                          ? (isEn ? 'Send Another Reply' : 'फिर से जवाब दें')
                          : (isEn ? 'Reply with Voice Note' : 'वॉइस नोट से जवाब दें')}
                      </span>
                    </button>

                    {lastRepliedNoteId === note.id && (
                      <button
                        type="button"
                        onClick={() => navigateTo(6)}
                        className="btn-secondary"
                        style={{ width: 'auto', minHeight: '48px', padding: '8px 14px', fontSize: '14.5px', borderRadius: '16px' }}
                      >
                        <span>{isEn ? 'See Mother Notification' : 'माँ की सूचना देखें'}</span>
                        <ArrowRight size={16} />
                      </button>
                    )}
                  </div>
                )}

                {/* Inline ASHA Voice Reply Recorder */}
                {isReplyingThis && (
                  <div
                    className="screen-fade-in"
                    style={{
                      background: '#F4F9FE',
                      borderRadius: '18px',
                      padding: '14px',
                      border: '1.5px solid var(--powder-blue)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '12px'
                    }}
                  >
                    <div style={{ fontSize: '15.5px', fontWeight: 800, color: 'var(--deep-navy)' }}>
                      {isRecordingReply
                        ? (isEn ? `Recording Reply... ${formatDuration(replySeconds)}` : `जवाब रिकॉर्ड हो रहा है... ${formatDuration(replySeconds)}`)
                        : (isEn ? 'Record Voice Reply or Tap Quick Reply' : 'वॉइस जवाब रिकॉर्ड करें या विकल्प चुनें')}
                    </div>

                    <button
                      type="button"
                      onClick={isRecordingReply ? stopReplyRecording : startReplyRecording}
                      style={{
                        width: '72px',
                        height: '72px',
                        borderRadius: '50%',
                        border: '3px solid #FFFFFF',
                        background: isRecordingReply ? 'var(--color-error)' : 'var(--color-success)',
                        color: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        boxShadow: '0 6px 16px rgba(21, 153, 87, 0.35)'
                      }}
                      aria-label={isRecordingReply ? 'Stop Reply Recording' : 'Start Reply Recording'}
                    >
                      {isRecordingReply ? <Square size={26} fill="#FFFFFF" /> : <Mic size={30} />}
                    </button>

                    {!isRecordingReply && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center' }}>
                        {quickAshaReplies.map((qr) => (
                          <button
                            key={qr.id}
                            type="button"
                            onClick={() => {
                              setReplyDraft({ hi: qr.hi, en: qr.en });
                              setReplySeconds(6);
                            }}
                            style={{
                              padding: '7px 12px',
                              borderRadius: '12px',
                              border: '1.5px solid var(--powder-blue)',
                              background: '#FFFFFF',
                              color: 'var(--deep-navy)',
                              fontSize: '13.5px',
                              fontWeight: 800,
                              cursor: 'pointer'
                            }}
                          >
                            {isEn ? qr.labelEn : qr.labelHi}
                          </button>
                        ))}
                      </div>
                    )}

                    {replyDraft && !isRecordingReply && (
                      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <div
                          style={{
                            background: '#FFFFFF',
                            borderRadius: '14px',
                            padding: '10px 12px',
                            fontSize: '14.5px',
                            fontWeight: 700,
                            color: 'var(--deep-navy)'
                          }}
                        >
                          "{isEn ? replyDraft.en : replyDraft.hi}"
                        </div>

                        <button
                          type="button"
                          onClick={() => handleSendReply(note.id)}
                          className="btn-primary"
                          style={{ minHeight: '48px', borderRadius: '16px', fontSize: '16.5px', background: 'var(--color-success)' }}
                        >
                          <Send size={18} />
                          <span>{isEn ? 'Send Reply & Notify Mother' : 'जवाब भेजें व माँ को सूचित करें'}</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ================= 2. TODAY'S HOME VISITS ================= */}
      <div>
        <h2 className="rural-subheading" style={{ marginBottom: '10px', paddingLeft: '4px' }}>
          {t.screen18.todayVisits}
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {womenList.map(woman => {
            const isSelected = activeWoman === woman.id;
            return (
              <div
                key={woman.id}
                onClick={() => setActiveWoman(woman.id)}
                className="rural-card"
                style={{
                  padding: '16px 18px',
                  marginBottom: 0,
                  cursor: 'pointer',
                  border: isSelected ? '2.5px solid var(--color-success)' : '1.5px solid rgba(37, 118, 200, 0.14)',
                  background: isSelected ? 'var(--color-success-bg)' : 'var(--surface-white)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--deep-navy)' }}>
                    {woman.name}
                  </div>
                  <span className={`m-badge m-badge-${woman.statusType}`} style={{ fontSize: '12.5px' }}>
                    {woman.status}
                  </span>
                </div>

                <div style={{ fontSize: '15.5px', color: 'var(--text-secondary)', lineHeight: 1.4, marginBottom: '12px', fontWeight: 600 }}>
                  {woman.task}
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <a
                    href={`tel:${woman.phone}`}
                    className="btn-secondary"
                    style={{ textDecoration: 'none', width: 'auto', minHeight: '44px', padding: '8px 16px', fontSize: '15px' }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <PhoneCall size={16} color="var(--primary-blue)" />
                    <span>{isEn ? 'Call' : 'फोन करें'}</span>
                  </a>

                  {voiceCommandEnabled && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakText(woman.task);
                      }}
                      className="btn-listen"
                      style={{ minHeight: '44px', padding: '8px 14px', fontSize: '14.5px' }}
                    >
                      <Volume2 size={16} />
                      <span>{t.app.listen}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ================= 3. BARRIER ASSESSMENT ================= */}
      <div className="rural-card" style={{ margin: 0, padding: '18px' }}>
        <h3 className="rural-subheading" style={{ fontSize: '18px', marginBottom: '10px' }}>
          {t.screen18.barrierTitle}
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {barriers.map(b => (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedBarrier(b.id)}
              style={{
                padding: '12px 14px',
                minHeight: '48px',
                borderRadius: '16px',
                background: selectedBarrier === b.id ? 'var(--powder-blue)' : '#F8FBFE',
                border: selectedBarrier === b.id ? '2px solid var(--primary-blue)' : '1.5px solid rgba(37, 118, 200, 0.14)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                cursor: 'pointer',
                fontSize: '15.5px',
                fontWeight: 700,
                color: 'var(--deep-navy)',
                textAlign: 'left'
              }}
            >
              <span>{b.icon}</span>
              <span>{b.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <button
          type="button"
          onClick={handleRecordVisit}
          className="btn-primary"
          style={{ background: 'var(--color-success)', minHeight: '54px', borderRadius: '18px', fontSize: '18px' }}
        >
          {visitRecorded ? <CheckCircle2 size={20} /> : <FileCheck size={20} />}
          <span>{visitRecorded ? (isEn ? 'Recorded!' : 'भ्रमण दर्ज हो गया!') : t.screen18.recordVisitBtn}</span>
        </button>

        <button
          type="button"
          onClick={handleEscalateDoctor}
          className="btn-secondary"
          style={{ border: '2px solid var(--color-error)', color: 'var(--color-error)', background: '#FFFFFF', minHeight: '52px', borderRadius: '18px', fontSize: '17px' }}
        >
          <ShieldAlert size={20} />
          <span>{t.screen18.escalateDocBtn}</span>
        </button>
      </div>
    </div>
  );
};
