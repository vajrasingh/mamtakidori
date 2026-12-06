import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { speechService } from '../services/speechService';
import {
  Mic,
  MicOff,
  Volume2,
  RotateCcw,
  Sparkles,
  Calendar,
  Bell,
  PhoneCall,
  Heart,
  CheckCircle2,
  Send,
  ShieldCheck,
  ShieldAlert,
  Stethoscope,
  Activity,
  ArrowRight,
  Clock
} from 'lucide-react';

export const Screen07TalkToMamta = () => {
  const {
    setIsListening,
    isSpeaking,
    speakText,
    stopAudio,
    navigateTo,
    remedyRequests,
    submitRemedyForVerification,
    markMotherRemedyUpdatesRead,
    showFeedback,
    t,
    language
  } = useApp();

  const isEn = language === 'en';

  // Voice Interaction State: 'ready' | 'listening' | 'understanding' | 'responding'
  const [aiState, setAiState] = useState('ready');
  const [userQuery, setUserQuery] = useState('');
  const [typedQuestion, setTypedQuestion] = useState('');
  const [activeResponse, setActiveResponse] = useState(null);
  const [actionDone, setActionDone] = useState(false);
  const [sentVerificationId, setSentVerificationId] = useState(null);

  useEffect(() => {
    markMotherRemedyUpdatesRead();
  }, []);

  // Doctor-Verified Pregnancy Exercise Demonstrations (Steps + Visuals)
  const verifiedExercises = [
    {
      id: 'ex-breath',
      titleHi: '1. गहरी सांस (अनुलोम-विलोम)',
      titleEn: '1. Deep Breathing (Pranayama)',
      durationHi: '5–10 मिनट • रोज़ सुबह',
      durationEn: '5–10 mins • Every morning',
      image: '/assets/exercise_breathing.jpg',
      benefitHi: 'तनाव कम करता है और शिशु तक ऑक्सीजन पहुंचाता है।',
      benefitEn: 'Calms stress and improves oxygen flow to your baby.',
      stepsHi: [
        'साफ़ चटाई पर आराम से पालथी मारकर बैठें।',
        'एक हाथ पेट पर रखें और नाक से धीरे-धीरे गहरी सांस लें।',
        'मुंह या नाक से धीरे सांस छोड़ें — 8 से 10 बार दोहराएं।'
      ],
      stepsEn: [
        'Sit comfortably cross-legged on a clean cotton mat.',
        'Place one hand gently on your belly and breathe in slowly.',
        'Breathe out softly and calmly — repeat 8 to 10 times.'
      ]
    },
    {
      id: 'ex-walk',
      titleHi: '2. हल्की सुबह की सैर',
      titleEn: '2. Gentle Morning Walk',
      durationHi: '15–20 मिनट • समतल रास्ते पर',
      durationEn: '15–20 mins • Flat open path',
      image: '/assets/maternal_joy_hero.jpg',
      imgBg: '#FCF8F1',
      imgFit: 'cover',
      benefitHi: 'रक्त संचार अच्छा रखता है और पैरों की सूजन घटाता है।',
      benefitEn: 'Improves blood flow and helps reduce foot swelling.',
      stepsHi: [
        'आरामदायक चप्पल पहनकर सुबह ताज़ी हवा में टहलें।',
        'धीमी गति से चलें और पीठ सीधी रखें।',
        'थकान लगे तो तुरंत रुककर बैठ जाएं और पानी पिएं।'
      ],
      stepsEn: [
        'Walk in fresh morning air wearing comfortable flat footwear.',
        'Keep a gentle pace with relaxed shoulders and straight posture.',
        'Rest immediately and sip water if you feel tired.'
      ]
    },
    {
      id: 'ex-butterfly',
      titleHi: '3. तितली आसन (कमर व कूल्हे के लिए)',
      titleEn: '3. Seated Butterfly Stretch',
      durationHi: '5 मिनट • धीरे-धीरे करें',
      durationEn: '5 mins • Slow & gentle',
      customSvg: true,
      benefitHi: 'कमर दर्द में आराम देता है और सामान्य प्रसव में मददगार है।',
      benefitEn: 'Relieves lower back ache and supports easier delivery.',
      stepsHi: [
        'दीवार के सहारे पीठ सीधी रखकर चटाई पर बैठें।',
        'दोनों पैरों के तलवे आपस में मिलाएं और हाथों से पकड़ें।',
        'घुटनों को तितली के पंख की तरह धीरे-धीरे ऊपर-नीचे हिलाएं।'
      ],
      stepsEn: [
        'Sit upright on a mat with your back supported against a wall.',
        'Bring the soles of both feet gently together in front of you.',
        'Move your knees slowly up and down like butterfly wings.'
      ]
    }
  ];

  // Knowledge Base Responses
  const knowledgeBase = {
    papaya: {
      queryHi: 'क्या मैं गर्भावस्था में पपीता खा सकती हूँ?',
      queryEn: 'Can I eat papaya during pregnancy?',
      spokenHi: 'मेरी सत्यापित स्वास्थ्य जानकारी के अनुसार, गर्भावस्था में कच्चा या अधपका पपीता खाना सुरक्षित नहीं है क्योंकि इससे गर्भाशय में संकुचन का खतरा हो सकता है। क्या आप इसे डॉ. प्रिया सिंह और सुनीता आशा दीदी से भी सत्यापित कराना चाहती हैं?',
      spokenEn: 'As per my verified health information, raw or semi-ripe papaya is not recommended during pregnancy because it can trigger uterine contractions. Would you like me to also send this to Dr. Priya Singh and Sunita ASHA Didi for verification?',
      actionType: 'remedy_caution',
      allowDoctorVerify: true
    },
    exercise: {
      queryHi: 'गर्भावस्था में कौन से सुरक्षित व्यायाम कर सकती हूँ?',
      queryEn: 'What kind of exercises can I do during pregnancy?',
      spokenHi: 'गर्भावस्था में हल्की सुबह की सैर, गहरी सांस लेना और बैठकर तितली आसन बहुत फायदेमंद हैं। ये सभी व्यायाम डॉक्टरों और स्वास्थ्य विशेषज्ञों द्वारा सत्यापित हैं। नीचे चित्रों के साथ आसान कदम देखें।',
      spokenEn: 'Gentle morning walks, deep breathing, and the seated butterfly stretch are very good for you during pregnancy. These steps are verified by doctors and healthcare physicians. Follow the visual steps below.',
      actionType: 'exercise'
    },
    newRemedy: {
      queryHi: 'क्या तुलसी और मेथी का काढ़ा पीना सुरक्षित है?',
      queryEn: 'Is Tulsi & Fenugreek Kadha safe during pregnancy?',
      spokenHi: 'यह एक नया घरेलू नुस्खा है जो मेरी सत्यापित सूची में नहीं है। आपकी सुरक्षा के लिए मैं इसे डॉ. प्रिया सिंह और सुनीता आशा दीदी को सत्यापन के लिए भेज सकती हूँ। जैसे ही वे बताएंगे कि यह सुरक्षित है या नहीं, आपको तुरंत सूचना मिल जाएगी।',
      spokenEn: 'This is a new home remedy not yet in my verified list. For your safety, I can send it to Dr. Priya Singh and Sunita ASHA Didi for verification — you will get a notification as soon as they update whether it is allowed or not.',
      actionType: 'remedy_new',
      allowDoctorVerify: true
    },
    checkup: {
      queryHi: 'मेरा अगला अस्पताल चेकअप कब है?',
      queryEn: 'When is my next hospital check-up?',
      spokenHi: 'रानी जी, आपका पहला चेकअप 5 नवंबर को प्राथमिक स्वास्थ्य केंद्र में है। क्या मैं रिमाइंडर सेट कर दूँ?',
      spokenEn: 'Rani, your checkup is on 5 November at the health centre. Shall I set a reminder for you?',
      actionType: 'checkup'
    },
    weakness: {
      queryHi: 'मुझे बहुत कमजोरी और चक्कर आ रहे हैं',
      queryEn: 'I am feeling very tired and weak',
      spokenHi: 'कमजोरी खून की कमी से हो सकती है। रोज भोजन के बाद 1 लाल आयरन गोली और हरी सब्जियां लें।',
      spokenEn: 'Weakness is often low iron. Take 1 red iron tablet daily after lunch and eat green vegetables.',
      actionType: 'symptom'
    }
  };

  // Start Voice Listening
  const handleStartListening = () => {
    stopAudio();
    setUserQuery('');
    setActiveResponse(null);
    setSentVerificationId(null);
    setAiState('listening');
    setIsListening(true);

    speechService.startListening({
      lang: language,
      onResult: (transcript, isFinal) => {
        setUserQuery(transcript);
        if (isFinal) {
          processQuery(transcript);
        }
      },
      onError: () => {
        const fallbackText = isEn ? 'Can I eat papaya during pregnancy?' : 'क्या मैं गर्भावस्था में पपीता खा सकती हूँ?';
        setUserQuery(fallbackText);
        processQuery(fallbackText);
      },
      onEnd: () => {
        setIsListening(false);
      }
    });
  };

  // Process Query & Trigger Agentic Response
  const processQuery = (queryText) => {
    setIsListening(false);
    setActionDone(false);
    setSentVerificationId(null);
    setAiState('understanding');

    setTimeout(() => {
      const lower = queryText.toLowerCase();
      let matchedResponse;

      if (lower.includes('papaya') || lower.includes('पपीता')) {
        matchedResponse = knowledgeBase.papaya;
      } else if (
        lower.includes('exercise') ||
        lower.includes('yoga') ||
        lower.includes('walk') ||
        lower.includes('stretch') ||
        lower.includes('व्यायाम') ||
        lower.includes('योग') ||
        lower.includes('कसरत') ||
        lower.includes('सैर')
      ) {
        matchedResponse = knowledgeBase.exercise;
      } else if (lower.includes('checkup') || lower.includes('check-up') || lower.includes('चेकअप') || lower.includes('जांच')) {
        matchedResponse = knowledgeBase.checkup;
      } else if (lower.includes('कमजोरी') || lower.includes('थकान') || lower.includes('weak') || lower.includes('tired')) {
        matchedResponse = knowledgeBase.weakness;
      } else {
        // Any other new/custom home remedy or food question -> Escalate to Doctor & ASHA Didi
        matchedResponse = {
          queryHi: queryText,
          queryEn: queryText,
          spokenHi: `"${queryText}" के लिए मेरे पास अभी डॉक्टर द्वारा सत्यापित जानकारी नहीं है। मैं इसे तुरंत डॉ. प्रिया सिंह और सुनीता आशा दीदी को जांच के लिए भेज सकती हूँ। अनुमति मिलने पर आपको तुरंत सूचना मिल जाएगी।`,
          spokenEn: `I do not have doctor-verified confirmation for "${queryText}" yet. I can send this home remedy to Dr. Priya Singh and Sunita ASHA Didi for verification, and notify you as soon as they confirm if it is allowed or not.`,
          actionType: 'remedy_new',
          allowDoctorVerify: true
        };
      }

      setActiveResponse(matchedResponse);
      setAiState('responding');

      const speech = isEn ? matchedResponse.spokenEn : matchedResponse.spokenHi;
      speakText(speech, { force: true });
    }, 650);
  };

  const handleSelectChip = (topicKey) => {
    stopAudio();
    const item = knowledgeBase[topicKey];
    const text = isEn ? item.queryEn : item.queryHi;
    setUserQuery(text);
    processQuery(text);
  };

  const handleTypedSubmit = (e) => {
    e.preventDefault();
    const trimmed = typedQuestion.trim();
    if (!trimmed) return;
    stopAudio();
    setUserQuery(trimmed);
    setTypedQuestion('');
    processQuery(trimmed);
  };

  const handleSendToDoctorAndAsha = () => {
    if (!userQuery || !activeResponse) return;
    const req = submitRemedyForVerification({
      queryHi: userQuery,
      queryEn: userQuery,
      aiNoteHi: activeResponse.spokenHi,
      aiNoteEn: activeResponse.spokenEn
    });
    setSentVerificationId(req.id);
    showFeedback(
      isEn
        ? 'Sent to Dr. Priya Singh & Sunita ASHA Didi! You will be notified.'
        : 'डॉ. प्रिया सिंह व सुनीता आशा दीदी को भेजा गया! अपडेट आने पर सूचना मिलेगी।'
    );
  };

  return (
    <div className="screen-fade-in" style={{ padding: '14px 18px 34px', display: 'flex', flexDirection: 'column', minHeight: '100%', gap: '14px' }}>
      {/* Header Info */}
      <div style={{ textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'var(--powder-blue)', padding: '5px 14px', borderRadius: 'var(--radius-full)', marginBottom: '6px' }}>
          <Sparkles size={15} color="var(--primary-blue)" />
          <span style={{ fontSize: '14px', fontWeight: 800, color: 'var(--deep-navy)' }}>
            {t.screen07.headerTitle}
          </span>
        </div>
        <p style={{ fontSize: '15.5px', color: 'var(--text-secondary)', fontWeight: 600, margin: 0 }}>
          {aiState === 'listening'
            ? t.screen07.listeningText
            : aiState === 'understanding'
            ? t.screen07.understandingText
            : aiState === 'responding'
            ? t.screen07.speakingText
            : t.screen07.readyText}
        </p>
      </div>

      {/* 3D Glassmorphism Glowing Voice Orb */}
      <div className="ai-orb-experience-stage" style={{ padding: '8px 16px 4px' }}>
        <div className="ai-orb-container" onClick={handleStartListening} style={{ width: '176px', height: '176px', margin: '4px auto 14px' }}>
          <div className="ai-orb-glow-backdrop" style={{ width: '220px', height: '220px' }} />
          <div className="ai-orb-ring" />
          <div className="ai-orb-ring-outer" />
          <div
            className={`ai-orb-sphere ${aiState === 'listening' ? 'is-listening' : isSpeaking ? 'is-speaking' : ''}`}
            style={{ width: '150px', height: '150px' }}
          >
            {aiState === 'listening' ? (
              <MicOff size={42} color="var(--color-error)" />
            ) : isSpeaking ? (
              <Volume2 size={42} color="white" />
            ) : (
              <Mic size={46} color="white" />
            )}
          </div>
        </div>

        <p style={{ fontSize: '14.5px', fontWeight: 800, color: 'var(--primary-blue)', margin: '0 0 4px' }}>
          {aiState === 'listening' ? (isEn ? 'Mamta is listening...' : 'ममता सुन रही है... बोलिए') : t.screen07.micTapHint}
        </p>

        {/* Sound Equalizer Waves */}
        <div className={`sound-waves-bar ${aiState === 'listening' || isSpeaking ? 'active' : ''}`} style={{ height: '24px', margin: '4px 0' }}>
          <span className="sound-wave-pillar"></span>
          <span className="sound-wave-pillar"></span>
          <span className="sound-wave-pillar"></span>
          <span className="sound-wave-pillar"></span>
          <span className="sound-wave-pillar"></span>
          <span className="sound-wave-pillar"></span>
          <span className="sound-wave-pillar"></span>
        </div>
      </div>

      {/* Ask Any Remedy / Exercise Input Box */}
      <form
        onSubmit={handleTypedSubmit}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: '#FFFFFF',
          borderRadius: '20px',
          padding: '6px 8px 6px 14px',
          border: '2px solid var(--powder-blue)',
          boxShadow: '0 4px 14px rgba(21, 58, 94, 0.06)'
        }}
      >
        <input
          type="text"
          value={typedQuestion}
          onChange={(e) => setTypedQuestion(e.target.value)}
          placeholder={isEn ? 'Ask any remedy, papaya, or exercise...' : 'कोई भी नुस्खा, पपीता या व्यायाम पूछें...'}
          style={{
            flex: 1,
            border: 'none',
            outline: 'none',
            background: 'transparent',
            fontSize: '15.5px',
            fontWeight: 600,
            color: 'var(--deep-navy)',
            minWidth: 0
          }}
        />
        <button
          type="submit"
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '14px',
            border: 'none',
            background: 'var(--primary-blue)',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            flexShrink: 0
          }}
          aria-label="Send question"
        >
          <Send size={19} />
        </button>
      </form>

      {/* Active Conversation or Result Card */}
      {userQuery && (
        <div
          className="rural-card"
          style={{
            margin: 0,
            padding: '18px',
            border: '2px solid var(--powder-blue)'
          }}
        >
          {/* User Asked */}
          <div style={{ marginBottom: '10px' }}>
            <span style={{ fontSize: '12.5px', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              {isEn ? 'You asked:' : 'आपने पूछा:'}
            </span>
            <div style={{ fontSize: '17px', fontWeight: 800, color: 'var(--deep-navy)', marginTop: '2px' }}>
              "{userQuery}"
            </div>
          </div>

          {/* Mamta Answered */}
          {activeResponse && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div
                style={{
                  fontSize: '16.5px',
                  color: 'var(--text-primary)',
                  lineHeight: 1.5,
                  fontWeight: 600,
                  background: '#F4F9FE',
                  borderRadius: '16px',
                  padding: '12px 14px',
                  borderLeft: `4px solid ${
                    activeResponse.actionType === 'remedy_caution'
                      ? 'var(--color-error)'
                      : activeResponse.actionType === 'exercise'
                      ? 'var(--color-success)'
                      : 'var(--primary-blue)'
                  }`
                }}
              >
                {isEn ? activeResponse.spokenEn : activeResponse.spokenHi}
              </div>

              {/* DOCTOR & ASHA REMEDY VERIFICATION ESCALATION CTA */}
              {activeResponse.allowDoctorVerify && (
                <div>
                  {!sentVerificationId ? (
                    <button
                      type="button"
                      onClick={handleSendToDoctorAndAsha}
                      className="btn-primary"
                      style={{
                        minHeight: '54px',
                        borderRadius: '18px',
                        fontSize: '16.5px',
                        background: 'var(--color-success)'
                      }}
                    >
                      <Stethoscope size={20} />
                      <span>
                        {isEn
                          ? 'Verify with Doctor & ASHA Didi'
                          : 'डॉक्टर व आशा दीदी से सत्यापित कराएं'}
                      </span>
                    </button>
                  ) : (
                    <div
                      style={{
                        background: 'var(--color-success-bg)',
                        border: '1.5px solid rgba(21, 153, 87, 0.35)',
                        borderRadius: '18px',
                        padding: '14px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '15px', fontWeight: 800, color: 'var(--color-success)' }}>
                        <CheckCircle2 size={20} style={{ flexShrink: 0 }} />
                        <span>
                          {isEn
                            ? 'Sent to Dr. Priya Singh & Sunita ASHA Didi! You will get a notification when they update.'
                            : 'डॉ. प्रिया सिंह व सुनीता आशा दीदी को भेजा गया! अपडेट आने पर आपको सूचना मिलेगी।'}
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
                        <span>{isEn ? 'Open ASHA & Doctor Review' : 'आशा डैशबोर्ड पर सत्यापन देखें'}</span>
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* DOCTOR-VERIFIED PREGNANCY EXERCISE DEMONSTRATIONS (STEPS + VISUALS) */}
              {activeResponse.actionType === 'exercise' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '7px',
                      alignSelf: 'flex-start',
                      background: 'var(--color-success-bg)',
                      color: 'var(--color-success)',
                      padding: '6px 14px',
                      borderRadius: '14px',
                      fontSize: '14px',
                      fontWeight: 800
                    }}
                  >
                    <ShieldCheck size={18} />
                    <span>{isEn ? 'Verified by Doctors & Physicians ✓' : 'डॉक्टरों व विशेषज्ञों द्वारा सत्यापित ✓'}</span>
                  </div>

                  {verifiedExercises.map((ex) => (
                    <div
                      key={ex.id}
                      style={{
                        background: '#FFFFFF',
                        borderRadius: '22px',
                        padding: '16px',
                        border: '2px solid rgba(21, 153, 87, 0.25)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '12px'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                        <h4 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--deep-navy)', margin: 0 }}>
                          {isEn ? ex.titleEn : ex.titleHi}
                        </h4>
                        <span
                          style={{
                            fontSize: '13px',
                            fontWeight: 800,
                            color: 'var(--primary-blue)',
                            background: 'var(--powder-blue-light)',
                            padding: '4px 10px',
                            borderRadius: '10px'
                          }}
                        >
                          {isEn ? ex.durationEn : ex.durationHi}
                        </span>
                      </div>

                      {/* Visual Demonstration Stage */}
                      <div
                        style={{
                          width: '100%',
                          height: '195px',
                          borderRadius: '18px',
                          overflow: 'hidden',
                          background: ex.imgBg || '#FFFFFF',
                          border: '1.5px solid var(--powder-blue)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        {ex.customSvg ? (
                          <svg viewBox="0 0 320 200" width="100%" height="100%" role="img" aria-label="Butterfly Pose Demonstration">
                            <rect width="320" height="200" fill="#FFF8FA" />
                            <ellipse cx="160" cy="170" rx="110" ry="18" fill="#CFE7FF" opacity="0.7" />
                            {/* Supportive Mat */}
                            <rect x="65" y="158" width="190" height="14" rx="7" fill="#F06292" opacity="0.28" />
                            {/* Woman Seated Upright in Butterfly Pose */}
                            <circle cx="160" cy="48" r="18" fill="#F4C7A3" />
                            <path d="M142 46 C142 28 178 28 178 46 C174 36 146 36 142 46 Z" fill="#232B38" />
                            <circle cx="160" cy="46" r="2" fill="#DC2626" />
                            {/* Torso / Kurta */}
                            <path d="M140 72 C140 66 180 66 180 72 L188 128 C188 138 132 138 132 128 Z" fill="#2576C8" />
                            {/* Gentle Pregnancy Bump Highlight */}
                            <ellipse cx="160" cy="112" rx="20" ry="16" fill="#60A5FA" opacity="0.45" />
                            {/* Butterfly Legs (Knees Out, Feet Together) */}
                            <path d="M136 130 Q92 132 112 156 Q132 164 156 154" fill="none" stroke="#F06292" strokeWidth="14" strokeLinecap="round" />
                            <path d="M184 130 Q228 132 208 156 Q188 164 164 154" fill="none" stroke="#F06292" strokeWidth="14" strokeLinecap="round" />
                            {/* Hands Resting Gently on Ankles */}
                            <path d="M144 82 Q132 118 150 148" fill="none" stroke="#F4C7A3" strokeWidth="8" strokeLinecap="round" />
                            <path d="M176 82 Q188 118 170 148" fill="none" stroke="#F4C7A3" strokeWidth="8" strokeLinecap="round" />
                            {/* Motion Arrows for Butterfly Knees */}
                            <path d="M84 120 L84 144 M78 126 L84 120 L90 126 M78 138 L84 144 L90 138" fill="none" stroke="#159957" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M236 120 L236 144 M230 126 L236 120 L242 126 M230 138 L236 144 L242 138" fill="none" stroke="#159957" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        ) : (
                          <img
                            src={ex.image}
                            alt={isEn ? ex.titleEn : ex.titleHi}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: ex.imgFit || 'contain',
                              objectPosition: 'center center',
                              display: 'block'
                            }}
                          />
                        )}
                      </div>

                      <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--color-success)' }}>
                        ✓ {isEn ? ex.benefitEn : ex.benefitHi}
                      </div>

                      {/* Numbered Simple Steps */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {(isEn ? ex.stepsEn : ex.stepsHi).map((stepText, idx) => (
                          <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                            <span
                              style={{
                                width: '24px',
                                height: '24px',
                                borderRadius: '50%',
                                background: 'var(--primary-blue)',
                                color: '#FFFFFF',
                                fontSize: '13px',
                                fontWeight: 800,
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                                marginTop: '1px'
                              }}
                            >
                              {idx + 1}
                            </span>
                            <span style={{ fontSize: '15.5px', fontWeight: 600, color: 'var(--deep-navy)', lineHeight: 1.35 }}>
                              {stepText}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}

                  {/* Safety Caution Note */}
                  <div
                    style={{
                      background: 'var(--color-warning-bg)',
                      borderRadius: '16px',
                      padding: '12px 14px',
                      fontSize: '14.5px',
                      fontWeight: 700,
                      color: 'var(--color-warning)'
                    }}
                  >
                    ⚠️ {isEn
                      ? 'Stop immediately if you feel dizziness, pain, or breathlessness.'
                      : 'चक्कर, दर्द या सांस फूलने पर व्यायाम तुरंत रोक दें और आराम करें।'}
                  </div>
                </div>
              )}

              {/* Standard Action Buttons */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', borderTop: '1px solid rgba(37, 118, 200, 0.12)', paddingTop: '12px' }}>
                <button
                  type="button"
                  onClick={() => speakText(isEn ? activeResponse.spokenEn : activeResponse.spokenHi, { force: true })}
                  className="btn-listen"
                  style={{ fontSize: '14px', padding: '8px 14px', minHeight: '42px' }}
                >
                  <RotateCcw size={15} />
                  <span>{t.app.replay}</span>
                </button>

                {activeResponse.actionType === 'checkup' && (
                  <button
                    type="button"
                    onClick={() => {
                      setActionDone(true);
                      showFeedback(isEn ? 'Reminder saved for 5 November' : '5 नवंबर का रिमाइंडर सेव हो गया');
                      speakText(isEn ? 'Checkup reminder saved for 5 November.' : '5 नवंबर का चेकअप रिमाइंडर सेव हो गया है।', { force: true });
                    }}
                    className="btn-secondary"
                    style={{ width: 'auto', minHeight: '42px', padding: '8px 14px', fontSize: '14px' }}
                  >
                    {actionDone ? <CheckCircle2 size={15} color="var(--color-success)" /> : <Bell size={15} />}
                    <span>{actionDone ? (isEn ? 'Saved' : 'सेव हो गया') : t.screen07.actionRemind}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => navigateTo(16)}
                  className="btn-secondary"
                  style={{ width: 'auto', minHeight: '42px', padding: '8px 14px', fontSize: '14px' }}
                >
                  <PhoneCall size={15} color="var(--primary-blue)" />
                  <span>{t.screen07.actionCallAsha}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Pending / Verified Remedy Requests Status Section */}
      {remedyRequests.length > 0 && (
        <div className="rural-card m-card-blue" style={{ margin: 0, padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
            <Stethoscope size={20} color="var(--primary-blue)" />
            <h3 style={{ fontSize: '16.5px', fontWeight: 800, color: 'var(--deep-navy)', margin: 0 }}>
              {isEn ? 'Doctor & ASHA Remedy Verifications' : 'डॉक्टर व आशा दीदी द्वारा नुस्खा जांच'}
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {remedyRequests.slice(0, 3).map((req) => {
              const isVerified = req.status === 'verified';
              const isAllowed = req.verdict === 'allowed';
              return (
                <div
                  key={req.id}
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '16px',
                    padding: '12px 14px',
                    borderLeft: `4px solid ${
                      !isVerified ? 'var(--color-warning)' : isAllowed ? 'var(--color-success)' : 'var(--color-error)'
                    }`
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '4px' }}>
                    <span style={{ fontSize: '15px', fontWeight: 800, color: 'var(--deep-navy)' }}>
                      "{isEn ? req.queryEn : req.queryHi}"
                    </span>
                    <span
                      style={{
                        padding: '3px 9px',
                        borderRadius: '10px',
                        fontSize: '12px',
                        fontWeight: 800,
                        whiteSpace: 'nowrap',
                        background: !isVerified
                          ? 'var(--color-warning-bg)'
                          : isAllowed
                          ? 'var(--color-success-bg)'
                          : 'var(--color-error-bg)',
                        color: !isVerified
                          ? 'var(--color-warning)'
                          : isAllowed
                          ? 'var(--color-success)'
                          : 'var(--color-error)'
                      }}
                    >
                      {!isVerified ? (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <Clock size={12} /> {isEn ? 'Pending' : 'जांच जारी'}
                        </span>
                      ) : isAllowed ? (
                        isEn ? 'Allowed ✓' : 'सुरक्षित ✓'
                      ) : (
                        isEn ? 'Not Allowed ✕' : 'मना है ✕'
                      )}
                    </span>
                  </div>

                  {isVerified ? (
                    <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-secondary)', lineHeight: 1.35 }}>
                      {isEn ? req.adviceEn : req.adviceHi}
                    </div>
                  ) : (
                    <div style={{ fontSize: '13.5px', fontWeight: 600, color: 'var(--text-secondary)' }}>
                      {isEn ? 'Sent to Dr. Priya Singh & Sunita ASHA Didi' : 'डॉ. प्रिया सिंह व सुनीता आशा दीदी को भेजा गया'}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Suggested Illustrated Action Chips */}
      <div style={{ marginTop: 'auto', paddingTop: '4px' }}>
        <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--text-secondary)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.4px' }}>
          {isEn ? 'Try Asking Mamta AI:' : 'ममता AI से पूछें:'}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
          <button
            type="button"
            onClick={() => handleSelectChip('papaya')}
            style={{
              padding: '12px',
              minHeight: '52px',
              borderRadius: '18px',
              background: '#FFFFFF',
              border: '1.5px solid var(--powder-blue)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
              textAlign: 'left'
            }}
          >
            <ShieldAlert size={19} color="var(--color-error)" style={{ flexShrink: 0 }} />
            <span style={{ fontSize: '13.5px', fontWeight: 800, color: 'var(--deep-navy)', lineHeight: 1.2 }}>
              {isEn ? 'Can I eat Papaya?' : 'क्या पपीता खाएं?'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectChip('exercise')}
            style={{
              padding: '12px',
              minHeight: '52px',
              borderRadius: '18px',
              background: '#EEFCF4',
              border: '1.5px solid var(--color-success)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
              textAlign: 'left'
            }}
          >
            <Activity size={19} color="var(--color-success)" style={{ flexShrink: 0 }} />
            <span style={{ fontSize: '13.5px', fontWeight: 800, color: 'var(--deep-navy)', lineHeight: 1.2 }}>
              {isEn ? 'Safe Exercises' : 'सुरक्षित व्यायाम'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectChip('newRemedy')}
            style={{
              padding: '12px',
              minHeight: '52px',
              borderRadius: '18px',
              background: '#FFFFFF',
              border: '1.5px solid var(--powder-blue)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
              textAlign: 'left'
            }}
          >
            <Stethoscope size={19} color="var(--primary-blue)" style={{ flexShrink: 0 }} />
            <span style={{ fontSize: '13.5px', fontWeight: 800, color: 'var(--deep-navy)', lineHeight: 1.2 }}>
              {isEn ? 'New Remedy Check' : 'नया नुस्खा जांचें'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectChip('checkup')}
            style={{
              padding: '12px',
              minHeight: '52px',
              borderRadius: '18px',
              background: '#FFFFFF',
              border: '1.5px solid var(--powder-blue)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
              textAlign: 'left'
            }}
          >
            <Calendar size={19} color="var(--warm-rose-dark)" style={{ flexShrink: 0 }} />
            <span style={{ fontSize: '13.5px', fontWeight: 800, color: 'var(--deep-navy)', lineHeight: 1.2 }}>
              {isEn ? 'Next Checkup?' : 'अगला चेकअप कब?'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
