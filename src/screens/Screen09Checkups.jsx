import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useScrollFocus } from '../hooks/useScrollFocus';
import {
  Calendar,
  MapPin,
  Bell,
  CheckCircle2,
  Clock,
  Pill,
  Stethoscope,
  PhoneCall,
  Volume2,
  Droplet,
  Scale,
  Heart
} from 'lucide-react';

export const Screen09Checkups = () => {
  const { careStage, navigateTo, speakText, voiceCommandEnabled, showFeedback, language } = useApp();
  const isEn = language === 'en';
  const isNewborn = careStage === 'delivered';
  const isChildCare = careStage === 'childcare';
  const isPostBirth = isNewborn || isChildCare;

  const [reminderOn, setReminderOn] = useState(true);
  const [ironTaken, setIronTaken] = useState(false);
  const sectionFocus = useScrollFocus('nextVisit', ['nextVisit', 'iron', 'completed', 'remaining']);

  const handleToggleReminder = () => {
    const next = !reminderOn;
    setReminderOn(next);
    showFeedback(
      next
        ? (isEn ? 'Reminder saved for 5 November' : '5 नवंबर का रिमाइंडर सेट हो गया')
        : (isEn ? 'Reminder turned off' : 'रिमाइंडर बंद किया गया')
    );
    speakText(
      next
        ? (isEn ? 'Reminder saved for your doctor visit on 5 November.' : '5 नवंबर के डॉक्टर चेकअप का रिमाइंडर सेट हो गया है।')
        : (isEn ? 'Reminder removed.' : 'रिमाइंडर हटा दिया गया है।')
    );
  };

  const handleToggleIron = () => {
    const next = !ironTaken;
    setIronTaken(next);
    if (next) {
      showFeedback(
        isEn ? 'Great job! Today’s red iron tablet saved' : 'शाबाश! आज की लाल आयरन गोली दर्ज हो गई'
      );
      speakText(
        isEn ? 'Great! Today’s iron tablet is logged.' : 'शाबाश! आज की लाल आयरन गोली दर्ज हो गई।'
      );
    }
  };

  const handleAudioSummary = () => {
    speakText(
      isEn
        ? 'Your next doctor visit is on 5 November at Rampur Health Centre. Two steps are already done: registration and your first tetanus injection. Next up are your blood and BP check, ultrasound in month 5, and second injection in month 6.'
        : 'आपकी अगली डॉक्टर जांच 5 नवंबर को रामपुर स्वास्थ्य केंद्र में है। पंजीकरण और पहला टिटनेस टीका पूरा हो चुका है। आगे खून व बीपी की जांच, पांचवें महीने में सोनोग्राफी और छठे महीने में दूसरा टीका बाकी है।'
    );
  };

  const completedVisits = isChildCare
    ? [
        {
          id: 'cdone-1',
          title: isEn ? 'First-Year Baby Vaccines (0–12 Months)' : 'प्रथम वर्ष के सभी टीके (0–12 माह)',
          date: isEn ? 'Done • Age 1 Complete' : 'पूर्ण • 1 वर्ष तक के टीके',
          note: isEn ? 'BCG, Penta 1–3, Polio, Rota & MR-1 completed' : 'बीसीजी, पेंटा, पोलियो, रोटा और एमआर-1 पूरे'
        },
        {
          id: 'cdone-2',
          title: isEn ? 'Anganwadi Growth Card Active' : 'आंगनवाड़ी विकास कार्ड चालू',
          date: isEn ? 'Done • Monthly Weight' : 'पूर्ण • मासिक वजन जांच',
          note: isEn ? 'Healthy height and weight recorded regularly' : 'नियमित लंबाई व वजन दर्ज किया जा रहा है'
        }
      ]
    : isNewborn
    ? [
        {
          id: 'bdone-1',
          title: isEn ? 'Birth Vaccines (BCG, Polio-0, Hep-B)' : 'जन्म के टीके (BCG, पोलियो-0, हेप-बी)',
          date: isEn ? 'Done at Birth' : 'जन्म के समय पूर्ण',
          note: isEn ? 'Given safely at hospital / PHC' : 'अस्पताल / स्वास्थ्य केंद्र में लगे'
        },
        {
          id: 'bdone-2',
          title: isEn ? 'Newborn Weight & ASHA Home Check' : 'नवजात वजन व आशा दीदी घर जांच',
          date: isEn ? 'Done • Week 1–4' : 'पूर्ण • सप्ताह 1–4',
          note: isEn ? 'Mother & baby warmth, feeding checked' : 'माँ और शिशु का स्वास्थ्य व स्तनपान जांचा गया'
        }
      ]
    : [
        {
          id: 'done-1',
          title: isEn ? 'Mother Card Registration' : 'मातृ स्वास्थ्य कार्ड पंजीकरण',
          date: isEn ? 'Done • 2 Oct' : 'पूरा हुआ • 2 अक्टूबर',
          note: isEn ? 'Registered with Sunita ASHA Didi' : 'सुनीता आशा दीदी द्वारा दर्ज'
        },
        {
          id: 'done-2',
          title: isEn ? 'First Tetanus Injection (Td-1)' : 'पहला टिटनेस टीका (Td-1)',
          date: isEn ? 'Done • 12 Oct' : 'पूरा हुआ • 12 अक्टूबर',
          note: isEn ? 'Protects mother and baby' : 'माँ और शिशु दोनों की सुरक्षा के लिए'
        }
      ];

  const remainingVisits = isChildCare
    ? [
        {
          id: 'cleft-1',
          title: isEn ? '16–24 Month Booster Vaccines (DPT-B1, MR-2, OPV)' : '16–24 माह बूस्टर टीके (DPT-B1, MR-2, पोलियो)',
          date: isEn ? 'Age 1.5–2 Years • Free at PHC' : '1.5–2 वर्ष • स्वास्थ्य केंद्र पर मुफ़्त',
          note: isEn ? 'Essential protection against measles, diphtheria & polio' : 'खसरा, गलाघोंटू व पोलियो से पूर्ण सुरक्षा',
          urgent: true
        },
        {
          id: 'cleft-2',
          title: isEn ? 'Vitamin A Drops & Deworming (Every 6 Months)' : 'विटामिन-ए बूंदें व पेट के कीड़ों की दवा (हर 6 माह)',
          date: isEn ? 'Age 1–5 Years • Anganwadi / PHC' : '1 से 5 वर्ष • आंगनवाड़ी / PHC',
          note: isEn ? 'Protects eyesight, appetite & healthy growth' : 'आँखों की रोशनी, भूख और स्वस्थ वृद्धि के लिए',
          urgent: false
        },
        {
          id: 'cleft-3',
          title: isEn ? '5–6 Year School-Age DPT Booster-2' : '5–6 वर्ष पर स्कूल-पूर्व DPT बूस्टर-2 टीका',
          date: isEn ? 'Age 5–6 Years • Before Primary School' : '5–6 वर्ष • स्कूल से पहले जरूरी',
          note: isEn ? 'Final childhood booster + height, eye & dental check' : 'आखिरी बाल बूस्टर टीका व आँख-दांत जांच',
          urgent: false
        }
      ]
    : isNewborn
    ? [
        {
          id: 'bleft-1',
          title: isEn ? '6 & 10 Week Vaccines (Penta, Polio, Rota)' : '6 व 10 सप्ताह के टीके (पेंटा, पोलियो, रोटा)',
          date: isEn ? 'Due Next • Free at PHC' : 'अगला • स्वास्थ्य केंद्र पर मुफ़्त',
          note: isEn ? 'Protects baby from fever, diarrhea & infections' : 'बुखार, दस्त व गंभीर संक्रमण से बचाव',
          urgent: true
        },
        {
          id: 'bleft-2',
          title: isEn ? '6-Month Checkup, Weight & First Soft Food' : '6 माह पर वजन जांच व ऊपरी आहार शुरुआत',
          date: isEn ? 'At 6 Months • Anganwadi / PHC' : '6 माह पूरे होने पर • आंगनवाड़ी / PHC',
          note: isEn ? 'Start mashed dal/khichdi + iron drops if advised' : 'मसली दाल/खिचड़ी शुरू करें व डॉक्टर की सलाह लें',
          urgent: false
        },
        {
          id: 'bleft-3',
          title: isEn ? '9-Month Measles (MR-1) & Vitamin A Drops' : '9 माह पर खसरा टीका (MR-1) व विटामिन-ए बूंदें',
          date: isEn ? 'At 9 Months • Mandatory & Free' : '9 माह पर • अत्यंत जरूरी व मुफ़्त',
          note: isEn ? 'Protects eyes, immunity & healthy age-1 growth' : 'आँखों और 1 वर्ष तक स्वस्थ विकास के लिए जरूरी',
          urgent: false
        }
      ]
    : [
        {
          id: 'left-1',
          title: isEn ? 'First Doctor Visit' : 'पहली डॉक्टर जांच',
          date: isEn ? 'Due • 5 Nov' : 'अगला • 5 नवंबर',
          note: isEn ? 'Simple check of weight, BP & blood' : 'वजन, बीपी और खून की आसान जांच',
          urgent: true
        },
        {
          id: 'left-2',
          title: isEn ? 'Baby Photo Scan (Ultrasound)' : 'शिशु की सोनोग्राफी जांच',
          date: isEn ? 'Month 5 (Week 18–20)' : '5वां महीना (सप्ताह 18–20)',
          note: isEn ? 'Painless check of baby growth' : 'शिशु के स्वस्थ विकास की दर्द-रहित जांच',
          urgent: false
        },
        {
          id: 'left-3',
          title: isEn ? 'Second Tetanus Injection (Td-2)' : 'दूसरा टिटनेस टीका (Td-2)',
          date: isEn ? 'Month 6' : '6वां महीना',
          note: isEn ? 'Final dose for safe delivery' : 'सुरक्षित प्रसव के लिए आखिरी खुराक',
          urgent: false
        }
      ];

  return (
    <div
      className="screen-fade-in"
      style={{
        padding: '18px 18px 28px',
        display: 'flex',
        flexDirection: 'column',
        gap: '22px'
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
        <div>
          <h1 className="rural-heading">
            {isChildCare
              ? (isEn ? 'Child Vaccines (1–6 Yrs)' : 'बाल टीकाकरण (1–6 वर्ष)')
              : isNewborn
              ? (isEn ? 'Baby Vaccines & Visits' : 'शिशु टीकाकरण व जांच')
              : (isEn ? 'Checkups & Visits' : 'डॉक्टर जांच व चेकअप')}
          </h1>
          <p className="rural-body" style={{ fontSize: '16.5px', marginTop: '2px' }}>
            {isEn ? 'What is done and what is left' : 'क्या पूरा हुआ और क्या बाकी है'}
          </p>
        </div>

        {voiceCommandEnabled && (
          <button
            type="button"
            onClick={handleAudioSummary}
            className="btn-listen"
            style={{ minHeight: '46px', padding: '8px 14px', fontSize: '15px', flexShrink: 0 }}
          >
            <Volume2 size={18} />
            <span>{isEn ? 'Listen' : 'सुनें'}</span>
          </button>
        )}
      </div>

      {/* ================= LEVEL 1 PRIORITY: NEXT DOCTOR VISIT HERO CARD ================= */}
      <div
        ref={sectionFocus.registerItem('nextVisit')}
        onClick={() => sectionFocus.setFocusedId('nextVisit')}
        className={`rural-card m-card-blue focus-card-item ${sectionFocus.focusedId === 'nextVisit' ? 'is-focused' : ''}`}
        style={{
          margin: 0,
          padding: '20px',
          border: sectionFocus.focusedId === 'nextVisit' ? '2.5px solid var(--primary-blue)' : '1.5px solid rgba(37, 118, 200, 0.25)',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}
      >
        {/* Status Pill */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'var(--color-warning-bg)',
              color: 'var(--color-warning)',
              border: '1.5px solid rgba(154, 95, 18, 0.28)',
              padding: '6px 14px',
              borderRadius: '14px',
              fontSize: '14.5px',
              fontWeight: 800
            }}
          >
            <Clock size={16} />
            <span>{isEn ? 'Next Visit • In 3 Days' : 'अगली जांच • 3 दिन बाद'}</span>
          </span>

          <span style={{ fontSize: '14.5px', fontWeight: 800, color: 'var(--primary-blue)' }}>
            {isEn ? 'Step 3 of 5' : '5 में से 3वां कदम'}
          </span>
        </div>

        {/* Uncropped Friendly Doctor Visit Illustration (visually balanced with top breathing room) */}
        <div
          style={{
            width: '100%',
            height: '200px',
            borderRadius: '22px',
            background: '#FFFFFF',
            border: '1.5px solid rgba(65, 111, 152, 0.16)',
            padding: '10px 8px 2px',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            overflow: 'hidden'
          }}
        >
          <img
            src="/assets/doctor_prenatal_clinic.jpg"
            alt={isEn ? 'Doctor Prenatal Visit' : 'स्वास्थ्य केंद्र डॉक्टर जांच'}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              objectPosition: 'center bottom'
            }}
          />
        </div>

        {/* Visit Date & Clinic Location */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <Calendar size={22} color="var(--primary-blue)" />
            <h2 style={{ fontSize: '22px', fontWeight: 800, color: 'var(--deep-navy)', margin: 0 }}>
              {isChildCare
                ? (isEn ? 'Booster Vaccine Visit • 5 Nov' : 'बूस्टर टीकाकरण • 5 नवंबर')
                : isNewborn
                ? (isEn ? 'Baby Vaccine Visit • 5 Nov' : 'शिशु टीकाकरण • 5 नवंबर')
                : (isEn ? '5 November (Thursday)' : '5 नवंबर (गुरुवार)')}
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '16.5px', fontWeight: 700, color: 'var(--text-secondary)' }}>
            <MapPin size={18} color="var(--warm-rose-dark)" />
            <span>{isEn ? 'Rampur Health Centre • 10 AM' : 'रामपुर स्वास्थ्य केंद्र • सुबह 10 बजे'}</span>
          </div>
        </div>

        {/* Simple Doctor-Friendly Explanation: What will happen */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: '18px',
            padding: '14px 16px',
            border: '1.5px solid rgba(65, 111, 152, 0.14)'
          }}
        >
          <div style={{ fontSize: '15px', fontWeight: 800, color: 'var(--primary-blue)', marginBottom: '10px' }}>
            {isEn ? 'Doctor will check:' : 'डॉक्टर यह जांच करेंगे:'}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {[
              { icon: Droplet, label: isEn ? 'Blood' : 'खून जांच', color: 'var(--warm-rose-dark)' },
              { icon: Heart, label: isEn ? 'BP' : 'बीपी जांच', color: 'var(--primary-blue)' },
              { icon: Scale, label: isEn ? 'Weight' : 'वजन', color: 'var(--color-success)' }
            ].map((item, idx) => {
              const IconComp = item.icon;
              return (
                <span
                  key={idx}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: '#F4F9FE',
                    color: 'var(--deep-navy)',
                    padding: '6px 12px',
                    borderRadius: '12px',
                    fontSize: '15px',
                    fontWeight: 800
                  }}
                >
                  <IconComp size={16} color={item.color} />
                  <span>{item.label}</span>
                </span>
              );
            })}
          </div>
        </div>

        {/* Primary Reminder Action */}
        <button
          type="button"
          onClick={handleToggleReminder}
          className="btn-primary"
          style={{
            minHeight: '54px',
            borderRadius: '18px',
            fontSize: '18px',
            background: reminderOn ? 'var(--color-success)' : 'var(--primary-blue)'
          }}
        >
          {reminderOn ? <CheckCircle2 size={21} /> : <Bell size={21} />}
          <span>
            {reminderOn
              ? (isEn ? 'Reminder Set for 5 Nov' : '5 नवंबर का रिमाइंडर सेट है')
              : (isEn ? 'Remind Me on 5 Nov' : '5 नवंबर को याद दिलाएं')}
          </span>
        </button>
      </div>

      {/* ================= LEVEL 2 PRIORITY: DAILY IRON TABLET CHECK ================= */}
      <div
        ref={sectionFocus.registerItem('iron')}
        onClick={() => sectionFocus.setFocusedId('iron')}
        className={`rural-card m-card-blush focus-card-item ${sectionFocus.focusedId === 'iron' ? 'is-focused-rose' : ''}`}
        style={{
          margin: 0,
          padding: '18px 20px',
          border: sectionFocus.focusedId === 'iron' ? '2.5px solid var(--warm-rose)' : '1.5px solid rgba(240, 98, 146, 0.35)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '14px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', minWidth: 0 }}>
          <div
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '18px',
              background: ironTaken ? 'var(--color-success)' : '#FFFFFF',
              color: ironTaken ? '#FFFFFF' : 'var(--warm-rose-dark)',
              border: ironTaken ? 'none' : '2px solid rgba(217, 145, 165, 0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            {ironTaken ? <CheckCircle2 size={26} /> : <Pill size={26} />}
          </div>

          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--deep-navy)', lineHeight: 1.2 }}>
              {isEn ? 'Today’s Red Iron Tablet' : 'आज की लाल आयरन गोली'}
            </div>
            <div style={{ fontSize: '15px', color: 'var(--text-secondary)', fontWeight: 600, marginTop: '2px' }}>
              {isEn ? 'Take after lunch with water' : 'दोपहर खाने के बाद पानी से लें'}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleToggleIron}
          style={{
            minHeight: '48px',
            padding: '10px 16px',
            borderRadius: '16px',
            border: 'none',
            background: ironTaken ? 'var(--color-success)' : 'var(--warm-rose-dark)',
            color: '#FFFFFF',
            fontSize: '15.5px',
            fontWeight: 800,
            cursor: 'pointer',
            flexShrink: 0
          }}
        >
          {ironTaken ? (isEn ? 'Taken ✓' : 'ले ली ✓') : (isEn ? 'Mark Done' : 'ली गई')}
        </button>
      </div>

      {/* ================= LEVEL 3A: WHAT IS DONE (CALM GREEN SECTION) ================= */}
      <div
        ref={sectionFocus.registerItem('completed')}
        onClick={() => sectionFocus.setFocusedId('completed')}
        className={`focus-card-item ${sectionFocus.focusedId === 'completed' ? 'is-focused-green' : ''}`}
        style={{
          borderRadius: '26px',
          padding: sectionFocus.focusedId === 'completed' ? '14px' : '4px',
          background: sectionFocus.focusedId === 'completed' ? '#F2FCF6' : 'transparent'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', padding: '0 4px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckCircle2 size={22} color="var(--color-success)" />
            <h2 className="rural-subheading" style={{ fontSize: '20px', color: 'var(--color-success)' }}>
              {isEn ? 'Completed (Done)' : 'पूरा हो चुका है'}
            </h2>
          </div>
          <span
            style={{
              background: 'var(--color-success-bg)',
              color: 'var(--color-success)',
              padding: '4px 12px',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: 800
            }}
          >
            {completedVisits.length} {isEn ? 'Done' : 'पूर्ण'}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {completedVisits.map((visit) => (
            <div
              key={visit.id}
              style={{
                background: 'var(--color-success-bg)',
                border: '1.5px solid rgba(36, 111, 83, 0.25)',
                borderRadius: '22px',
                padding: '16px 18px',
                display: 'flex',
                alignItems: 'center',
                gap: '14px'
              }}
            >
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  background: '#FFFFFF',
                  color: 'var(--color-success)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <CheckCircle2 size={24} />
              </div>

              <div>
                <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--deep-navy)', lineHeight: 1.25 }}>
                  {visit.title}
                </div>
                <div style={{ fontSize: '14.5px', fontWeight: 800, color: 'var(--color-success)', marginTop: '2px' }}>
                  {visit.date}
                </div>
                <div style={{ fontSize: '15px', color: 'var(--text-secondary)', fontWeight: 600, marginTop: '2px' }}>
                  {visit.note}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= LEVEL 3B: WHAT IS LEFT (CLEAR UPCOMING CARDS) ================= */}
      <div
        ref={sectionFocus.registerItem('remaining')}
        onClick={() => sectionFocus.setFocusedId('remaining')}
        className={`focus-card-item ${sectionFocus.focusedId === 'remaining' ? 'is-focused-amber' : ''}`}
        style={{
          borderRadius: '26px',
          padding: sectionFocus.focusedId === 'remaining' ? '14px' : '4px',
          background: sectionFocus.focusedId === 'remaining' ? '#FFFBF0' : 'transparent'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', padding: '0 4px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Stethoscope size={22} color="var(--primary-blue)" />
            <h2 className="rural-subheading" style={{ fontSize: '20px', color: 'var(--deep-navy)' }}>
              {isEn ? 'Remaining (Left to Do)' : 'बाकी जांच (आगे क्या करना है)'}
            </h2>
          </div>
          <span
            style={{
              background: 'var(--color-warning-bg)',
              color: 'var(--color-warning)',
              padding: '4px 12px',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: 800
            }}
          >
            {remainingVisits.length} {isEn ? 'Left' : 'बाकी'}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {remainingVisits.map((visit) => (
            <div
              key={visit.id}
              className="rural-card"
              style={{
                margin: 0,
                padding: '16px 18px',
                borderLeft: `5px solid ${visit.urgent ? 'var(--color-warning)' : 'var(--primary-blue)'}`,
                display: 'flex',
                alignItems: 'center',
                gap: '14px'
              }}
            >
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  background: visit.urgent ? 'var(--color-warning-bg)' : 'var(--powder-blue-light)',
                  color: visit.urgent ? 'var(--color-warning)' : 'var(--primary-blue)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <Clock size={22} />
              </div>

              <div>
                <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--deep-navy)', lineHeight: 1.25 }}>
                  {visit.title}
                </div>
                <div
                  style={{
                    fontSize: '14.5px',
                    fontWeight: 800,
                    color: visit.urgent ? 'var(--color-warning)' : 'var(--primary-blue)',
                    marginTop: '2px'
                  }}
                >
                  {visit.date}
                </div>
                <div style={{ fontSize: '15px', color: 'var(--text-secondary)', fontWeight: 600, marginTop: '2px' }}>
                  {visit.note}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Friendly Support CTA: Need Help Going to Clinic? */}
      <button
        type="button"
        onClick={() => navigateTo(16)}
        className="btn-secondary"
        style={{ minHeight: '56px', borderRadius: '20px', fontSize: '18px', fontWeight: 800 }}
      >
        <PhoneCall size={20} color="var(--primary-blue)" />
        <span>{isEn ? 'Call ASHA Didi for Visit Help' : 'जांच में मदद के लिए आशा दीदी को कॉल करें'}</span>
      </button>
    </div>
  );
};
