import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../data/translations';
import { speechService } from '../services/speechService';
import { SCREEN_NARRATIONS } from '../data/screenNarrations';

export const AVAILABLE_LANGUAGES = [
  { code: 'hi', name: 'हिन्दी', region: 'उत्तर भारत', script: 'Hindi', preview: 'नमस्ते! मैं ममता हूँ।' },
  { code: 'en', name: 'English', region: 'National / Standard', script: 'English', preview: 'Hello! I am Mamta.' },
  { code: 'braj', name: 'ब्रजभाषा', region: 'ब्रज क्षेत्र / पश्चिमी उप्र (मथुरा-आगरा)', script: 'Braj Bhasha', preview: 'राधे-राधे! हम ममता हैं।' },
  { code: 'bho', name: 'भोजपुरी', region: 'बिहार व पूर्वी उप्र', script: 'Bhojpuri', preview: 'प्रणाम! हम ममता हईं।' },
  { code: 'mai', name: 'मैथिली', region: 'मिथिलांचल / बिहार', script: 'Maithili', preview: 'प्रणाम! हम ममता छी।' },
  { code: 'raj', name: 'राजस्थानी', region: 'राजस्थान / मारवाड़', script: 'Rajasthani', preview: 'खम्मा घणी! म्हें ममता हूँ।' },
  { code: 'bn', name: 'বাংলা', region: 'পশ্চিমবঙ্গ / ত্রিপুরা', script: 'Bengali', preview: 'নমস্কার! আমি মমতা।' },
  { code: 'mr', name: 'मराठी', region: 'महाराष्ट्र', script: 'Marathi', preview: 'नमस्कार! मी ममता आहे.' }
];

const AppContext = createContext(null);

const STORAGE_KEY = 'mamta_ki_dori_local_state_v1';

const loadLocalState = () => {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};

