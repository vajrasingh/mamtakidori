import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Bell,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Leaf,
  Stethoscope,
  Utensils,
  UserCheck,
  Activity,
  Droplet,
  Scale,
  ArrowRight
} from 'lucide-react';

export const Screen06Home = () => {
  const { careStage, navigateTo, speakText, showFeedback, language } = useApp();
  const [remindSaved, setRemindSaved] = useState(false);

  const isEn = language === 'en';

  const heroMeta = {
    pregnant: {
      greeting: isEn ? 'Namaste Rani' : 'नमस्ते रानी जी',
      title: isEn ? 'Week 12 • Trimester 1' : '12वां सप्ताह • पहली तिमाही',
      subtitle: isEn ? 'See baby growth & next steps' : 'शिशु का विकास और अगले कदम देखें',
      image: '/assets/maternal_joy_hero.jpg',
      targetScreen: 8
    },
    delivered: {
      greeting: isEn ? 'Namaste Rani' : 'नमस्ते रानी जी',
      title: isEn ? 'New Mother Care (0–12 Mo)' : 'नई माँ व शिशु (0–12 माह)',
      subtitle: isEn ? 'Baby journey, vaccines & care steps' : 'शिशु सफर, टीके और देखभाल के कदम',
      image: '/assets/mother_holding_newborn.jpg',
      targetScreen: 8
    },
    childcare: {
      greeting: isEn ? 'Namaste Rani' : 'नमस्ते रानी जी',
      title: isEn ? 'Child-Care (1–6 Years)' : 'शिशु देखभाल (1–6 वर्ष)',
      subtitle: isEn ? 'Vaccines, meals & school-age growth' : 'टीके, पौष्टिक आहार और विकास',
      image: '/assets/child_care_support.jpg',
      targetScreen: 8
    }
  }[careStage] || {
    greeting: isEn ? 'Namaste Rani' : 'नमस्ते रानी जी',
    title: isEn ? 'Week 12 • Trimester 1' : '12वां सप्ताह • पहली तिमाही',
    subtitle: isEn ? 'See baby growth & next steps' : 'शिशु का विकास और अगले कदम देखें',
    image: '/assets/maternal_joy_hero.jpg',
    targetScreen: 8
  };

  const handleRemindMe = (e) => {
    e.stopPropagation();
    setRemindSaved(true);
    showFeedback(
      isEn ? 'Checkup reminder saved for 5 November' : '5 नवंबर का चेकअप रिमाइंडर सेव हो गया'
    );
    speakText(
      isEn
        ? 'Reminder saved for your checkup on 5 November.'
        : '5 नवंबर के चेकअप का रिमाइंडर सेव कर लिया गया है।'
    );
    setTimeout(() => setRemindSaved(false), 3000);
  };

  const quickCards = [
    {
      id: 'remedy',
      title: isEn ? 'Remedy Check' : 'घरेलू नुस्खे',
      image: '/assets/family_support_mil.jpg',
      icon: Leaf,
      iconColor: 'var(--warm-rose-dark)',
      screen: 19
    },
    {
      id: 'checkups',
      title: isEn ? 'Checkups & Hospital Visit' : 'चेकअप व अस्पताल',
      image: '/assets/doctor_prenatal_clinic.jpg',
      icon: Stethoscope,
      iconColor: 'var(--primary-blue)',
      screen: 9
    },
    {
      id: 'nutrition',
      title: isEn ? 'Nutrition & Diet' : 'पौष्टिक आहार',
      image: '/assets/nutrition_maternal_thali.jpg',
      icon: Utensils,
      iconColor: 'var(--color-success)',
      screen: 23
    },
    {
      id: 'asha',
      title: isEn ? 'ASHA Didi' : 'आशा दीदी',
      image: '/assets/asha_didi_vector.jpg',
      icon: UserCheck,
      iconColor: 'var(--primary-blue)',
      screen: 16
    }
  ];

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
      {/* 1. Warm Spacious Hero Card (High Contrast, Friendly Illustration) */}
      <button
        type="button"
        onClick={() => navigateTo(heroMeta.targetScreen)}
        className="rural-card"
        style={{
          margin: 0,
          width: '100%',
          background: '#FFFFFF',
          border: '2px solid rgba(217, 145, 165, 0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '14px',
          textAlign: 'left',
          cursor: 'pointer'
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <span
            style={{
              display: 'inline-block',
              background: 'var(--soft-blush)',
              color: 'var(--deep-navy)',
              padding: '4px 12px',
              borderRadius: '14px',
              fontSize: '14px',
              fontWeight: 800,
              marginBottom: '8px'
            }}
          >
            {heroMeta.greeting}
          </span>

          <h2 style={{ fontSize: '22px', fontWeight: 800, color: 'var(--deep-navy)', margin: '0 0 6px', lineHeight: 1.2 }}>
            {heroMeta.title}
          </h2>

          <p style={{ fontSize: '16px', color: 'var(--text-secondary)', margin: '0 0 12px', lineHeight: 1.35, fontWeight: 600 }}>
            {heroMeta.subtitle}
          </p>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              color: 'var(--primary-blue)',
              fontSize: '15.5px',
              fontWeight: 800
            }}
          >
            <span>{isEn ? 'Open Journey' : 'आगे देखें'}</span>
            <ChevronRight size={18} />
          </div>
        </div>

        <div
          style={{
            width: '118px',
            height: '118px',
            borderRadius: '24px',
            overflow: 'hidden',
            flexShrink: 0,
            background: careStage === 'pregnant' ? '#FCF8F1' : '#FFFFFF',
            padding: 0,
            border: '1.5px solid rgba(240, 98, 146, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <img
            src={heroMeta.image}
            alt={heroMeta.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: careStage === 'delivered' ? 'contain' : 'cover',
              objectPosition: careStage === 'childcare' ? '48% 28%' : 'center center'
            }}
          />
        </div>
      </button>

      {/* 2. Primary Next Checkup Card (Clear Single Action + Feedback) */}
      <div
        onClick={() => navigateTo(9)}
        className="rural-card m-card-blue"
        style={{
          margin: 0,
          padding: '18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          cursor: 'pointer'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', minWidth: 0 }}>
          <div
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '16px',
              background: '#FFFFFF',
              color: 'var(--primary-blue)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 4px 10px rgba(65, 111, 152, 0.1)'
            }}
          >
            <Calendar size={24} />
          </div>

          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: '14px', fontWeight: 800, color: 'var(--primary-blue)' }}>
              {careStage === 'pregnant'
                ? (isEn ? 'Next Checkup' : 'अगला चेकअप')
                : careStage === 'childcare'
                ? (isEn ? 'Next Child Vaccine & Growth Check' : 'बच्चे का अगला टीका व जांच')
                : (isEn ? 'Next Baby Vaccine & Checkup' : 'शिशु का अगला टीका व जांच')}
            </div>
            <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--deep-navy)', lineHeight: 1.25 }}>
              {isEn ? '5 Nov • Rampur PHC' : '5 नवंबर • रामपुर PHC'}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleRemindMe}
          style={{
            background: remindSaved ? 'var(--color-success)' : '#FFFFFF',
            color: remindSaved ? '#FFFFFF' : 'var(--primary-blue)',
            border: remindSaved ? 'none' : '2px solid var(--powder-blue)',
            borderRadius: '50%',
            width: '48px',
            height: '48px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            flexShrink: 0
          }}
          title={isEn ? 'Save reminder' : 'याद दिलाएं'}
          aria-label={isEn ? 'Save reminder' : 'याद दिलाएं'}
        >
          {remindSaved ? <CheckCircle2 size={22} /> : <Bell size={22} />}
        </button>
      </div>

      {/* 3. Check Your Health Parameters Card (Routes to Screen 22 — Rural Design System) */}
      <div
        id="check-health-params-card"
        onClick={() => navigateTo(22)}
        className="rural-card m-card-blue"
        style={{
          margin: 0,
          padding: '20px',
          border: '2px solid rgba(65, 111, 152, 0.28)',
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px'
        }}
      >
        {/* Top Badge + Title */}
        <div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: '#FFFFFF',
              color: 'var(--primary-blue)',
              border: '1.5px solid var(--powder-blue)',
              padding: '4px 12px',
              borderRadius: '14px',
              fontSize: '13.5px',
              fontWeight: 800,
              marginBottom: '8px'
            }}
          >
            <Activity size={16} />
            <span>{isEn ? 'AI Health Scan' : 'स्वास्थ्य स्कैन'}</span>
          </div>

          <h3 style={{ fontSize: '21px', fontWeight: 800, color: 'var(--deep-navy)', margin: '0 0 4px', lineHeight: 1.2 }}>
            {isEn ? 'Check Your Health Parameters' : 'अपने स्वास्थ्य पैरामीटर जांचें'}
          </h3>

          <p style={{ fontSize: '16px', color: 'var(--text-secondary)', margin: 0, fontWeight: 600, lineHeight: 1.35 }}>
            {isEn ? 'Check BP, blood, weight & symptoms' : 'बीपी, खून, वजन व लक्षण तुरंत जांचें'}
          </p>
        </div>

        {/* Large Full-Width Uncropped AI Health Scan Illustration */}
        <div
          style={{
            width: '100%',
            aspectRatio: '16 / 9',
            borderRadius: '20px',
            overflow: 'hidden',
            background: '#FFFFFF',
            border: '2px solid var(--powder-blue)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <img
            src="/assets/ai_pallor_scan_guide.jpg"
            alt={isEn ? 'Health Parameter Scan' : 'स्वास्थ्य पैरामीटर स्कैन'}
            style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
          />
        </div>

        {/* High-Contrast Paired Icon Indicators */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {[
            { icon: Droplet, label: isEn ? 'BP & Blood' : 'बीपी व खून', color: 'var(--warm-rose-dark)' },
            { icon: Scale, label: isEn ? 'Weight' : 'वजन', color: 'var(--primary-blue)' },
            { icon: Stethoscope, label: isEn ? 'Symptoms' : 'लक्षण', color: 'var(--color-success)' }
          ].map((tag, idx) => {
            const TagIcon = tag.icon;
            return (
              <span
                key={idx}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#FFFFFF',
                  border: '1.5px solid rgba(65, 111, 152, 0.18)',
                  color: 'var(--deep-navy)',
                  padding: '6px 12px',
                  borderRadius: '14px',
                  fontSize: '14.5px',
                  fontWeight: 800
                }}
              >
                <TagIcon size={16} color={tag.color} />
                <span>{tag.label}</span>
              </span>
            );
          })}
        </div>

        {/* Clear Large Touch-Target Primary CTA */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            navigateTo(22);
          }}
          className="btn-primary"
          style={{
            minHeight: '54px',
            borderRadius: '18px',
            fontSize: '18px'
          }}
        >
          <Stethoscope size={20} />
          <span>{isEn ? 'Check Now' : 'अभी जांचें'}</span>
          <ArrowRight size={20} />
        </button>
      </div>

      {/* 4. Four Spacious Visual Action Cards (Soft Illustrations + Paired Icons + Large Text) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
        {quickCards.map((card) => {
          const IconComponent = card.icon;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => navigateTo(card.screen)}
              className="rural-card"
              style={{
                margin: 0,
                padding: '16px 14px 18px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: '12px',
                cursor: 'pointer'
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '132px',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  background: '#FFFFFF',
                  padding: '8px 6px 2px',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'center'
                }}
              >
                <img
                  src={card.image}
                  alt={card.title}
                  style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center bottom' }}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                <IconComponent size={19} color={card.iconColor} style={{ flexShrink: 0 }} />
                <span style={{ fontSize: '17px', fontWeight: 800, color: 'var(--deep-navy)', lineHeight: 1.2 }}>
                  {card.title}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
