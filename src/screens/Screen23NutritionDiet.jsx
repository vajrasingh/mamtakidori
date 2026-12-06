import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useScrollFocus } from '../hooks/useScrollFocus';
import {
  Volume2,
  Utensils,
  ShieldAlert,
  Clock,
  Droplet,
  Pill,
  Leaf,
  CheckCircle2,
  ChevronRight,
  Sun,
  Moon,
  Sparkles
} from 'lucide-react';

export const Screen23NutritionDiet = () => {
  const { navigateTo, speakText, voiceCommandEnabled, showFeedback, language } = useApp();
  const isEn = language === 'en';

  const [activeTab, setActiveTab] = useState('eat'); // 'eat' | 'avoid' | 'routine'
  const [waterGlasses, setWaterGlasses] = useState(5);

  // Scroll + Tap Focus State for "What to Eat" cards (one by one expanding as user scrolls!)
  const eatFocus = useScrollFocus('leafy', ['leafy', 'iron_calcium', 'vitamin_c']);
  // Scroll + Tap Focus State for "Avoid" cards
  const avoidFocus = useScrollFocus('papaya', ['papaya', 'tea', 'stale']);
  // Scroll + Tap Focus State for "Routine" cards
  const routineFocus = useScrollFocus('water', ['water', 'timing']);

  const handleAudioExplainer = () => {
    speakText(
      isEn
        ? 'Eat green leafy vegetables, jaggery, roasted gram, milk, and seasonal fruits daily. Avoid raw papaya, pineapple, and tea with meals. Drink 8 to 10 glasses of clean water every day.'
        : 'रोज़ हरी पत्तेदार सब्जियां, गुड़-चना, दूध-दही और मौसमी फल खाएं। कच्चा पपीता, अनानास और भोजन के साथ चाय से बचें। रोज़ 8 से 10 गिलास साफ़ पानी पिएं।'
    );
  };

  const handleAddWater = () => {
    if (waterGlasses < 10) {
      const next = waterGlasses + 1;
      setWaterGlasses(next);
      showFeedback(
        isEn ? `${next} / 10 glasses of water logged!` : `${next} / 10 गिलास पानी दर्ज हुआ!`
      );
      speakText(
        isEn ? `${next} glasses of water completed.` : `${next} गिलास पानी पूरा हुआ।`
      );
    } else {
      showFeedback(
        isEn ? 'Daily goal of 10 glasses complete!' : 'आज के 10 गिलास पानी पूरे हो गए!'
      );
    }
  };

  const categoryTabs = [
    {
      key: 'eat',
      icon: Utensils,
      label: isEn ? 'What to Eat' : 'क्या खाएं',
      activeBg: 'var(--color-success)',
      activeBorder: 'var(--color-success)',
      idleIconColor: 'var(--color-success)'
    },
    {
      key: 'avoid',
      icon: ShieldAlert,
      label: isEn ? 'Avoid' : 'क्या न खाएं',
      activeBg: 'var(--color-error)',
      activeBorder: 'var(--color-error)',
      idleIconColor: 'var(--color-error)'
    },
    {
      key: 'routine',
      icon: Clock,
      label: isEn ? 'Routine' : 'नियम व पानी',
      activeBg: 'var(--primary-blue)',
      activeBorder: 'var(--primary-blue)',
      idleIconColor: 'var(--primary-blue)'
    }
  ];

  const eatFoods = [
    {
      id: 'leafy',
      image: '/assets/food_green_leafy.jpg',
      badge: isEn ? 'Most Important Daily' : 'रोज़ सबसे जरूरी',
      tag: isEn ? 'Green Leafy' : 'हरी सब्जियां',
      title: isEn ? 'Green Leafy Vegetables' : 'हरी पत्तेदार सब्जियां',
      subtitle: isEn ? 'Spinach, Methi & Greens • Builds blood & iron' : 'पालक, मेथी, बथुआ • खून और ताकत बढ़ाए',
      detail: isEn ? 'Eat 1 bowl cooked green sabzi daily with roti or rice.' : 'रोज़ रोटी या चावल के साथ 1 कटोरी हरी सब्ज़ी जरूर खाएं।',
      focusClass: 'is-focused-green',
      borderColor: 'var(--color-success)',
      focusBg: '#EEFCF4',
      accentColor: 'var(--color-success)',
      tagBg: 'var(--color-success-bg)',
      icon: Leaf
    },
    {
      id: 'iron_calcium',
      image: '/assets/food_iron_calcium.jpg',
      badge: isEn ? 'Iron & Calcium Power' : 'आयरन और कैल्शियम',
      tag: isEn ? 'Iron + Calcium' : 'आयरन व कैल्शियम',
      title: isEn ? 'Jaggery, Chana & Milk' : 'गुड़, भुना चना व दूध-दही',
      subtitle: isEn ? 'Strong bones & prevents weakness' : 'हड्डियां मजबूत करे व कमजोरी दूर करे',
      detail: isEn ? 'Have roasted chana with jaggery in the evening and warm milk at night.' : 'शाम को गुड़-चना और रात को 1 गिलास गरम दूध लें।',
      focusClass: 'is-focused',
      borderColor: 'var(--primary-blue)',
      focusBg: '#EEF7FF',
      accentColor: 'var(--primary-blue)',
      tagBg: 'var(--powder-blue-light)',
      icon: Sparkles
    },
    {
      id: 'vitamin_c',
      image: '/assets/food_seasonal_fruits.jpg',
      badge: isEn ? 'Vitamin C Boost' : 'विटामिन-सी भरपूर',
      tag: isEn ? 'Vitamin C' : 'विटामिन-सी',
      title: isEn ? 'Amla, Guava & Orange' : 'आंवला, अमरूद व संतरा',
      subtitle: isEn ? 'Helps body absorb iron better' : 'शरीर में आयरन बढ़ाने में मददगार',
      detail: isEn ? 'Eat 1 fresh seasonal fruit every afternoon for immunity and blood health.' : 'रोग प्रतिरोधक शक्ति और खून के लिए रोज़ 1 ताज़ा मौसमी फल खाएं।',
      focusClass: 'is-focused-amber',
      borderColor: 'var(--color-warning)',
      focusBg: '#FFF8EC',
      accentColor: 'var(--color-warning)',
      tagBg: 'var(--color-warning-bg)',
      icon: Sun
    }
  ];

  return (
    <div
      className="screen-fade-in"
      style={{
        padding: '18px 18px 36px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
      }}
    >
      {/* 1. Clean Header (TopHeader provides Back) */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
        <div>
          <h1 className="rural-heading">
            {isEn ? 'Nutrition & Diet' : 'पौष्टिक आहार व थाली'}
          </h1>
          <p className="rural-body" style={{ fontSize: '16.5px', marginTop: '2px' }}>
            {isEn ? 'Simple daily food guide' : 'माँ और शिशु के लिए सरल आहार'}
          </p>
        </div>

        {voiceCommandEnabled && (
          <button
            type="button"
            onClick={handleAudioExplainer}
            className="btn-listen"
            style={{ minHeight: '46px', padding: '8px 14px', fontSize: '15px', flexShrink: 0 }}
          >
            <Volume2 size={18} />
            <span>{isEn ? 'Listen' : 'सुनें'}</span>
          </button>
        )}
      </div>

      {/* 2. Bright Visual Hero Card — Balanced Maternal Thali */}
      <div className="rural-card" style={{ margin: 0, padding: '18px' }}>
        <div
          style={{
            width: '100%',
            height: '200px',
            borderRadius: '20px',
            overflow: 'hidden',
            background: '#FFFFFF',
            padding: '8px 6px 2px',
            marginBottom: '14px',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center'
          }}
        >
          <img
            src="/assets/nutrition_maternal_thali.jpg"
            alt={isEn ? 'Balanced Maternal Thali' : 'संतुलित मातृत्व थाली'}
            style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center bottom' }}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
          {[
            { emoji: '🥬', title: isEn ? 'Iron' : 'आयरन', bg: 'var(--color-success-bg)', color: 'var(--color-success)' },
            { emoji: '🫘', title: isEn ? 'Protein' : 'प्रोटीन', bg: 'var(--color-warning-bg)', color: 'var(--color-warning)' },
            { emoji: '🥛', title: isEn ? 'Calcium' : 'कैल्शियम', bg: 'var(--powder-blue-light)', color: 'var(--primary-blue)' }
          ].map((nut, idx) => (
            <div
              key={idx}
              style={{
                background: nut.bg,
                borderRadius: '16px',
                padding: '10px 6px',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <span style={{ fontSize: '24px', lineHeight: 1 }}>{nut.emoji}</span>
              <span style={{ fontSize: '15px', fontWeight: 800, color: nut.color }}>
                {nut.title}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. BIG Prominent Category Selector: What to Eat / Avoid / Routine */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
        {categoryTabs.map((tab) => {
          const isActive = activeTab === tab.key;
          const TabIcon = tab.icon;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              style={{
                minHeight: '94px',
                borderRadius: '22px',
                padding: '14px 8px',
                border: isActive ? `3px solid ${tab.activeBorder}` : '2px solid var(--powder-blue)',
                background: isActive ? tab.activeBg : '#FFFFFF',
                color: isActive ? '#FFFFFF' : 'var(--deep-navy)',
                boxShadow: isActive
                  ? '0 10px 24px rgba(21, 58, 94, 0.2)'
                  : '0 4px 14px rgba(21, 58, 94, 0.06)',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'all 0.2s ease'
              }}
            >
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '14px',
                  background: isActive ? 'rgba(255, 255, 255, 0.22)' : '#F4F9FE',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: isActive ? '#FFFFFF' : tab.idleIconColor
                }}
              >
                <TabIcon size={24} />
              </div>
              <span style={{ fontSize: '15.5px', fontWeight: 800, lineHeight: 1.15, textAlign: 'center' }}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* ================= TAB 1: WHAT TO EAT (ONE-BY-ONE FOCUS EXPANSION ON SCROLL / TAP) ================= */}
      {activeTab === 'eat' && (
        <div className="screen-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {eatFoods.map((food) => {
            const isFocused = eatFocus.focusedId === food.id;
            const FoodIcon = food.icon;

            return (
              <div
                key={food.id}
                ref={eatFocus.registerItem(food.id)}
                onClick={() => eatFocus.setFocusedId(food.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    eatFocus.setFocusedId(food.id);
                  }
                }}
                className={`rural-card focus-card-item ${isFocused ? food.focusClass : ''}`}
                style={{
                  margin: 0,
                  padding: isFocused ? '20px' : '16px',
                  background: isFocused ? food.focusBg : '#FFFFFF',
                  border: isFocused ? `2.5px solid ${food.borderColor}` : '1.5px solid rgba(37, 118, 200, 0.16)',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: isFocused ? 'column' : 'row',
                  alignItems: isFocused ? 'stretch' : 'center',
                  gap: isFocused ? '14px' : '16px'
                }}
              >
                {isFocused && (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        background: food.accentColor,
                        color: '#FFFFFF',
                        padding: '5px 14px',
                        borderRadius: '14px',
                        fontSize: '14px',
                        fontWeight: 800
                      }}
                    >
                      <FoodIcon size={16} />
                      <span>{food.badge}</span>
                    </span>
                  </div>
                )}

                {/* Expanding Visual Illustration Frame */}
                <div
                  className="focus-media-frame"
                  style={{
                    width: isFocused ? '100%' : '96px',
                    height: isFocused ? '215px' : '96px',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    flexShrink: 0,
                    background: '#FFFFFF',
                    padding: isFocused ? '10px 8px 4px' : '6px 4px 2px',
                    border: `1.5px solid ${isFocused ? food.borderColor : 'var(--powder-blue)'}`,
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'center'
                  }}
                >
                  <img
                    src={food.image}
                    alt={food.title}
                    style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center bottom' }}
                  />
                </div>

                {/* Text Content */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  {!isFocused && (
                    <span
                      style={{
                        display: 'inline-block',
                        background: food.tagBg,
                        color: food.accentColor,
                        padding: '3px 10px',
                        borderRadius: '10px',
                        fontSize: '13px',
                        fontWeight: 800,
                        marginBottom: '6px'
                      }}
                    >
                      {food.tag}
                    </span>
                  )}

                  <h2
                    style={{
                      fontSize: isFocused ? '21px' : '18.5px',
                      fontWeight: 800,
                      color: 'var(--deep-navy)',
                      margin: '0 0 5px',
                      lineHeight: 1.2
                    }}
                  >
                    {food.title}
                  </h2>

                  <p
                    style={{
                      fontSize: isFocused ? '16.5px' : '15px',
                      fontWeight: 700,
                      color: isFocused ? food.accentColor : 'var(--text-secondary)',
                      margin: 0,
                      lineHeight: 1.35
                    }}
                  >
                    {food.subtitle}
                  </p>

                  {isFocused && (
                    <div
                      style={{
                        marginTop: '10px',
                        background: '#FFFFFF',
                        borderRadius: '14px',
                        padding: '10px 14px',
                        fontSize: '15.5px',
                        fontWeight: 700,
                        color: 'var(--deep-navy)',
                        lineHeight: 1.35,
                        borderLeft: `4px solid ${food.accentColor}`
                      }}
                    >
                      {food.detail}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ================= TAB 2: WHAT TO AVOID (SCROLL / TAP FOCUS STATES) ================= */}
      {activeTab === 'avoid' && (
        <div className="screen-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div
            ref={avoidFocus.registerItem('papaya')}
            onClick={() => avoidFocus.setFocusedId('papaya')}
            className={`rural-card focus-card-item ${avoidFocus.focusedId === 'papaya' ? 'is-focused-red' : ''}`}
            style={{
              margin: 0,
              padding: '20px',
              background: avoidFocus.focusedId === 'papaya' ? 'var(--color-error-bg)' : '#FFFFFF',
              border: avoidFocus.focusedId === 'papaya' ? '2.5px solid var(--color-error)' : '1.5px solid rgba(220, 38, 38, 0.25)',
              cursor: 'pointer'
            }}
          >
            <div
              className="focus-media-frame"
              style={{
                width: '100%',
                height: avoidFocus.focusedId === 'papaya' ? '195px' : '145px',
                borderRadius: '20px',
                overflow: 'hidden',
                background: '#FFFFFF',
                padding: '10px 8px 2px',
                marginBottom: '14px',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center'
              }}
            >
              <img
                src="/assets/remedy_papaya_caution.jpg"
                alt={isEn ? 'Avoid Raw Papaya' : 'कच्चा पपीता न खाएं'}
                style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center bottom' }}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <ShieldAlert size={22} color="var(--color-error)" />
              <h2 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--color-error)', margin: 0 }}>
                {isEn ? 'Raw Papaya & Pineapple' : 'कच्चा पपीता और अनानास'}
              </h2>
            </div>
            <p style={{ fontSize: '16px', fontWeight: 700, color: 'var(--deep-navy)', margin: 0 }}>
              {isEn ? 'Strictly avoid during pregnancy.' : 'गर्भावस्था में इन्हें बिल्कुल न खाएं।'}
            </p>
          </div>

          {[
            {
              id: 'tea',
              emoji: '☕',
              title: isEn ? 'Tea or Coffee with Meals' : 'भोजन के साथ चाय या कॉफ़ी',
              desc: isEn ? 'Stops iron from working. Avoid right after eating.' : 'आयरन का असर कम करती है। खाने के तुरंत बाद न पिएं।'
            },
            {
              id: 'stale',
              emoji: '🍲',
              title: isEn ? 'Stale or Uncovered Food' : 'बासी या खुला हुआ खाना',
              desc: isEn ? 'Can cause stomach infection. Eat fresh warm meals.' : 'पेट खराब कर सकता है। हमेशा ताज़ा व गरम भोजन खाएं।'
            }
          ].map((item) => {
            const isFocused = avoidFocus.focusedId === item.id;
            return (
              <div
                key={item.id}
                ref={avoidFocus.registerItem(item.id)}
                onClick={() => avoidFocus.setFocusedId(item.id)}
                className={`rural-card focus-card-item ${isFocused ? 'is-focused-red' : ''}`}
                style={{
                  margin: 0,
                  padding: isFocused ? '20px' : '16px',
                  background: isFocused ? 'var(--color-error-bg)' : '#FFFFFF',
                  border: isFocused ? '2.5px solid var(--color-error)' : '1.5px solid rgba(220, 38, 38, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  cursor: 'pointer'
                }}
              >
                <div
                  style={{
                    width: isFocused ? '64px' : '54px',
                    height: isFocused ? '64px' : '54px',
                    borderRadius: '18px',
                    background: isFocused ? '#FFFFFF' : 'var(--color-error-bg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: isFocused ? '32px' : '26px',
                    flexShrink: 0,
                    transition: 'all 0.25s ease'
                  }}
                >
                  {item.emoji}
                </div>
                <div>
                  <div style={{ fontSize: isFocused ? '19.5px' : '18px', fontWeight: 800, color: 'var(--color-error)' }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: '15.5px', fontWeight: 600, color: 'var(--deep-navy)', marginTop: '3px', lineHeight: 1.35 }}>
                    {item.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ================= TAB 3: DAILY ROUTINE & WATER (FOCUS STATES) ================= */}
      {activeTab === 'routine' && (
        <div className="screen-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div
            ref={routineFocus.registerItem('water')}
            onClick={() => routineFocus.setFocusedId('water')}
            className={`rural-card m-card-blue focus-card-item ${routineFocus.focusedId === 'water' ? 'is-focused' : ''}`}
            style={{
              margin: 0,
              padding: '20px',
              border: routineFocus.focusedId === 'water' ? '2.5px solid var(--primary-blue)' : '1.5px solid rgba(37, 118, 200, 0.22)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Droplet size={24} color="var(--primary-blue)" />
                <h2 className="rural-subheading" style={{ fontSize: '19.5px' }}>
                  {isEn ? 'Daily Water' : 'रोज़ का पानी'}
                </h2>
              </div>
              <span style={{ fontSize: '18px', fontWeight: 800, color: 'var(--primary-blue)' }}>
                {waterGlasses} / 10
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px', marginBottom: '16px' }}>
              {Array.from({ length: 10 }).map((_, i) => {
                const filled = i < waterGlasses;
                return (
                  <div
                    key={i}
                    style={{
                      height: '44px',
                      borderRadius: '14px',
                      background: filled ? 'var(--primary-blue)' : '#FFFFFF',
                      border: filled ? 'none' : '1.5px solid var(--powder-blue)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '18px'
                    }}
                  >
                    {filled ? '💧' : ''}
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleAddWater();
              }}
              className="btn-primary"
              style={{ minHeight: '54px', borderRadius: '18px', fontSize: '18px' }}
            >
              <CheckCircle2 size={20} />
              <span>{isEn ? '+ Add 1 Glass Water' : '+ 1 गिलास पानी जोड़ें'}</span>
            </button>
          </div>

          <div
            ref={routineFocus.registerItem('timing')}
            onClick={() => routineFocus.setFocusedId('timing')}
            className={`rural-card focus-card-item ${routineFocus.focusedId === 'timing' ? 'is-focused-rose' : ''}`}
            style={{
              margin: 0,
              padding: '20px',
              border: routineFocus.focusedId === 'timing' ? '2.5px solid var(--warm-rose)' : '1.5px solid rgba(37, 118, 200, 0.16)',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Pill size={22} color="var(--warm-rose-dark)" />
              <h2 className="rural-subheading" style={{ fontSize: '19px' }}>
                {isEn ? 'Tablet Timing Rule' : 'गोली लेने का सही समय'}
              </h2>
            </div>

            <div
              style={{
                background: 'var(--soft-blush-light)',
                borderRadius: '18px',
                padding: '14px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}
            >
              <Sun size={24} color="var(--color-warning)" style={{ flexShrink: 0 }} />
              <div style={{ fontSize: '16.5px', fontWeight: 700, color: 'var(--deep-navy)' }}>
                {isEn ? 'Afternoon: Red Iron pill with plain water' : 'दोपहर: लाल आयरन गोली सादे पानी से'}
              </div>
            </div>

            <div
              style={{
                background: 'var(--powder-blue-light)',
                borderRadius: '18px',
                padding: '14px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}
            >
              <Moon size={24} color="var(--primary-blue)" style={{ flexShrink: 0 }} />
              <div style={{ fontSize: '16.5px', fontWeight: 700, color: 'var(--deep-navy)' }}>
                {isEn ? 'Night: White Calcium pill with milk' : 'रात: सफ़ेद कैल्शियम गोली दूध से'}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. Consistent Rural-Style Shortcut to Home Remedies */}
      <button
        type="button"
        onClick={() => navigateTo(19)}
        className="rural-card m-card-blush"
        style={{
          margin: 0,
          padding: '18px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          cursor: 'pointer',
          textAlign: 'left'
        }}
      >
        <div>
          <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--deep-navy)' }}>
            {isEn ? 'Check Home Remedies' : 'घरेलू नुस्खों की जांच करें'}
          </div>
          <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-secondary)', marginTop: '2px' }}>
            {isEn ? 'Ask if saffron milk or herbs are safe' : 'जानें केसर दूध या जड़ी-बूटी सुरक्षित है या नहीं'}
          </div>
        </div>
        <ChevronRight size={24} color="var(--warm-rose-dark)" style={{ flexShrink: 0 }} />
      </button>
    </div>
  );
};