export const AppProvider = ({ children }) => {
  const savedLocal = React.useMemo(() => loadLocalState(), []);

  const [language, setLanguage] = useState(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const l = params.get('lang');
      if (l && AVAILABLE_LANGUAGES.some(lang => lang.code === l)) {
        return l;
      }
    }
    return savedLocal.language || 'hi';
  });
  const [isLangModalOpen, setIsLangModalOpen] = useState(false);
  const [currentScreen, setCurrentScreen] = useState(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const sParam = params.get('screen');
      const hashParam = window.location.hash.replace('#screen=', '');
      const s = parseInt(sParam || hashParam, 10);
      if (s >= 1 && s <= 23) return s;
    }
    return 1;
  });
  const [screenHistory, setScreenHistory] = useState([1]);
  const [role, setRole] = useState(savedLocal.role || 'mother'); // 'mother', 'mil', 'asha'
  const [careStage, setCareStage] = useState(savedLocal.careStage || 'pregnant'); // 'pregnant' | 'delivered' | 'childcare'
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isJumperOpen, setIsJumperOpen] = useState(false);

  // Offline & Syncing State (for low-connectivity rural Android devices)
  const [isOnline, setIsOnline] = useState(() => (typeof navigator !== 'undefined' ? navigator.onLine : true));
  const [syncStatus, setSyncStatus] = useState(() => (typeof navigator !== 'undefined' && !navigator.onLine ? 'offline' : 'saved')); // 'saved' | 'syncing' | 'offline'

  // Global Action Feedback Toast
  const [actionFeedback, setActionFeedback] = useState(null);
  const feedbackTimerRef = React.useRef(null);

  const showFeedback = (message, type = 'success') => {
    if (!message) return;
    setActionFeedback({ message, type, id: Date.now() });
    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    feedbackTimerRef.current = setTimeout(() => {
      setActionFeedback(null);
    }, 2800);
  };

  // Explicit Consent Modal before Sharing Personal Health Information
  const [shareConsentRequest, setShareConsentRequest] = useState(null);

  const requestShareWithConsent = ({ itemLabelHi, itemLabelEn, recipientHi, recipientEn, onConfirm }) => {
    setShareConsentRequest({
      itemLabelHi,
      itemLabelEn,
      recipientHi: recipientHi || 'आशा दीदी / डॉक्टर',
      recipientEn: recipientEn || 'ASHA Didi / Doctor',
      onConfirm
    });
  };

  const closeShareConsent = () => setShareConsentRequest(null);

  // Logged Symptoms persisted locally
  const [loggedSymptoms, setLoggedSymptoms] = useState(savedLocal.loggedSymptoms || []);

  // Two-way Mother <-> ASHA Voice Notes (persisted locally for offline rural support)
  const [ashaVoiceNotes, setAshaVoiceNotes] = useState(
    savedLocal.ashaVoiceNotes || [
      {
        id: 101,
        motherNameHi: 'रानी देवी',
        motherNameEn: 'Rani Devi',
        villageHi: 'ग्राम रामपुर',
        villageEn: 'Rampur Village',
        createdAtHi: 'आज, 10:15 AM',
        createdAtEn: 'Today, 10:15 AM',
        durationSec: 7,
        transcriptHi: 'सुनीता दीदी, मुझे कल से हल्की कमजोरी लग रही है। क्या आज जांच के लिए आऊं?',
        transcriptEn: 'Sunita Didi, I have felt mild weakness since yesterday. Should I come for a checkup today?',
        status: 'pending',
        unreadByAsha: true,
        unreadByMother: false,
        reply: null
      }
    ]
  );

  // Live notification banner when ASHA replies to Mother's voice note or Doctor/ASHA verifies a remedy
  const [motherNotificationDismissed, setMotherNotificationDismissed] = useState(false);

  // Doctor + ASHA Remedy Verification Requests (submitted via Mamta AI)
  const [remedyRequests, setRemedyRequests] = useState(savedLocal.remedyRequests || []);

  const submitRemedyForVerification = ({ queryHi, queryEn, aiNoteHi = '', aiNoteEn = '' }) => {
    const newReq = {
      id: Date.now(),
      motherNameHi: userProfile.name || 'रानी देवी',
      motherNameEn: 'Rani Devi',
      villageHi: 'ग्राम रामपुर',
      villageEn: 'Rampur Village',
      queryHi,
      queryEn: queryEn || queryHi,
      aiNoteHi,
      aiNoteEn,
      status: 'pending', // 'pending' | 'verified'
      verdict: null, // 'allowed' | 'not_allowed'
      adviceHi: '',
      adviceEn: '',
      reviewerHi: 'डॉ. प्रिया सिंह व सुनीता आशा दीदी',
      reviewerEn: 'Dr. Priya Singh & Sunita ASHA Didi',
      unreadByAsha: true,
      unreadByMother: false,
      createdAtHi: 'अभी भेजा गया',
      createdAtEn: 'Just now'
    };
    setRemedyRequests(prev => [newReq, ...prev]);
    return newReq;
  };

  const resolveRemedyVerification = (reqId, { allowed, adviceHi, adviceEn }) => {
    setRemedyRequests(prev =>
      prev.map(req =>
        req.id === reqId
          ? {
              ...req,
              status: 'verified',
              verdict: allowed ? 'allowed' : 'not_allowed',
              adviceHi:
                adviceHi ||
                (allowed
                  ? 'डॉ. प्रिया सिंह व सुनीता दीदी द्वारा सत्यापित: सीमित मात्रा में यह सुरक्षित है।'
                  : 'डॉ. प्रिया सिंह व सुनीता दीदी द्वारा सत्यापित: गर्भावस्था में इसका सेवन सुरक्षित नहीं है, कृपया इससे बचें।'),
              adviceEn:
                adviceEn ||
                (allowed
                  ? 'Verified by Dr. Priya Singh & Sunita Didi: This is safe in moderation.'
                  : 'Verified by Dr. Priya Singh & Sunita Didi: Not allowed during pregnancy. Please avoid it.'),
              unreadByAsha: false,
              unreadByMother: true,
              verifiedAtHi: 'अभी सत्यापित हुआ',
              verifiedAtEn: 'Verified just now'
            }
          : req
      )
    );
    setMotherNotificationDismissed(false);
  };

  const markMotherRemedyUpdatesRead = () => {
    setRemedyRequests(prev => prev.map(r => ({ ...r, unreadByMother: false })));
    setMotherNotificationDismissed(true);
  };

  const sendVoiceNoteToAsha = ({ transcriptHi, transcriptEn, durationSec = 6, audioUrl = null }) => {
    const newNote = {
      id: Date.now(),
      motherNameHi: userProfile.name || 'रानी देवी',
      motherNameEn: 'Rani Devi',
      villageHi: 'ग्राम रामपुर',
      villageEn: 'Rampur Village',
      createdAtHi: 'अभी भेजा गया',
      createdAtEn: 'Just now',
      durationSec,
      transcriptHi,
      transcriptEn,
      audioUrl,
      status: 'pending',
      unreadByAsha: true,
      unreadByMother: false,
      reply: null
    };
    setAshaVoiceNotes(prev => [newNote, ...prev]);
    return newNote;
  };

  const replyToVoiceNote = (noteId, { textHi, textEn, durationSec = 6, audioUrl = null }) => {
    setAshaVoiceNotes(prev =>
      prev.map(note =>
        note.id === noteId
          ? {
              ...note,
              status: 'replied',
              unreadByAsha: false,
              unreadByMother: true,
              reply: {
                textHi,
                textEn,
                durationSec,
                audioUrl,
                repliedAtHi: 'अभी जवाब आया',
                repliedAtEn: 'Replied just now'
              }
            }
          : note
      )
    );
    setMotherNotificationDismissed(false);
  };

  const markMotherRepliesRead = () => {
    setAshaVoiceNotes(prev => prev.map(n => ({ ...n, unreadByMother: false })));
    setMotherNotificationDismissed(true);
  };

  const unreadAshaCount =
    ashaVoiceNotes.filter(n => n.unreadByAsha).length +
    remedyRequests.filter(r => r.unreadByAsha).length;
  const unreadMotherCount =
    ashaVoiceNotes.filter(n => n.unreadByMother).length +
    remedyRequests.filter(r => r.unreadByMother).length;

  // Voice Speech States
  const [voiceCommandEnabled, setVoiceCommandEnabled] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speechTranscript, setSpeechTranscript] = useState('');
  const [currentSpokenText, setCurrentSpokenText] = useState('');

  // Dedicated voice-interaction screens where voice works even when global voice command is off
  const VOICE_FLOW_SCREENS = [7, 10];

  const updateVoiceCommandEnabled = (enabled) => {
    setVoiceCommandEnabled(enabled);
    if (!enabled) {
      speechService.stopSpeaking();
      speechService.stopListening();
      setIsSpeaking(false);
      setIsListening(false);
      setCurrentSpokenText('');
    }
  };

  const toggleVoiceCommand = () => {
    updateVoiceCommandEnabled(!voiceCommandEnabled);
  };

  // User Profile & Medical Context
  const [userProfile, setUserProfile] = useState(savedLocal.userProfile || {
    name: 'रानी देवी',
    week: 12,
    stage: '12वां सप्ताह (तिमाही 1)',
    dueDate: '5 नवंबर 2026',
    ashaName: 'सुनीता देवी',
    ashaPhone: '+91 98765 43210',
    doctorName: 'डॉ. प्रिया सिंह (CHC)',
    doctorPhone: '+91 94123 56789'
  });

  // Consent & Privacy Permissions
  const [consent, setConsent] = useState(savedLocal.consent || {
    essential: true,
    familySharing: true,
    ashaSharing: true,
    discreetNotifications: true,
    sharedPinEnabled: false
  });

  // Reminders
  const [reminders, setReminders] = useState(savedLocal.reminders || [
    { id: 1, title: 'सुबह की आयरन की गोली', time: '09:00 AM', active: true, category: 'medicine' },
    { id: 2, title: 'पीएचसी में अगला चेकअप (ANC 1)', time: '5 Nov 2026, 10:00 AM', active: true, category: 'hospital' },
    { id: 3, title: 'सुनीता दीदी से घर पर भेंट', time: 'गुरुवार, 02:00 PM', active: true, category: 'asha' }
  ]);

  // Health Records
  const [healthRecords, setHealthRecords] = useState(savedLocal.healthRecords || [
    {
      id: 1,
      type: 'prescription',
      title: 'आयरन-फोलिक एसिड दवा पर्ची',
      titleEn: 'Iron & Folic Acid Prescription',
      date: '15 अक्टूबर 2026',
      dateEn: '15 October 2026',
      doctor: 'डॉ. प्रिया सिंह (PHC)',
      doctorEn: 'Dr. Priya Singh (PHC)',
      status: 'सत्यापित (Verified)',
      statusEn: 'Verified',
      imageUrl: '/assets/doctor_prenatal_clinic.jpg'
    },
    {
      id: 2,
      type: 'ultrasound',
      title: 'प्रथम तिमाही डेटिंग सोनोग्राफी',
      titleEn: '1st Trimester Dating Ultrasound',
      date: '10 अक्टूबर 2026',
      dateEn: '10 October 2026',
      doctor: 'जिला अस्पताल रेडियोलॉजी',
      doctorEn: 'District Hospital Radiology',
      status: 'समीक्षित (Reviewed)',
      statusEn: 'Reviewed',
      imageUrl: '/assets/doctor_prenatal_clinic.jpg'
    },
    {
      id: 3,
      type: 'lab_report',
      title: 'हीमोग्लोबिन व रक्त जांच (11.2 g/dL)',
      titleEn: 'Hemoglobin Blood Test (11.2 g/dL)',
      date: '20 अक्टूबर 2026',
      dateEn: '20 October 2026',
      doctor: 'रामपुर पीएचसी पैथोलॉजी लैब',
      doctorEn: 'Rampur PHC Pathology Lab',
      status: 'सामान्य (Normal)',
      statusEn: 'Normal (Safe)',
      imageUrl: '/assets/doctor_prenatal_clinic.jpg'
    }
  ]);

  // Resilient translation resolver (falls back to Hindi if specific regional key missing)
  const currentTranslation = translations[language] || translations.hi;
  const fallbackTranslation = translations.hi;

  const t = new Proxy(currentTranslation, {
    get(target, prop) {
      if (prop in target) return target[prop];
      return fallbackTranslation[prop] || {};
    }
  });

  // Language changer with voice preview
  const changeLanguage = (langCode) => {
    speechService.stopSpeaking();
    setLanguage(langCode);
    document.body.className = `lang-${langCode} notranslate`;
    setIsLangModalOpen(false);

    const langObj = AVAILABLE_LANGUAGES.find(l => l.code === langCode);
    if (voiceCommandEnabled && langObj && langObj.preview) {
      setTimeout(() => {
        speechService.speak(langObj.preview, langCode, {
          onStart: () => setIsSpeaking(true),
          onEnd: () => setIsSpeaking(false)
        });
      }, 300);
    }
  };

  const toggleLanguage = () => {
    setIsLangModalOpen(true);
  };

  // Screen Navigation with history tracking
  const navigateTo = (screenNum) => {
    speechService.stopSpeaking();
    speechService.stopListening();
    setIsSpeaking(false);
    setIsListening(false);
    setScreenHistory(prev => [...prev, screenNum]);
    setCurrentScreen(screenNum);

    if (typeof window !== 'undefined' && window.history && window.history.replaceState) {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set('screen', screenNum);
        window.history.replaceState({}, '', url.toString());
      } catch (e) {
        // fallback
      }
    }
  };

  const goBack = () => {
    speechService.stopSpeaking();
    speechService.stopListening();
    setIsSpeaking(false);
    setIsListening(false);
    if (screenHistory.length > 1) {
      const newHistory = [...screenHistory];
      newHistory.pop();
      setScreenHistory(newHistory);
      setCurrentScreen(newHistory[newHistory.length - 1]);
    } else {
      setCurrentScreen(6); // Default back to Home
    }
  };

  // Text-To-Speech helper (only speaks when voice command is enabled, inside dedicated voice flows, or explicitly forced)
  const speakText = (text, options = {}) => {
    if (!text) return;
    const { force = false } = options;
    if (!force && !voiceCommandEnabled && !VOICE_FLOW_SCREENS.includes(currentScreen)) {
      return;
    }
    setCurrentSpokenText(text);
    setIsSpeaking(true);

    speechService.speak(text, language, {
      onStart: () => setIsSpeaking(true),
      onEnd: () => {
        setIsSpeaking(false);
        setCurrentSpokenText('');
      }
    });
  };

  // Stop speaking
  const stopAudio = () => {
    speechService.stopSpeaking();
    setIsSpeaking(false);
    setCurrentSpokenText('');
  };

  // Replay speech
  const replayAudio = () => {
    if (currentSpokenText) {
      speakText(currentSpokenText);
    }
  };

  // Persist important maternal data locally for offline & low-internet support
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const payload = {
        language,
        role,
        careStage,
        userProfile,
        consent,
        reminders,
        healthRecords,
        loggedSymptoms,
        ashaVoiceNotes: ashaVoiceNotes.map(({ audioUrl: _a, reply, ...rest }) => ({
          ...rest,
          reply: reply ? { ...reply, audioUrl: null } : null
        })),
        remedyRequests
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      if (isOnline) {
        setSyncStatus('syncing');
        const t = setTimeout(() => setSyncStatus('saved'), 450);
        return () => clearTimeout(t);
      } else {
        setSyncStatus('offline');
      }
    } catch {
      // Ignore storage quota errors on low-end devices
    }
  }, [language, role, careStage, userProfile, consent, reminders, healthRecords, loggedSymptoms, ashaVoiceNotes, remedyRequests, isOnline]);

  // Monitor network connectivity for clear offline / syncing state
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleOnline = () => {
      setIsOnline(true);
      setSyncStatus('syncing');
      setTimeout(() => setSyncStatus('saved'), 900);
    };
    const handleOffline = () => {
      setIsOnline(false);
      setSyncStatus('offline');
    };
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      speechService.stopSpeaking();
      speechService.stopListening();
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    };
  }, []);

  // Expose window.__navigateTo for automation and handle popstate
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.__navigateTo = (num) => navigateTo(num);
      window.__setLanguage = (langCode) => changeLanguage(langCode);

      const handlePopState = () => {
        const params = new URLSearchParams(window.location.search);
        const s = parseInt(params.get('screen') || window.location.hash.replace('#screen=', ''), 10);
        if (s >= 1 && s <= 23) {
          setCurrentScreen(s);
        }
      };

      window.addEventListener('popstate', handlePopState);
      window.addEventListener('hashchange', handlePopState);
      return () => {
        window.removeEventListener('popstate', handlePopState);
        window.removeEventListener('hashchange', handlePopState);
      };
    }
  }, []);

  // Automatic Screen Content Narration: only speaks when the user opted into voice commands
  useEffect(() => {
    if (!voiceCommandEnabled) return;

    // Avoid speaking on splash screen (screen 1)
    if (currentScreen === 1) return;

    // Skip narration if nospeech parameter is present in URL
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('nospeech') === '1') return;
    }

    const narration = SCREEN_NARRATIONS[currentScreen];
    if (narration) {
      const textToSpeak = narration[language] || narration.hi || narration.en;
      if (textToSpeak) {
        // Smooth 400ms delay to let the screen transition settle
        const timer = setTimeout(() => {
          speakText(textToSpeak);
        }, 400);
        return () => clearTimeout(timer);
      }
    }
  }, [currentScreen, language, voiceCommandEnabled]);

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        changeLanguage,
        toggleLanguage,
        isLangModalOpen,
        setIsLangModalOpen,
        availableLanguages: AVAILABLE_LANGUAGES,
        t,
        currentScreen,
        setCurrentScreen,
        navigateTo,
        goBack,
        role,
        setRole,
        careStage,
        setCareStage,
        isOnline,
        syncStatus,
        actionFeedback,
        showFeedback,
        shareConsentRequest,
        requestShareWithConsent,
        closeShareConsent,
        loggedSymptoms,
        setLoggedSymptoms,
        ashaVoiceNotes,
        sendVoiceNoteToAsha,
        replyToVoiceNote,
        markMotherRepliesRead,
        remedyRequests,
        submitRemedyForVerification,
        resolveRemedyVerification,
        markMotherRemedyUpdatesRead,
        unreadAshaCount,
        unreadMotherCount,
        motherNotificationDismissed,
        setMotherNotificationDismissed,
        isFullscreen,
        setIsFullscreen,
        isJumperOpen,
        setIsJumperOpen,
        voiceCommandEnabled,
        setVoiceCommandEnabled: updateVoiceCommandEnabled,
        toggleVoiceCommand,
        isSpeaking,
        isListening,
        setIsListening,
        speechTranscript,
        setSpeechTranscript,
        currentSpokenText,
        speakText,
        stopAudio,
        replayAudio,
        userProfile,
        setUserProfile,
        consent,
        setConsent,
        reminders,
        setReminders,
        healthRecords,
        setHealthRecords
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
