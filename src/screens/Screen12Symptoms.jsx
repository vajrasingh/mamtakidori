import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  PhoneCall,
  CheckCircle2,
  ShieldAlert,
  Heart,
  Droplets,
  BatteryLow,
  Activity,
  AlertTriangle,
  Eye,
  Volume2,
  ChevronRight,
  Save
} from 'lucide-react';

export const Screen12Symptoms = () => {
  const {
    navigateTo,
    speakText,
    voiceCommandEnabled,
    loggedSymptoms,
    setLoggedSymptoms,
    showFeedback,
    language
  } = useApp();

  const isEn = language === 'en';
  const [selectedSymptoms, setSelectedSymptoms] = useState(loggedSymptoms || []);

  const routineSymptoms = [
    {
      id: 'nausea',
      icon: Droplets,
      emoji: '🤢',
      title: isEn ? 'Morning Nausea' : 'सुबह जी मिचलाना',
      shortTag: isEn ? 'Common' : 'सामान्य',
      explanation: isEn
        ? 'Very common in early pregnancy. Drink lemon water, eat small light meals, and do not stay hungry.'
        : 'शुरुआती महीनों में यह सामान्य है। थोड़ा-थोड़ा हल्का खाना खाएं और नींबू पानी पिएं।'
    },
    {
      id: 'weakness',
      icon: BatteryLow,
      emoji: '🥱',
      title: isEn ? 'Tiredness or Weakness' : 'थकान या कमजोरी',
      shortTag: isEn ? 'Common' : 'सामान्य',
      explanation: isEn
        ? 'Rest well and take your daily red iron tablet after lunch with water. Eat greens, dal, and jaggery.'
        : 'पर्याप्त आराम करें। दोपहर भोजन के बाद 1 लाल आयरन गोली पानी से लें और हरी सब्ज़ी, गुड़-चना खाएं।'
    },
    {
      id: 'backache',
      icon: Heart,
      emoji: '💆‍♀️',
      title: isEn ? 'Mild Back or Leg Ache' : 'हल्का कमर या पैर दर्द',
      shortTag: isEn ? 'Common' : 'सामान्य',
      explanation: isEn
        ? 'Avoid standing for long hours or lifting heavy buckets. Rest on your left side with a pillow.'
        : 'देर तक खड़ी न रहें और भारी सामान न उठाएं। तकिए के सहारे बाईं करवट आराम करें।'
    }
  ];

  const warningSigns = [
    {
      id: 'bleeding',
      icon: ShieldAlert,
      emoji: '🩸',
      title: isEn ? 'Any Bleeding' : 'खून आना (रक्तस्राव)',
      shortTag: isEn ? 'Urgent Danger' : 'तुरंत खतरा',
      explanation: isEn
        ? 'Bleeding during pregnancy is an emergency. Call 108 Ambulance or go to the hospital right away.'
        : 'गर्भावस्था में खून आना गंभीर खतरा है। बिना देर किए तुरंत 108 एम्बुलेंस बुलाएं या अस्पताल जाएं।'
    },
    {
      id: 'stomach_pain',
      icon: AlertTriangle,
      emoji: '😣',
      title: isEn ? 'Severe Stomach Pain' : 'पेट में तेज दर्द',
      shortTag: isEn ? 'Urgent Danger' : 'तुरंत खतरा',
      explanation: isEn
        ? 'Strong, continuous belly pain needs a doctor immediately. Call 108 or your ASHA Didi now.'
        : 'पेट में लगातार तेज दर्द होने पर तुरंत डॉक्टर को दिखाएं। अभी 108 या आशा दीदी को कॉल करें।'
    },
    {
      id: 'headache_vision',
      icon: Eye,
      emoji: '🤕',
      title: isEn ? 'Severe Headache or Blurry Vision' : 'तेज सिरदर्द या धुंधला दिखना',
      shortTag: isEn ? 'Urgent Danger' : 'तुरंत खतरा',
      explanation: isEn
        ? 'This can mean high blood pressure. Get checked at the health centre immediately.'
        : 'यह हाई ब्लड प्रेशर का संकेत हो सकता है। तुरंत स्वास्थ्य केंद्र जाकर जांच कराएं।'
    },
    {
      id: 'swelling',
      icon: Activity,
      emoji: '🦶',
      title: isEn ? 'Sudden Face or Hand Swelling' : 'चेहरे या हाथों में अचानक सूजन',
      shortTag: isEn ? 'Urgent Danger' : 'तुरंत खतरा',
      explanation: isEn
        ? 'Sudden swelling needs urgent BP and urine check by a doctor or ASHA worker.'
        : 'चेहरे या हाथ में अचानक सूजन आने पर तुरंत बीपी जांच करवाएं और डॉक्टर से मिलें।'
    }
  ];

  const hasEmergency = selectedSymptoms.some(id => warningSigns.some(w => w.id === id));

  const handleToggle = (item, isWarning) => {
    const exists = selectedSymptoms.includes(item.id);
    const updated = exists
      ? selectedSymptoms.filter(id => id !== item.id)
      : [...selectedSymptoms, item.id];

    setSelectedSymptoms(updated);

    if (!exists) {
      if (isWarning) {
        showFeedback(
          isEn ? 'Warning sign selected — please seek urgent help' : 'खतरे का संकेत चुना गया — तुरंत मदद लें',
          'warning'
        );
      }
      speakText(item.explanation);
    }
  };

  const handleSave = () => {
    setLoggedSymptoms(selectedSymptoms);
    showFeedback(
      isEn ? 'Symptoms saved on your phone' : 'आपके लक्षण फ़ोन में सुरक्षित सहेजे गए'
    );
    speakText(
      isEn
        ? 'Your symptoms have been saved safely.'
        : 'आपके लक्षण सुरक्षित सहेज लिए गए हैं।'
    );
    navigateTo(6);
  };

  const renderCard = (item, isWarning) => {
    const isSelected = selectedSymptoms.includes(item.id);
    const IconComponent = item.icon;

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => handleToggle(item, isWarning)}
        style={{
          width: '100%',
          borderRadius: '24px',
          padding: '18px',
          background: isSelected
            ? (isWarning ? 'var(--color-error-bg)' : '#F0F7FD')
            : '#FFFFFF',
          border: isSelected
            ? `2.5px solid ${isWarning ? 'var(--color-error)' : 'var(--primary-blue)'}`
            : `1.5px solid ${isWarning ? 'rgba(180, 35, 44, 0.25)' : 'rgba(65, 111, 152, 0.16)'}`,
          boxShadow: '0 4px 16px rgba(19, 43, 66, 0.05)',
          textAlign: 'left',
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          transition: 'all 0.2s ease'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', minWidth: 0 }}>
            {/* Clear Visual Badge */}
            <div
              style={{
                width: '54px',
                height: '54px',
                borderRadius: '18px',
                background: isWarning ? 'var(--color-error-bg)' : 'var(--powder-blue-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '28px',
                flexShrink: 0
              }}
            >
              {item.emoji}
            </div>

            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontSize: '18.5px',
                  fontWeight: 800,
                  color: isWarning ? 'var(--color-error)' : 'var(--deep-navy)',
                  lineHeight: 1.25
                }}
              >
                {item.title}
              </div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  fontSize: '14px',
                  fontWeight: 700,
                  color: isWarning ? 'var(--color-error)' : 'var(--color-success)',
                  marginTop: '3px'
                }}
              >
                <IconComponent size={15} />
                <span>{item.shortTag}</span>
              </div>
            </div>
          </div>

          <div
            style={{
              width: '30px',
              height: '30px',
              borderRadius: '50%',
              background: isSelected ? (isWarning ? 'var(--color-error)' : 'var(--primary-blue)') : '#FFFFFF',
              border: isSelected ? 'none' : '2px solid #A9BACB',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            {isSelected && <CheckCircle2 size={20} />}
          </div>
        </div>

        {/* Simple Plain-Language Explanation when tapped */}
        {isSelected && (
          <div
            style={{
              width: '100%',
              background: '#FFFFFF',
              borderRadius: '16px',
              padding: '14px 16px',
              fontSize: '16.5px',
              fontWeight: 600,
              color: 'var(--deep-navy)',
              lineHeight: 1.45,
              borderLeft: `4px solid ${isWarning ? 'var(--color-error)' : 'var(--primary-blue)'}`
            }}
          >
            {item.explanation}
          </div>
        )}
      </button>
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
      {/* Header with Friendly Rural Clinic Visual */}
      <div
        className="rural-card"
        style={{
          margin: 0,
          padding: '16px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: '14px'
        }}
      >
        <div
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '20px',
            overflow: 'hidden',
            flexShrink: 0,
            background: '#FFFFFF',
            padding: '6px 4px 0',
            border: '1.5px solid var(--powder-blue)',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center'
          }}
        >
          <img
            src="/assets/doctor_prenatal_clinic.jpg"
            alt="Health Check"
            style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center bottom' }}
          />
        </div>
        <div style={{ textAlign: 'left' }}>
          <h1 className="rural-heading">
            {isEn ? 'Health & Symptoms' : 'स्वास्थ्य व लक्षण जांच'}
          </h1>
          <p className="rural-body" style={{ fontSize: '16.5px', marginTop: '2px' }}>
            {isEn ? 'Tap how you feel today' : 'आज कैसा लग रहा है, चुनें'}
          </p>
        </div>
      </div>

      {/* Urgent Medical Escalation Banner (Appears immediately if any Warning Sign is selected) */}
      {hasEmergency && (
        <div
          role="alert"
          style={{
            background: 'var(--color-error-bg)',
            border: '2.5px solid var(--color-error)',
            borderRadius: '26px',
            padding: '20px',
            animation: 'fadeIn 0.2s ease-out'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <ShieldAlert size={28} color="var(--color-error)" />
            <h2 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--color-error)', margin: 0 }}>
              {isEn ? 'Get Urgent Medical Help' : 'तुरंत डॉक्टर की मदद लें'}
            </h2>
          </div>

          <p style={{ fontSize: '17px', fontWeight: 700, color: 'var(--deep-navy)', lineHeight: 1.45, margin: '0 0 16px' }}>
            {isEn
              ? 'This is a warning sign. Do not wait at home — call 108 Ambulance or ASHA Didi now.'
              : 'यह खतरे का संकेत है। घर पर इंतज़ार न करें — अभी 108 एम्बुलेंस या आशा दीदी को कॉल करें।'}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <a
              href="tel:108"
              className="btn-primary"
              style={{
                background: 'var(--color-error)',
                minHeight: '56px',
                borderRadius: '20px',
                fontSize: '18.5px',
                textDecoration: 'none'
              }}
            >
              <PhoneCall size={22} />
              <span>{isEn ? 'Call 108 Ambulance (Free)' : '108 एम्बुलेंस कॉल करें (मुफ़्त)'}</span>
            </a>

            <button
              type="button"
              onClick={() => navigateTo(16)}
              className="btn-secondary"
              style={{ minHeight: '52px', borderRadius: '20px', fontSize: '17.5px', background: '#FFFFFF' }}
            >
              <PhoneCall size={20} color="var(--primary-blue)" />
              <span>{isEn ? 'Call ASHA Didi' : 'आशा दीदी को कॉल करें'}</span>
            </button>
          </div>
        </div>
      )}

      {/* SECTION 1: Routine Symptoms */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', paddingLeft: '4px' }}>
          <Heart size={20} color="var(--color-success)" />
          <h2 className="rural-subheading" style={{ fontSize: '19px', color: 'var(--color-success)' }}>
            {isEn ? 'Routine Symptoms (Common)' : 'सामान्य लक्षण (घबराएं नहीं)'}
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {routineSymptoms.map(item => renderCard(item, false))}
        </div>
      </div>

      {/* SECTION 2: Warning Signs */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', paddingLeft: '4px' }}>
          <ShieldAlert size={20} color="var(--color-error)" />
          <h2 className="rural-subheading" style={{ fontSize: '19px', color: 'var(--color-error)' }}>
            {isEn ? 'Warning Signs (Act Fast)' : 'खतरे के संकेत (तुरंत जांच कराएं)'}
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {warningSigns.map(item => renderCard(item, true))}
        </div>
      </div>

      {/* Optional Voice Record Prompt (only when voice command is enabled) */}
      {voiceCommandEnabled && (
        <button
          type="button"
          onClick={() => navigateTo(10)}
          style={{
            background: '#FFFFFF',
            borderRadius: '22px',
            padding: '16px 18px',
            border: '2px dashed var(--primary-blue)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer',
            minHeight: '56px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Volume2 size={22} color="var(--primary-blue)" />
            <span style={{ fontSize: '17px', fontWeight: 800, color: 'var(--deep-navy)' }}>
              {isEn ? 'Speak another symptom' : 'कुछ और बोलकर बताएं'}
            </span>
          </div>
          <ChevronRight size={20} color="var(--primary-blue)" />
        </button>
      )}

      {/* Single Primary Save Action */}
      <button
        type="button"
        onClick={handleSave}
        className="btn-primary"
        style={{ minHeight: '58px', borderRadius: '22px', fontSize: '19px', marginTop: '4px' }}
      >
        <Save size={22} />
        <span>
          {selectedSymptoms.length > 0
            ? (isEn ? `Save (${selectedSymptoms.length} Selected)` : `सहेजें (${selectedSymptoms.length} चुने गए)`)
            : (isEn ? 'Save & Go Home' : 'सहेजें और होम जाएं')}
        </span>
      </button>
    </div>
  );
};
