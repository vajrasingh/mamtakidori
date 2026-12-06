import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { speechService } from '../services/speechService';
import {
  ArrowLeft,
  ArrowRight,
  Smartphone,
  ShieldCheck,
  Volume2,
  VolumeX,
  Mic,
  CheckCircle2,
  RefreshCw,
  Stethoscope,
  Heart,
  MessageSquare,
  Edit2
} from 'lucide-react';

export const Screen20LoginOTP = () => {
  const {
    navigateTo,
    language,
    setRole,
    setUserProfile,
    speakText,
    stopAudio,
    voiceCommandEnabled,
    setVoiceCommandEnabled
  } = useApp();

  const isEn = language === 'en';

  // Flow steps: 'role' -> 'phone' -> 'otp' -> 'voicePermission'
  const [selectedRole, setSelectedRole] = useState('mother');
  const [step, setStep] = useState('role');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpDigits, setOtpDigits] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [isSending, setIsSending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [showSmsBanner, setShowSmsBanner] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);

  const phoneInputRef = useRef(null);
  const inputRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];

  // Focus input smoothly when entering phone or otp steps
  useEffect(() => {
    if (step === 'phone') {
      const t = setTimeout(() => phoneInputRef.current?.focus(), 180);
      return () => clearTimeout(t);
    }
    if (step === 'otp') {
      const t = setTimeout(() => inputRefs[0].current?.focus(), 180);
      return () => clearTimeout(t);
    }
  }, [step]);

  // Resend countdown timer
  useEffect(() => {
    let interval = null;
    if (step === 'otp' && timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  // Step 1 -> Step 2: Select Role and go to Mobile Number entry
  const handleSelectRoleCard = (chosenRole) => {
    stopAudio();
    setSelectedRole(chosenRole);
    setPhoneNumber('');
    setOtpDigits(['', '', '', '']);
    setShowSmsBanner(false);
    setLoginSuccess(false);
    setStep('phone');
  };

  // Step 2 -> Step 3: Send OTP to entered mobile number
  const handleSendOtp = () => {
    if (phoneNumber.length < 10 || isSending) return;
    setIsSending(true);
    stopAudio();

    setTimeout(() => {
      setIsSending(false);
      setOtpDigits(['', '', '', '']);
      setStep('otp');
      setShowSmsBanner(true);
      setTimer(30);

      if (voiceCommandEnabled) {
        setTimeout(() => {
          speakText(isEn ? 'Your OTP code is 5 2 8 1.' : 'आपका ओटीपी कोड है 5 2 8 1');
        }, 400);
      }
    }, 600);
  };

  // Handle OTP digit changes
  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newDigits = [...otpDigits];
    newDigits[index] = value.slice(-1);
    setOtpDigits(newDigits);

    if (value && index < 3) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      inputRefs[index - 1].current?.focus();
    } else if (e.key === 'Enter' && otpDigits.every(Boolean)) {
      handleVerify();
    }
  };

  const handleAutoFillOtp = () => {
    setOtpDigits(['5', '2', '8', '1']);
  };

  // Step 3 -> Step 4: Verify OTP and ask Voice Command Permission
  const handleVerify = () => {
    if (otpDigits.some(d => !d) || isVerifying || loginSuccess) return;
    setIsVerifying(true);
    stopAudio();

    setTimeout(() => {
      setIsVerifying(false);
      setLoginSuccess(true);

      const formattedPhone = `+91 ${phoneNumber.slice(0, 5)} ${phoneNumber.slice(5)}`;

      if (selectedRole === 'asha') {
        setRole('asha');
        setUserProfile({
          name: 'सुनीता देवी',
          roleTitle: 'आशा कार्यकर्ता',
          phc: 'प्राथमिक स्वास्थ्य केंद्र, रामपुर',
          ashaName: 'सुनीता देवी',
          ashaPhone: formattedPhone,
          assignedMothers: 18,
          todayVisits: 3
        });
      } else {
        setRole('mother');
        setUserProfile({
          name: 'रानी देवी',
          phone: formattedPhone,
          week: 12,
          stage: '12वां सप्ताह (तिमाही 1)',
          dueDate: '5 नवंबर 2026',
          ashaName: 'सुनीता देवी',
          ashaPhone: '+91 98765 43210',
          doctorName: 'डॉ. प्रिया सिंह (CHC)',
          doctorPhone: '+91 94123 56789'
        });
      }

      setTimeout(() => {
        setStep('voicePermission');
      }, 400);
    }, 550);
  };

  // Step 4 -> Dashboard: Handle Voice Command Permission Choice
  const handleVoicePermissionChoice = (allowVoice) => {
    stopAudio();
    if (allowVoice) {
      speechService.unlockAudio();
      setVoiceCommandEnabled(true);
    } else {
      setVoiceCommandEnabled(false);
    }
    navigateTo(selectedRole === 'asha' ? 18 : 5);
  };

  // Back button handler
  const handleBack = () => {
    stopAudio();
    if (step === 'voicePermission') {
      setLoginSuccess(false);
      setStep('otp');
    } else if (step === 'otp') {
      setShowSmsBanner(false);
      setStep('phone');
    } else if (step === 'phone') {
      setStep('role');
    } else {
      navigateTo(2);
    }
  };

  const stepIndex = step === 'role' ? 1 : step === 'phone' ? 2 : step === 'otp' ? 3 : 4;
  const isAsha = selectedRole === 'asha';
  const accentColor = isAsha ? 'var(--color-success)' : 'var(--warm-rose-dark)';
  const accentGradient = isAsha
    ? 'linear-gradient(135deg, #3C866A 0%, #24684F 100%)'
    : 'linear-gradient(135deg, var(--primary-blue) 0%, #244C73 100%)';

  return (
    <div
      className="screen-fade-in"
      style={{
        padding: '16px 20px 28px',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100%'
      }}
    >
      {/* Top Bar: Back Button + Minimal Visual Step Progress */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
        <button
          onClick={handleBack}
          style={{
            background: 'var(--powder-blue)',
            border: 'none',
            borderRadius: '50%',
            width: '42px',
            height: '42px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'var(--deep-navy)',
            boxShadow: '0 4px 12px rgba(65, 111, 152, 0.12)'
          }}
          title={isEn ? 'Go Back' : 'पीछे जाएं'}
          aria-label={isEn ? 'Go Back' : 'पीछे जाएं'}
        >
          <ArrowLeft size={20} />
        </button>

        {/* Minimal Step Progress Pills */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }} aria-label="Login progress">
          {[1, 2, 3, 4].map((idx) => (
            <span
              key={idx}
              style={{
                width: idx === stepIndex ? '24px' : '8px',
                height: '8px',
                borderRadius: '999px',
                background: idx <= stepIndex ? 'var(--primary-blue)' : 'var(--powder-blue)',
                transition: 'all 0.25s ease'
              }}
            />
          ))}
        </div>

        {/* Spacer to keep dots centered */}
        <div style={{ width: '42px' }} />
      </div>

      {/* ================= STEP 1: CHOOSE LOGIN MODE (BIG VISUAL RURAL CARDS, NO MOBILE INPUT) ================= */}
      {step === 'role' && (
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <h1
              style={{
                fontSize: '26px',
                fontWeight: 800,
                color: 'var(--deep-navy)',
                margin: 0,
                lineHeight: 1.2
              }}
            >
              {isEn ? 'Choose Login' : 'लॉगिन चुनें'}
            </h1>
          </div>

          {/* Two Large Visual Cards Filling the Screen */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', flex: 1, justifyContent: 'center' }}>
            {/* Card 1: New Mother */}
            <button
              type="button"
              onClick={() => handleSelectRoleCard('mother')}
              style={{
                flex: 1,
                minHeight: '220px',
                width: '100%',
                borderRadius: '30px',
                border: '2px solid rgba(217, 145, 165, 0.28)',
                background: 'linear-gradient(155deg, #FFFFFF 0%, #FFF3F6 100%)',
                padding: '22px 20px',
                boxShadow: '0 14px 32px rgba(217, 145, 165, 0.2)',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '14px',
                position: 'relative',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease'
              }}
            >
              {/* Large Full-Fill New Mother Illustration + Floating Heart Icon */}
              <div style={{ position: 'relative', width: '172px', height: '172px' }}>
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '30px',
                    background: '#FCF8F1',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 0,
                    boxShadow: '0 10px 26px rgba(240, 98, 146, 0.22)',
                    overflow: 'hidden'
                  }}
                >
                  <img
                    src="/assets/maternal_joy_hero.jpg"
                    alt={isEn ? 'New Mother' : 'नई माँ'}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center center',
                      display: 'block'
                    }}
                  />
                </div>
                <div
                  style={{
                    position: 'absolute',
                    bottom: '2px',
                    right: '2px',
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--warm-rose) 0%, #C85E7D 100%)',
                    border: '3px solid white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    boxShadow: '0 4px 12px rgba(200, 94, 125, 0.4)'
                  }}
                >
                  <Heart size={18} fill="white" />
                </div>
              </div>

              {/* Minimal Bold Label + Arrow Pill */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '21px', fontWeight: 800, color: 'var(--deep-navy)' }}>
                  {isEn ? 'New Mother' : 'नई माँ'}
                </span>
                <span
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--warm-rose) 0%, #C85E7D 100%)',
                    color: 'white',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(200, 94, 125, 0.35)'
                  }}
                >
                  <ArrowRight size={18} />
                </span>
              </div>
            </button>

            {/* Card 2: ASHA Worker */}
            <button
              type="button"
              onClick={() => handleSelectRoleCard('asha')}
              style={{
                flex: 1,
                minHeight: '220px',
                width: '100%',
                borderRadius: '30px',
                border: '2px solid rgba(60, 134, 106, 0.24)',
                background: 'linear-gradient(155deg, #FFFFFF 0%, #EEFAF3 100%)',
                padding: '22px 20px',
                boxShadow: '0 14px 32px rgba(60, 134, 106, 0.16)',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '14px',
                position: 'relative',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease'
              }}
            >
              {/* Large Uncropped ASHA Illustration + Floating Stethoscope Icon */}
              <div style={{ position: 'relative', width: '172px', height: '172px' }}>
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '30px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'center',
                    padding: '10px 8px 2px',
                    boxShadow: '0 10px 24px rgba(21, 153, 87, 0.18)',
                    overflow: 'hidden'
                  }}
                >
                  <img
                    src="/assets/asha_didi_vector.jpg"
                    alt={isEn ? 'ASHA Worker' : 'आशा दीदी'}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      objectPosition: 'center bottom'
                    }}
                  />
                </div>
                <div
                  style={{
                    position: 'absolute',
                    bottom: '2px',
                    right: '2px',
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #3C866A 0%, #24684F 100%)',
                    border: '3px solid white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    boxShadow: '0 4px 12px rgba(36, 104, 79, 0.38)'
                  }}
                >
                  <Stethoscope size={18} />
                </div>
              </div>

              {/* Minimal Bold Label + Arrow Pill */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '21px', fontWeight: 800, color: 'var(--deep-navy)' }}>
                  {isEn ? 'ASHA Worker' : 'आशा दीदी'}
                </span>
                <span
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #3C866A 0%, #24684F 100%)',
                    color: 'white',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(36, 104, 79, 0.35)'
                  }}
                >
                  <ArrowRight size={18} />
                </span>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* ================= STEP 2: ENTER MOBILE NUMBER ================= */}
      {step === 'phone' && (
        <div className="screen-fade-in" style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center' }}>
          <div
            style={{
              background: 'white',
              borderRadius: '30px',
              padding: '28px 22px 26px',
              boxShadow: '0 12px 34px rgba(65, 111, 152, 0.1)',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            {/* Selected Role Visual + Phone Badge */}
            <div style={{ position: 'relative', width: '144px', height: '144px', marginBottom: '14px' }}>
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '28px',
                  background: isAsha ? '#FFFFFF' : '#FCF8F1',
                  display: 'flex',
                  alignItems: isAsha ? 'flex-end' : 'center',
                  justifyContent: 'center',
                  padding: isAsha ? '10px 6px 2px' : 0,
                  boxShadow: '0 8px 22px rgba(37, 118, 200, 0.12)',
                  overflow: 'hidden'
                }}
              >
                <img
                  src={isAsha ? '/assets/asha_didi_vector.jpg' : '/assets/maternal_joy_hero.jpg'}
                  alt={isAsha ? 'ASHA Worker' : 'New Mother'}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: isAsha ? 'contain' : 'cover',
                    objectPosition: isAsha ? 'center bottom' : 'center center',
                    display: 'block'
                  }}
                />
              </div>
              <div
                style={{
                  position: 'absolute',
                  bottom: '0',
                  right: '0',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: accentGradient,
                  border: '3px solid white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  boxShadow: '0 4px 12px rgba(23, 54, 83, 0.25)'
                }}
              >
                <Smartphone size={17} />
              </div>
            </div>

            {/* Minimal Role Tag */}
            <span
              style={{
                fontSize: '12px',
                fontWeight: 800,
                color: accentColor,
                background: isAsha ? 'var(--color-success-bg)' : 'var(--soft-blush)',
                padding: '4px 14px',
                borderRadius: '14px',
                marginBottom: '10px'
              }}
            >
              {isAsha ? (isEn ? 'ASHA Worker' : 'आशा दीदी') : (isEn ? 'New Mother' : 'नई माँ')}
            </span>

            <h2 style={{ fontSize: '23px', fontWeight: 800, color: 'var(--deep-navy)', margin: '0 0 22px' }}>
              {isEn ? 'Mobile Number' : 'मोबाइल नंबर'}
            </h2>

            {/* Large Rural-Friendly Mobile Input */}
            <div
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                height: '64px',
                borderRadius: '20px',
                padding: '0 16px',
                background: '#F7FAFD',
                border: phoneNumber.length === 10 ? '2px solid var(--primary-blue)' : '2px solid var(--powder-blue)',
                marginBottom: '10px',
                transition: 'border-color 0.2s ease'
              }}
            >
              <span
                style={{
                  fontSize: '18px',
                  fontWeight: 800,
                  color: 'var(--primary-blue)',
                  marginRight: '10px',
                  paddingRight: '10px',
                  borderRight: '1.5px solid var(--powder-blue)',
                  whiteSpace: 'nowrap'
                }}
              >
                🇮🇳 +91
              </span>
              <input
                ref={phoneInputRef}
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && phoneNumber.length === 10) handleSendOtp();
                }}
                placeholder="9876543210"
                style={{
                  flex: 1,
                  minWidth: 0,
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  fontSize: '22px',
                  fontWeight: 800,
                  color: 'var(--deep-navy)',
                  letterSpacing: '1.5px'
                }}
              />
            </div>

            {/* Minimal Digit Progress Counter */}
            <div
              style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'flex-end',
                fontSize: '12px',
                fontWeight: 700,
                color: phoneNumber.length === 10 ? 'var(--color-success)' : 'var(--text-muted)',
                marginBottom: '20px'
              }}
            >
              {phoneNumber.length} / 10
            </div>

            {/* Send OTP CTA */}
            <button
              type="button"
              onClick={handleSendOtp}
              disabled={phoneNumber.length < 10 || isSending}
              className="btn-primary"
              style={{
                width: '100%',
                minHeight: '58px',
                borderRadius: '22px',
                fontSize: '18px',
                background: accentGradient,
                opacity: phoneNumber.length < 10 ? 0.45 : 1,
                boxShadow: phoneNumber.length === 10 ? '0 10px 24px rgba(65, 111, 152, 0.28)' : 'none'
              }}
            >
              {isSending ? (
                <>
                  <RefreshCw size={20} style={{ animation: 'spin-clockwise 1s linear infinite' }} />
                  <span>{isEn ? 'Sending OTP...' : 'ओटीपी भेजा जा रहा है...'}</span>
                </>
              ) : (
                <>
                  <span>{isEn ? 'Send OTP' : 'ओटीपी भेजें'}</span>
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* ================= STEP 3: ENTER 4-DIGIT OTP ================= */}
      {step === 'otp' && (
        <div className="screen-fade-in" style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          {/* Compact Simulated SMS Banner */}
          {showSmsBanner && (
            <div
              style={{
                background: 'linear-gradient(135deg, var(--deep-navy) 0%, #1e4569 100%)',
                color: 'white',
                borderRadius: '18px',
                padding: '12px 16px',
                marginBottom: '18px',
                boxShadow: '0 8px 24px rgba(23, 54, 83, 0.22)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '10px',
                animation: 'fadeIn 0.3s ease-out'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.16)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <MessageSquare size={17} color="var(--soft-blush)" />
                </div>
                <div style={{ fontSize: '13px', fontWeight: 700 }}>
                  {isEn ? 'SMS OTP:' : 'एसएमएस ओटीपी:'}{' '}
                  <strong style={{ fontSize: '17px', letterSpacing: '2px', color: '#FFFFFF' }}>5281</strong>
                </div>
              </div>
              <button
                type="button"
                onClick={handleAutoFillOtp}
                style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '6px 12px',
                  color: 'white',
                  fontSize: '12px',
                  fontWeight: 800,
                  cursor: 'pointer'
                }}
              >
                {isEn ? 'Fill' : 'भरें'}
              </button>
            </div>
          )}

          {/* OTP Verification Card */}
          <div
            style={{
              background: 'white',
              borderRadius: '30px',
              padding: '28px 20px 26px',
              boxShadow: '0 12px 34px rgba(65, 111, 152, 0.1)',
              textAlign: 'center',
              marginTop: 'auto',
              marginBottom: 'auto'
            }}
          >
            <div
              style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                background: isAsha ? 'var(--color-success-bg)' : 'var(--powder-blue)',
                color: isAsha ? 'var(--color-success)' : 'var(--primary-blue)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 14px',
                boxShadow: '0 6px 18px rgba(65, 111, 152, 0.14)'
              }}
            >
              <ShieldCheck size={36} />
            </div>

            <h2 style={{ fontSize: '23px', fontWeight: 800, color: 'var(--deep-navy)', margin: '0 0 6px' }}>
              {isEn ? 'Enter OTP' : 'ओटीपी डालें'}
            </h2>

            {/* Phone Number + Edit Action */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '24px',
                background: '#F4F8FC',
                padding: '6px 14px',
                borderRadius: '14px'
              }}
            >
              <span style={{ fontSize: '14px', fontWeight: 800, color: 'var(--deep-navy)', letterSpacing: '0.5px' }}>
                +91 {phoneNumber}
              </span>
              <button
                type="button"
                onClick={() => {
                  setShowSmsBanner(false);
                  setStep('phone');
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--primary-blue)',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '2px'
                }}
                title={isEn ? 'Edit number' : 'नंबर बदलें'}
                aria-label={isEn ? 'Edit number' : 'नंबर बदलें'}
              >
                <Edit2 size={14} />
              </button>
            </div>

            {/* 4 Large OTP Digit Boxes */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '20px' }}>
              {otpDigits.map((digit, idx) => (
                <input
                  key={idx}
                  ref={inputRefs[idx]}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  style={{
                    width: '62px',
                    height: '66px',
                    borderRadius: '18px',
                    border: digit ? '2px solid var(--primary-blue)' : '2px solid var(--powder-blue)',
                    background: digit ? 'var(--powder-blue-light)' : '#F8FBFE',
                    fontSize: '26px',
                    fontWeight: 800,
                    textAlign: 'center',
                    color: 'var(--deep-navy)',
                    outline: 'none',
                    boxShadow: digit ? '0 6px 16px rgba(65, 111, 152, 0.16)' : 'none',
                    transition: 'all 0.2s ease'
                  }}
                />
              ))}
            </div>

            {/* Resend Timer */}
            <div style={{ marginBottom: '22px', fontSize: '13px', fontWeight: 700, color: 'var(--text-muted)' }}>
              {timer > 0 ? (
                <span>{isEn ? `Resend in ${timer}s` : `${timer} सेकंड में फिर भेजें`}</span>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setTimer(30);
                    setShowSmsBanner(true);
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--primary-blue)',
                    fontWeight: 800,
                    fontSize: '13.5px',
                    cursor: 'pointer'
                  }}
                >
                  {isEn ? 'Resend OTP' : 'ओटीपी फिर भेजें'}
                </button>
              )}
            </div>

            {/* Verify Button */}
            <button
              type="button"
              onClick={handleVerify}
              disabled={otpDigits.some(d => !d) || isVerifying || loginSuccess}
              className="btn-primary"
              style={{
                width: '100%',
                minHeight: '58px',
                borderRadius: '22px',
                fontSize: '18px',
                background: loginSuccess ? 'var(--color-success)' : accentGradient,
                opacity: otpDigits.some(d => !d) ? 0.45 : 1,
                boxShadow: otpDigits.every(Boolean) ? '0 10px 24px rgba(65, 111, 152, 0.28)' : 'none'
              }}
            >
              {loginSuccess ? (
                <>
                  <CheckCircle2 size={22} />
                  <span>{isEn ? 'Verified' : 'सत्यापित'}</span>
                </>
              ) : isVerifying ? (
                <>
                  <RefreshCw size={20} style={{ animation: 'spin-clockwise 1s linear infinite' }} />
                  <span>{isEn ? 'Verifying...' : 'जांच हो रही है...'}</span>
                </>
              ) : (
                <>
                  <span>{isEn ? 'Verify' : 'सत्यापित करें'}</span>
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* ================= STEP 4: VOICE COMMAND PERMISSION ================= */}
      {step === 'voicePermission' && (
        <div
          className="screen-fade-in"
          style={{
            background: 'white',
            borderRadius: '30px',
            padding: '30px 22px 26px',
            boxShadow: '0 12px 34px rgba(65, 111, 152, 0.1)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            marginTop: 'auto',
            marginBottom: 'auto'
          }}
        >
          <div
            style={{
              width: '84px',
              height: '84px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--powder-blue) 0%, #E1EDF8 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--primary-blue)',
              marginBottom: '20px',
              boxShadow: '0 10px 24px rgba(65, 111, 152, 0.18)'
            }}
          >
            <Mic size={40} />
          </div>

          <h2
            style={{
              fontSize: '22px',
              fontWeight: 800,
              color: 'var(--deep-navy)',
              lineHeight: 1.35,
              margin: '0 0 26px'
            }}
          >
            {isEn
              ? 'Do you need voice command to help you operate the app?'
              : 'क्या आपको ऐप चलाने में मदद के लिए वॉइस कमांड चाहिए?'}
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
            <button
              type="button"
              onClick={() => handleVoicePermissionChoice(true)}
              style={{
                width: '100%',
                minHeight: '68px',
                borderRadius: '22px',
                border: 'none',
                background: 'linear-gradient(135deg, var(--primary-blue) 0%, #244C73 100%)',
                color: 'white',
                padding: '14px 18px',
                boxShadow: '0 8px 22px rgba(65, 111, 152, 0.25)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <Volume2 size={22} color="white" />
                </div>
                <span style={{ fontSize: '18px', fontWeight: 800 }}>
                  {isEn ? 'Yes, Enable Voice' : 'हाँ, वॉइस चालू करें'}
                </span>
              </div>
              <ArrowRight size={20} color="white" />
            </button>

            <button
              type="button"
              onClick={() => handleVoicePermissionChoice(false)}
              style={{
                width: '100%',
                minHeight: '68px',
                borderRadius: '22px',
                border: '2px solid var(--powder-blue)',
                background: '#F8FBFE',
                color: 'var(--deep-navy)',
                padding: '14px 18px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    background: 'var(--powder-blue)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--primary-blue)',
                    flexShrink: 0
                  }}
                >
                  <VolumeX size={22} />
                </div>
                <span style={{ fontSize: '18px', fontWeight: 800 }}>
                  {isEn ? 'No, Continue' : 'नहीं, आगे बढ़ें'}
                </span>
              </div>
              <ArrowRight size={20} color="var(--primary-blue)" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
