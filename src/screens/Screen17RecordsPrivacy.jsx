import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useScrollFocus } from '../hooks/useScrollFocus';
import {
  FileText,
  Droplet,
  Activity,
  Scale,
  Calendar,
  CheckCircle2,
  Clock,
  Eye,
  Share2,
  PlusCircle,
  ShieldCheck,
  Users,
  UserCheck,
  AlertTriangle
} from 'lucide-react';

export const Screen17RecordsPrivacy = () => {
  const {
    consent,
    setConsent,
    healthRecords,
    navigateTo,
    requestShareWithConsent,
    showFeedback,
    language
  } = useApp();

  const isEn = language === 'en';
  const [selectedDoc, setSelectedDoc] = useState(null);
  const recordFocus = useScrollFocus('blood', ['blood', 'bp', 'weight', 'history', 'reports']);

  // Simple understandable vitals (no complex medical graphs)
  const vitalCards = [
    {
      id: 'blood',
      icon: Droplet,
      label: isEn ? 'Blood Test (Iron / Hb)' : 'खून की जांच (हीमोग्लोबिन)',
      value: '10.2 g/dL',
      statusText: isEn ? 'Needs Iron • Take red tablet' : 'थोड़ा कम • रोज़ लाल गोली लें',
      statusType: 'warning',
      date: isEn ? 'Checked 20 Oct' : 'जांच: 20 अक्टूबर'
    },
    {
      id: 'bp',
      icon: Activity,
      label: isEn ? 'Blood Pressure (BP)' : 'ब्लड प्रेशर (BP)',
      value: '118 / 76',
      statusText: isEn ? 'Normal & Safe' : 'बिल्कुल सामान्य',
      statusType: 'success',
      date: isEn ? 'Checked 20 Oct' : 'जांच: 20 अक्टूबर'
    },
    {
      id: 'weight',
      icon: Scale,
      label: isEn ? 'Weight' : 'वजन',
      value: '52 kg',
      statusText: isEn ? 'Healthy Growth' : 'स्वस्थ वजन',
      statusType: 'success',
      date: isEn ? 'Checked 20 Oct' : 'जांच: 20 अक्टूबर'
    }
  ];

  // Simple Checkup History (Completed vs Upcoming)
  const checkupHistory = [
    {
      id: 1,
      done: true,
      title: isEn ? 'Td-1 Vaccine & Registration' : 'टीडी-1 टीका व पंजीकरण',
      place: isEn ? 'Rampur Health Centre' : 'रामपुर स्वास्थ्य केंद्र',
      date: isEn ? 'Completed • 12 Oct' : 'पूर्ण • 12 अक्टूबर'
    },
    {
      id: 2,
      done: false,
      title: isEn ? 'ANC-1 Checkup & Blood Test' : 'पहली जांच व खून टेस्ट',
      place: isEn ? 'Rampur Health Centre' : 'रामपुर स्वास्थ्य केंद्र',
      date: isEn ? 'Upcoming • 5 Nov' : 'आने वाला • 5 नवंबर'
    }
  ];

  const handleShareDoc = (doc) => {
    requestShareWithConsent({
      itemLabelEn: doc.titleEn || doc.title,
      itemLabelHi: doc.title,
      recipientEn: 'ASHA Didi (Sunita Devi)',
      recipientHi: 'आशा दीदी (सुनीता देवी)'
    });
  };

  const handleToggleConsent = (key, labelEn, labelHi) => {
    const nextVal = !consent[key];
    setConsent(prev => ({ ...prev, [key]: nextVal }));
    showFeedback(
      isEn
        ? `${labelEn}: ${nextVal ? 'Allowed' : 'Turned Off'}`
        : `${labelHi}: ${nextVal ? 'चालू किया गया' : 'बंद किया गया'}`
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
      {/* Header */}
      <div>
        <h1 className="rural-heading">{isEn ? 'Health Records' : 'स्वास्थ्य रिकॉर्ड्स'}</h1>
        <p className="rural-body" style={{ fontSize: '16.5px', marginTop: '2px' }}>
          {isEn ? 'Simple view of your tests & checkups' : 'आपकी जांच और चेकअप की सरल जानकारी'}
        </p>
      </div>

      {/* 1. Simple Record Cards: Blood Test, BP, Weight */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {vitalCards.map((item) => {
          const IconComponent = item.icon;
          const isWarn = item.statusType === 'warning';
          const isFocused = recordFocus.focusedId === item.id;
          return (
            <div
              key={item.id}
              ref={recordFocus.registerItem(item.id)}
              onClick={() => recordFocus.setFocusedId(item.id)}
              className={`rural-card focus-card-item ${isFocused ? (isWarn ? 'is-focused-amber' : 'is-focused-green') : ''}`}
              style={{
                margin: 0,
                padding: isFocused ? '20px 22px' : '18px 20px',
                borderLeft: `5px solid ${isWarn ? 'var(--color-warning)' : 'var(--color-success)'}`,
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '16px',
                      background: isWarn ? 'var(--color-warning-bg)' : 'var(--color-success-bg)',
                      color: isWarn ? 'var(--color-warning)' : 'var(--color-success)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    <IconComponent size={24} />
                  </div>
                  <div>
                    <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--deep-navy)', lineHeight: 1.2 }}>
                      {item.label}
                    </div>
                    <div style={{ fontSize: '14.5px', color: 'var(--text-secondary)', fontWeight: 600 }}>
                      {item.date}
                    </div>
                  </div>
                </div>

                <div style={{ fontSize: '21px', fontWeight: 800, color: 'var(--deep-navy)', whiteSpace: 'nowrap' }}>
                  {item.value}
                </div>
              </div>

              {/* Understandable Visual Status Indicator */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  padding: '6px 14px',
                  borderRadius: '14px',
                  background: isWarn ? 'var(--color-warning-bg)' : 'var(--color-success-bg)',
                  color: isWarn ? 'var(--color-warning)' : 'var(--color-success)',
                  fontSize: '15px',
                  fontWeight: 800
                }}
              >
                {isWarn ? <AlertTriangle size={17} /> : <CheckCircle2 size={17} />}
                <span>{item.statusText}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 2. Checkup History */}
      <div
        ref={recordFocus.registerItem('history')}
        onClick={() => recordFocus.setFocusedId('history')}
        className={`rural-card focus-card-item ${recordFocus.focusedId === 'history' ? 'is-focused' : ''}`}
        style={{
          margin: 0,
          padding: '20px',
          border: recordFocus.focusedId === 'history' ? '2.5px solid var(--primary-blue)' : '1.5px solid rgba(37, 118, 200, 0.14)'
        }}
      >
        <h2 className="rural-subheading" style={{ marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Calendar size={22} color="var(--primary-blue)" />
          <span>{isEn ? 'Checkup History' : 'चेकअप का इतिहास'}</span>
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {checkupHistory.map((item) => (
            <div
              key={item.id}
              style={{
                padding: '16px',
                borderRadius: '18px',
                background: item.done ? 'var(--color-success-bg)' : 'var(--color-warning-bg)',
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
                  color: item.done ? 'var(--color-success)' : 'var(--color-warning)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                {item.done ? <CheckCircle2 size={24} /> : <Clock size={24} />}
              </div>
              <div>
                <div style={{ fontSize: '17.5px', fontWeight: 800, color: 'var(--deep-navy)', lineHeight: 1.25 }}>
                  {item.title}
                </div>
                <div style={{ fontSize: '15px', fontWeight: 700, color: item.done ? 'var(--color-success)' : 'var(--color-warning)' }}>
                  {item.date}
                </div>
                <div style={{ fontSize: '14.5px', color: 'var(--text-secondary)', fontWeight: 600 }}>
                  {item.place}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Saved Reports & Prescriptions (with Explicit Consent Before Sharing) */}
      <div
        ref={recordFocus.registerItem('reports')}
        onClick={() => recordFocus.setFocusedId('reports')}
        className={`focus-card-item ${recordFocus.focusedId === 'reports' ? 'is-focused' : ''}`}
        style={{
          borderRadius: '26px',
          padding: recordFocus.focusedId === 'reports' ? '12px' : '2px',
          background: recordFocus.focusedId === 'reports' ? '#F0F7FF' : 'transparent'
        }}
      >
        <h2 className="rural-subheading" style={{ marginBottom: '12px', paddingLeft: '4px' }}>
          {isEn ? 'Saved Reports' : 'सहेजी गई पर्चियां व रिपोर्ट'}
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {healthRecords.map((doc) => (
            <div
              key={doc.id}
              className="rural-card"
              style={{
                margin: 0,
                padding: '18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '16px',
                    background: 'var(--powder-blue)',
                    color: 'var(--primary-blue)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <FileText size={24} />
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '17.5px', fontWeight: 800, color: 'var(--deep-navy)', lineHeight: 1.25 }}>
                    {isEn ? (doc.titleEn || doc.title) : doc.title}
                  </div>
                  <div style={{ fontSize: '15px', color: 'var(--text-secondary)', fontWeight: 600, marginTop: '2px' }}>
                    {isEn ? (doc.dateEn || doc.date) : doc.date}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setSelectedDoc(doc)}
                  className="btn-secondary"
                  style={{ flex: 1, minHeight: '48px', fontSize: '16px', borderRadius: '16px' }}
                >
                  <Eye size={19} />
                  <span>{isEn ? 'View' : 'देखें'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleShareDoc(doc)}
                  className="btn-secondary"
                  style={{ flex: 1, minHeight: '48px', fontSize: '16px', borderRadius: '16px' }}
                >
                  <Share2 size={19} />
                  <span>{isEn ? 'Share' : 'साझा करें'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Personal Health Sharing Consent Controls */}
      <div className="rural-card m-card-blush" style={{ margin: 0, padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
          <ShieldCheck size={22} color="var(--warm-rose-dark)" />
          <h2 className="rural-subheading" style={{ fontSize: '19px' }}>
            {isEn ? 'Your Privacy & Consent' : 'आपकी गोपनीयता व अनुमति'}
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <button
            type="button"
            onClick={() => handleToggleConsent('ashaSharing', 'Share with ASHA Didi', 'आशा दीदी के साथ साझा')}
            style={{
              width: '100%',
              minHeight: '56px',
              background: '#FFFFFF',
              borderRadius: '18px',
              border: '1.5px solid rgba(65, 111, 152, 0.14)',
              padding: '12px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <UserCheck size={22} color="var(--primary-blue)" />
              <span style={{ fontSize: '16.5px', fontWeight: 800, color: 'var(--deep-navy)' }}>
                {isEn ? 'Share with ASHA Didi' : 'आशा दीदी के साथ साझा करें'}
              </span>
            </div>
            <span
              style={{
                padding: '5px 12px',
                borderRadius: '12px',
                fontSize: '14px',
                fontWeight: 800,
                background: consent.ashaSharing ? 'var(--color-success-bg)' : '#EDF2F7',
                color: consent.ashaSharing ? 'var(--color-success)' : 'var(--text-secondary)'
              }}
            >
              {consent.ashaSharing ? (isEn ? 'ON' : 'चालू') : (isEn ? 'OFF' : 'बंद')}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleToggleConsent('familySharing', 'Share with Family', 'परिवार के साथ साझा')}
            style={{
              width: '100%',
              minHeight: '56px',
              background: '#FFFFFF',
              borderRadius: '18px',
              border: '1.5px solid rgba(65, 111, 152, 0.14)',
              padding: '12px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Users size={22} color="var(--warm-rose-dark)" />
              <span style={{ fontSize: '16.5px', fontWeight: 800, color: 'var(--deep-navy)' }}>
                {isEn ? 'Share with Family' : 'परिवार के साथ साझा करें'}
              </span>
            </div>
            <span
              style={{
                padding: '5px 12px',
                borderRadius: '12px',
                fontSize: '14px',
                fontWeight: 800,
                background: consent.familySharing ? 'var(--color-success-bg)' : '#EDF2F7',
                color: consent.familySharing ? 'var(--color-success)' : 'var(--text-secondary)'
              }}
            >
              {consent.familySharing ? (isEn ? 'ON' : 'चालू') : (isEn ? 'OFF' : 'बंद')}
            </span>
          </button>
        </div>
      </div>

      {/* Single Primary Action: Add New Report Photo */}
      <button
        type="button"
        onClick={() => navigateTo(11)}
        className="btn-primary"
        style={{ minHeight: '58px', borderRadius: '22px', fontSize: '19px' }}
      >
        <PlusCircle size={22} />
        <span>{isEn ? 'Add Report Photo' : 'नई रिपोर्ट फ़ोटो जोड़ें'}</span>
      </button>

      {/* Clean Document Preview Modal */}
      {selectedDoc && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(19, 43, 66, 0.72)',
            backdropFilter: 'blur(6px)',
            zIndex: 180,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
          onClick={() => setSelectedDoc(null)}
        >
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: '28px',
              padding: '22px',
              width: '100%',
              maxWidth: '370px',
              boxShadow: 'var(--shadow-lg)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="rural-subheading" style={{ marginBottom: '6px' }}>
              {isEn ? (selectedDoc.titleEn || selectedDoc.title) : selectedDoc.title}
            </h3>
            <p className="rural-body" style={{ fontSize: '15.5px', marginBottom: '14px' }}>
              {isEn ? (selectedDoc.dateEn || selectedDoc.date) : selectedDoc.date}
            </p>

            <div style={{ height: '230px', borderRadius: '20px', overflow: 'hidden', marginBottom: '18px', background: '#FFFFFF', padding: '10px 6px 2px', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
              <img src={selectedDoc.imageUrl} alt={selectedDoc.title} style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center bottom' }} />
            </div>

            <button
              type="button"
              onClick={() => setSelectedDoc(null)}
              className="btn-primary"
              style={{ minHeight: '52px', borderRadius: '18px', fontSize: '18px' }}
            >
              <span>{isEn ? 'Close' : 'बंद करें'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
