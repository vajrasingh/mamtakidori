import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { speechService } from '../services/speechService';
import {
  PhoneCall,
  MapPin,
  Clock,
  ShieldAlert,
  Volume2,
  Hospital,
  Mic,
  Square,
  Send,
  CheckCircle2,
  ArrowRight,
  Play
} from 'lucide-react';

export const Screen16GetHelp = () => {
  const {
    speakText,
    stopAudio,
    voiceCommandEnabled,
    ashaVoiceNotes,
    sendVoiceNoteToAsha,
    markMotherRepliesRead,
    showFeedback,
    navigateTo,
    language
  } = useApp();

  const isEn = language === 'en';

  const [showRecorder, setShowRecorder] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState(null);
  const [draftTranscript, setDraftTranscript] = useState(null);
  const [justSent, setJustSent] = useState(false);

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const timerRef = useRef(null);

  const quickVoicePrompts = [
    {
      id: 'dizzy',
      labelHi: 'चक्कर या कमजोरी',
      labelEn: 'Dizziness / Weakness',
      hi: 'सुनीता दीदी, मुझे आज थोड़ा चक्कर और कमजोरी लग रही है। कृपया बताएं क्या करूँ?',
      en: 'Sunita Didi, I am feeling a little dizzy and weak today. Please advise what I should do.'
    },
    {
      id: 'checkup',
      labelHi: 'चेकअप की जानकारी',
      labelEn: 'Checkup Question',
      hi: 'सुनीता दीदी, 5 नवंबर के चेकअप में सुबह कितने बजे स्वास्थ्य केंद्र पहुंचना है?',
      en: 'Sunita Didi, what time should I reach the health centre for my 5 November checkup?'
    },
    {
      id: 'medicine',
      labelHi: 'गोली या शिशु सलाह',
      labelEn: 'Medicine / Baby Care',
      hi: 'सुनीता दीदी, मुझे आयरन गोली और घर की देखभाल के बारे में एक बात पूछनी है।',
      en: 'Sunita Didi, I have a question about my iron tablets and home care.'
    }
  ];

  // Clear mother unread badge when she opens the support screen
  useEffect(() => {
    markMotherRepliesRead();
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

  const startRecording = async () => {
    stopAudio();
    setRecordedAudioUrl(null);
    setDraftTranscript(null);
    setRecordSeconds(0);
    setIsRecording(true);
    setJustSent(false);

    timerRef.current = setInterval(() => {
      setRecordSeconds(prev => prev + 1);
    }, 1000);

    // Try real microphone recording if browser supports it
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
            setRecordedAudioUrl(URL.createObjectURL(blob));
          }
        };
        mediaRecorderRef.current = recorder;
        recorder.start();
      } catch {
        // Fallback smoothly without microphone permission
      }
    }

    // Also start optional speech recognition for transcript capture
    speechService.startListening({
      lang: language,
      onResult: (text) => {
        if (text) {
          setDraftTranscript({ hi: text, en: text });
        }
      },
      onError: () => {},
      onEnd: () => {}
    });
  };

  const stopRecording = () => {
    setIsRecording(false);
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
    if (!draftTranscript) {
      setDraftTranscript({
        hi: 'सुनीता दीदी, मुझे आज थोड़ा चक्कर और कमजोरी लग रही है। कृपया बताएं क्या करूँ?',
        en: 'Sunita Didi, I am feeling a little dizzy and weak today. Please advise what I should do.'
      });
    }
  };

  const handleSelectQuickPrompt = (prompt) => {
    setIsRecording(false);
    if (timerRef.current) clearInterval(timerRef.current);
    setRecordedAudioUrl(null);
    setRecordSeconds(6);
    setDraftTranscript({ hi: prompt.hi, en: prompt.en });
  };

  const handleSendNote = () => {
    const content = draftTranscript || quickVoicePrompts[0];
    sendVoiceNoteToAsha({
      transcriptHi: content.hi,
      transcriptEn: content.en,
      durationSec: Math.max(recordSeconds, 4),
      audioUrl: recordedAudioUrl
    });
    setDraftTranscript(null);
    setRecordedAudioUrl(null);
    setRecordSeconds(0);
    setShowRecorder(false);
    setJustSent(true);
    showFeedback(
      isEn ? 'Voice note sent to Sunita ASHA Didi!' : 'सुनीता आशा दीदी को वॉइस नोट भेज दिया गया!'
    );
  };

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

  const formatDuration = (secs) => `0:${String(secs).padStart(2, '0')}`;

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
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
        <div>
          <h1 className="rural-heading">{isEn ? 'ASHA Didi & Help' : 'आशा दीदी व सहायता'}</h1>
          <p className="rural-body" style={{ fontSize: '16.5px', marginTop: '2px' }}>
            {isEn ? 'Call or send a voice note anytime' : 'कभी भी कॉल करें या वॉइस नोट भेजें'}
          </p>
        </div>

        {voiceCommandEnabled && (
          <button
            type="button"
            onClick={() =>
              speakText(
                isEn
                  ? 'Call 108 immediately in emergencies. Or call or send a voice note to your ASHA worker Sunita Didi.'
                  : 'आपातकाल में तुरंत 108 कॉल करें। सामान्य सहायता के लिए अपनी आशा दीदी को कॉल करें या वॉइस नोट भेजें।'
              )
            }
            className="btn-listen"
            style={{ minHeight: '44px', padding: '8px 14px', fontSize: '15px', flexShrink: 0 }}
          >
            <Volume2 size={18} />
            <span>{isEn ? 'Listen' : 'सुनें'}</span>
          </button>
        )}
      </div>

      {/* 1. Assigned ASHA Didi Card + Send Voice Note Flow */}
      <div className="rural-card m-card-blue" style={{ margin: 0, padding: '20px', border: '2px solid rgba(65, 111, 152, 0.25)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '14px' }}>
          <div
            style={{
              width: '74px',
              height: '74px',
              borderRadius: '22px',
              overflow: 'hidden',
              background: '#FFFFFF',
              padding: '6px 4px 0',
              border: '2px solid var(--powder-blue)',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            <img
              src="/assets/asha_didi_vector.jpg"
              alt="ASHA Didi"
              style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center bottom' }}
            />
          </div>

          <div>
            <span
              style={{
                display: 'inline-block',
                fontSize: '13px',
                fontWeight: 800,
                color: 'var(--color-success)',
                background: 'var(--color-success-bg)',
                padding: '3px 10px',
                borderRadius: '10px',
                marginBottom: '4px'
              }}
            >
              {isEn ? 'Your ASHA Worker' : 'आपकी आशा दीदी'}
            </span>
            <h2 style={{ fontSize: '21px', fontWeight: 800, color: 'var(--deep-navy)', margin: 0 }}>
              {isEn ? 'Sunita Devi' : 'सुनीता देवी'}
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14.5px', color: 'var(--text-secondary)', fontWeight: 600, marginTop: '2px' }}>
              <MapPin size={15} color="var(--primary-blue)" />
              <span>{isEn ? 'Rampur Village PHC' : 'ग्राम रामपुर PHC'}</span>
            </div>
          </div>
        </div>

        {/* Two Primary Contact Buttons: Call + Send Voice Note */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <a
            href="tel:+919876543210"
            className="btn-primary"
            style={{ textDecoration: 'none', minHeight: '54px', borderRadius: '18px', fontSize: '18px' }}
          >
            <PhoneCall size={20} />
            <span>{isEn ? 'Call Sunita Didi' : 'सुनीता दीदी को कॉल करें'}</span>
          </a>

          <button
            type="button"
            onClick={() => {
              setShowRecorder(prev => !prev);
              setJustSent(false);
            }}
            className="btn-secondary"
            style={{
              minHeight: '54px',
              borderRadius: '18px',
              fontSize: '18px',
              fontWeight: 800,
              background: showRecorder ? 'var(--soft-blush)' : '#FFFFFF',
              border: `2px solid ${showRecorder ? 'var(--warm-rose-dark)' : 'var(--primary-blue)'}`,
              color: showRecorder ? 'var(--warm-rose-dark)' : 'var(--deep-navy)'
            }}
          >
            <Mic size={21} color={showRecorder ? 'var(--warm-rose-dark)' : 'var(--primary-blue)'} />
            <span>{isEn ? 'Send Voice Note to ASHA' : 'आशा दीदी को वॉइस नोट भेजें'}</span>
          </button>
        </div>

        {/* Inline Voice Note Recorder Panel */}
        {showRecorder && (
          <div
            className="screen-fade-in"
            style={{
              marginTop: '16px',
              background: '#FFFFFF',
              borderRadius: '22px',
              padding: '18px',
              border: '2px solid var(--powder-blue)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '14px',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '17px', fontWeight: 800, color: 'var(--deep-navy)' }}>
              {isRecording
                ? (isEn ? `Recording... ${formatDuration(recordSeconds)}` : `रिकॉर्ड हो रहा है... ${formatDuration(recordSeconds)}`)
                : draftTranscript
                ? (isEn ? 'Voice Note Ready to Send' : 'वॉइस नोट भेजने के लिए तैयार है')
                : (isEn ? 'Tap Mic & Speak Your Message' : 'माइक दबाएं और अपनी बात बोलें')}
            </div>

            {/* Big Record / Stop Mic Button */}
            <button
              type="button"
              onClick={isRecording ? stopRecording : startRecording}
              style={{
                width: '86px',
                height: '86px',
                borderRadius: '50%',
                border: '4px solid #FFFFFF',
                background: isRecording ? 'var(--color-error)' : 'var(--warm-rose-dark)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: isRecording
                  ? '0 0 0 10px rgba(180, 35, 44, 0.2), 0 8px 20px rgba(180, 35, 44, 0.4)'
                  : '0 8px 20px rgba(181, 109, 131, 0.38)',
                transition: 'all 0.2s ease'
              }}
              aria-label={isRecording ? 'Stop Recording' : 'Start Recording'}
            >
              {isRecording ? <Square size={30} fill="#FFFFFF" /> : <Mic size={36} />}
            </button>

            {isRecording && (
              <div className="sound-waves-bar active" style={{ margin: 0 }}>
                <span className="sound-wave-pillar" style={{ background: 'var(--color-error)' }} />
                <span className="sound-wave-pillar" style={{ background: 'var(--color-error)' }} />
                <span className="sound-wave-pillar" style={{ background: 'var(--color-error)' }} />
                <span className="sound-wave-pillar" style={{ background: 'var(--color-error)' }} />
                <span className="sound-wave-pillar" style={{ background: 'var(--color-error)' }} />
              </div>
            )}

            {/* Quick 1-Tap Voice Note Topics (No typing needed!) */}
            {!isRecording && (
              <div style={{ width: '100%' }}>
                <div style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  {isEn ? 'Or tap a quick message:' : 'या तुरंत संदेश चुनें:'}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
                  {quickVoicePrompts.map(p => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleSelectQuickPrompt(p)}
                      style={{
                        padding: '8px 12px',
                        borderRadius: '14px',
                        border: '1.5px solid var(--powder-blue)',
                        background: '#F4F9FE',
                        color: 'var(--deep-navy)',
                        fontSize: '14px',
                        fontWeight: 800,
                        cursor: 'pointer'
                      }}
                    >
                      {isEn ? p.labelEn : p.labelHi}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Preview & Send Button */}
            {draftTranscript && !isRecording && (
              <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div
                  style={{
                    background: '#F4F9FE',
                    borderRadius: '16px',
                    padding: '12px 14px',
                    textAlign: 'left',
                    fontSize: '15.5px',
                    fontWeight: 700,
                    color: 'var(--deep-navy)',
                    lineHeight: 1.4
                  }}
                >
                  "{isEn ? draftTranscript.en : draftTranscript.hi}"
                </div>

                <button
                  type="button"
                  onClick={handleSendNote}
                  className="btn-primary"
                  style={{ minHeight: '52px', borderRadius: '18px', fontSize: '17.5px', background: 'var(--color-success)' }}
                >
                  <Send size={19} />
                  <span>{isEn ? 'Send Voice Note to Sunita Didi' : 'सुनीता दीदी को भेजें'}</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Sent Confirmation + Quick Shortcut to Preview ASHA Dashboard Reply Flow */}
        {justSent && (
          <div
            style={{
              marginTop: '14px',
              background: 'var(--color-success-bg)',
              border: '1.5px solid rgba(36, 111, 83, 0.3)',
              borderRadius: '18px',
              padding: '14px 16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '15.5px', fontWeight: 800, color: 'var(--color-success)' }}>
              <CheckCircle2 size={20} />
              <span>
                {isEn
                  ? 'Delivered to Sunita Didi’s dashboard! You will get a notification when she replies.'
                  : 'सुनीता दीदी के डैशबोर्ड पर पहुंच गया! जवाब आने पर आपको सूचना मिलेगी।'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => navigateTo(18)}
              style={{
                alignSelf: 'flex-start',
                background: '#FFFFFF',
                border: '1.5px solid var(--color-success)',
                color: 'var(--color-success)',
                borderRadius: '14px',
                padding: '8px 14px',
                fontSize: '14px',
                fontWeight: 800,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer'
              }}
            >
              <span>{isEn ? 'View on ASHA Dashboard' : 'आशा डैशबोर्ड पर देखें'}</span>
              <ArrowRight size={16} />
            </button>
          </div>
        )}

        {/* Voice Notes Sent & ASHA Didi's Replies */}
        {ashaVoiceNotes.length > 0 && (
          <div style={{ marginTop: '18px', borderTop: '1.5px solid rgba(65, 111, 152, 0.14)', paddingTop: '14px' }}>
            <div style={{ fontSize: '16px', fontWeight: 800, color: 'var(--deep-navy)', marginBottom: '10px' }}>
              {isEn ? 'Your Voice Notes & Replies' : 'आपके वॉइस नोट व आशा दीदी के जवाब'}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {ashaVoiceNotes.map((note) => (
                <div
                  key={note.id}
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '20px',
                    padding: '14px 16px',
                    border: '1.5px solid rgba(65, 111, 152, 0.14)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                    <span style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--text-secondary)' }}>
                      {isEn ? note.createdAtEn : note.createdAtHi} • {formatDuration(note.durationSec)}
                    </span>
                    <span
                      style={{
                        padding: '3px 10px',
                        borderRadius: '10px',
                        fontSize: '12.5px',
                        fontWeight: 800,
                        background: note.status === 'replied' ? 'var(--color-success-bg)' : 'var(--color-warning-bg)',
                        color: note.status === 'replied' ? 'var(--color-success)' : 'var(--color-warning)'
                      }}
                    >
                      {note.status === 'replied'
                        ? (isEn ? 'Replied ✓' : 'जवाब आ गया ✓')
                        : (isEn ? 'Sent to ASHA' : 'आशा को भेजा')}
                    </span>
                  </div>

                  {/* Mother's Voice Note Player Row */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <button
                      type="button"
                      onClick={() => playVoiceItem(note.audioUrl, note.transcriptHi, note.transcriptEn)}
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '50%',
                        border: 'none',
                        background: 'var(--powder-blue)',
                        color: 'var(--primary-blue)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        flexShrink: 0
                      }}
                      aria-label="Play voice note"
                    >
                      <Play size={19} fill="var(--primary-blue)" />
                    </button>
                    <div style={{ fontSize: '15.5px', fontWeight: 700, color: 'var(--deep-navy)', lineHeight: 1.35 }}>
                      "{isEn ? note.transcriptEn : note.transcriptHi}"
                    </div>
                  </div>

                  {/* ASHA Didi's Voice Reply */}
                  {note.reply && (
                    <div
                      style={{
                        background: 'var(--color-success-bg)',
                        borderRadius: '16px',
                        padding: '12px 14px',
                        borderLeft: '4px solid var(--color-success)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px'
                      }}
                    >
                      <div style={{ fontSize: '13.5px', fontWeight: 800, color: 'var(--color-success)' }}>
                        {isEn ? 'Sunita ASHA Didi replied:' : 'सुनीता आशा दीदी का जवाब:'}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <button
                          type="button"
                          onClick={() => playVoiceItem(note.reply.audioUrl, note.reply.textHi, note.reply.textEn)}
                          style={{
                            width: '42px',
                            height: '42px',
                            borderRadius: '50%',
                            border: 'none',
                            background: 'var(--color-success)',
                            color: '#FFFFFF',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            flexShrink: 0
                          }}
                          aria-label="Play ASHA reply"
                        >
                          <Volume2 size={19} />
                        </button>
                        <div style={{ fontSize: '15.5px', fontWeight: 700, color: 'var(--deep-navy)', lineHeight: 1.35 }}>
                          "{isEn ? note.reply.textEn : note.reply.textHi}"
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 2. Emergency 108 Ambulance Card */}
      <div
        className="rural-card"
        style={{
          margin: 0,
          background: 'var(--color-error-bg)',
          border: '2px solid var(--color-error)',
          padding: '20px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldAlert size={24} color="var(--color-error)" />
            <h3 style={{ fontSize: '19px', fontWeight: 800, color: 'var(--color-error)', margin: 0 }}>
              {isEn ? '108 Free Ambulance' : '108 मुफ़्त एम्बुलेंस'}
            </h3>
          </div>
          <span className="m-badge m-badge-error" style={{ fontSize: '13px' }}>
            {isEn ? '24x7 Free' : '24x7 मुफ़्त'}
          </span>
        </div>

        <p style={{ fontSize: '16px', color: 'var(--deep-navy)', lineHeight: 1.45, margin: '0 0 14px', fontWeight: 600 }}>
          {isEn
            ? 'Call 108 immediately for bleeding, severe pain, or labor.'
            : 'खून आने, तेज दर्द या प्रसव पीड़ा होने पर तुरंत 108 बुलाएं।'}
        </p>

        <div style={{ display: 'flex', gap: '10px' }}>
          <a
            href="tel:108"
            className="btn-primary"
            style={{
              background: 'var(--color-error)',
              textDecoration: 'none',
              flex: 1,
              minHeight: '52px',
              fontSize: '17px',
              borderRadius: '18px'
            }}
          >
            <PhoneCall size={19} />
            <span>{isEn ? 'Call 108' : '108 कॉल करें'}</span>
          </a>

          <a
            href="tel:102"
            className="btn-secondary"
            style={{
              textDecoration: 'none',
              flex: 1,
              minHeight: '52px',
              fontSize: '16px',
              borderRadius: '18px',
              border: '2px solid var(--color-error)',
              color: 'var(--color-error)',
              background: '#FFFFFF'
            }}
          >
            <PhoneCall size={18} />
            <span>{isEn ? '102 Janani' : '102 जननी'}</span>
          </a>
        </div>
      </div>

      {/* 3. Nearest Health Centre (PHC) Card */}
      <div className="rural-card" style={{ margin: 0, padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
          <Hospital size={24} color="var(--primary-blue)" />
          <h3 style={{ fontSize: '19px', fontWeight: 800, color: 'var(--deep-navy)', margin: 0 }}>
            {isEn ? 'Rampur Primary Health Centre' : 'प्राथमिक स्वास्थ्य केंद्र, रामपुर'}
          </h3>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '15.5px', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '6px' }}>
          <Clock size={17} color="var(--color-warning)" />
          <span>{isEn ? 'Dr. Priya Singh • 9 AM – 4 PM' : 'डॉ. प्रिया सिंह • सुबह 9 – शाम 4 बजे'}</span>
        </div>

        <a
          href="tel:+919412356789"
          className="btn-secondary"
          style={{ textDecoration: 'none', minHeight: '50px', marginTop: '12px', borderRadius: '18px', fontSize: '17px' }}
        >
          <PhoneCall size={18} />
          <span>{isEn ? 'Call Health Centre' : 'स्वास्थ्य केंद्र को कॉल करें'}</span>
        </a>
      </div>
    </div>
  );
};
