import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { useScrollFocus } from '../hooks/useScrollFocus';
import {
  Volume2,
  CheckCircle2,
  Clock,
  Calendar,
  Heart,
  Droplet,
  Pill,
  Moon,
  ArrowRight,
  Baby,
  Syringe,
  Utensils,
  ShieldCheck,
  Play,
  Pause,
  Film,
  BookOpen,
  Sparkles
} from 'lucide-react';

export const Screen08PregnancyWeek = () => {
  const { careStage, navigateTo, speakText, voiceCommandEnabled, language } = useApp();
  const isEn = language === 'en';

  const isNewborn = careStage === 'delivered';
  const isChildCare = careStage === 'childcare';
  const isPregnant = !isNewborn && !isChildCare;

  const [selectedStage, setSelectedStage] = useState(1);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [videoSeconds, setVideoSeconds] = useState(0);

  const journeyFocus = useScrollFocus('development', ['development', 'checkups', 'nextSteps']);

  // Reset stage & video progress smoothly when switching careStage or trimester
  useEffect(() => {
    setSelectedStage(1);
    setVideoSeconds(0);
    setIsVideoPlaying(true);
  }, [careStage]);

  // Smooth looping 12-second animated baby video timeline (for Pregnancy Trimesters)
  useEffect(() => {
    if (!isPregnant || !isVideoPlaying) return;
    const interval = setInterval(() => {
      setVideoSeconds((prev) => (prev >= 12 ? 0 : +(prev + 0.25).toFixed(2)));
    }, 250);
    return () => clearInterval(interval);
  }, [isPregnant, isVideoPlaying, selectedStage]);

  // ================= 1. PREGNANCY JOURNEY (TRIMESTERS 1-3 WITH ANIMATED BABY VIDEO) =================
  const pregnancyStages = [
    {
      id: 1,
      shortLabel: isEn ? 'Trimester 1' : 'पहली तिमाही',
      subRange: isEn ? 'Mo 1–3' : 'माह 1–3',
      title: isEn ? 'First Trimester (Months 1–3)' : 'पहली तिमाही (माह 1–3)',
      image: '/assets/trimester_1_baby.jpg',
      videoCaption: isEn ? 'Month 1–3 • Heartbeat & tiny hands forming' : 'माह 1–3 • दिल की धड़कन व नन्हे हाथ',
      babySizePill: isEn ? '~5.5 cm • Heart beating' : '~5.5 सेमी • दिल धड़क रहा है',
      babyTitle: isEn ? 'Baby is forming heart & tiny hands' : 'शिशु का दिल और नन्हे हाथ-पैर बन रहे हैं',
      babySimple: isEn
        ? 'Your baby is curled safely inside the womb with a steady heartbeat and tiny fingers forming.'
        : 'आपका नन्हा शिशु गर्भ में सुरक्षित है। दिल की धड़कन शुरू हो चुकी है और नन्हीं उंगलियां बन रही हैं।',
      checkups: [
        {
          id: 'p1',
          done: true,
          title: isEn ? 'Registration & Td-1 Vaccine' : 'पंजीकरण और टीडी-1 टीका',
          date: isEn ? 'Completed • 12 Oct' : 'पूर्ण • 12 अक्टूबर'
        },
        {
          id: 'p2',
          done: false,
          title: isEn ? 'ANC-1 Blood & BP Checkup' : 'पहला चेकअप (खून व बीपी जांच)',
          date: isEn ? 'Upcoming • 5 Nov • Rampur PHC' : 'आने वाला • 5 नवंबर • रामपुर PHC'
        }
      ],
      nextSteps: [
        { icon: Pill, text: isEn ? 'Take 1 iron / folic acid tablet daily after meal' : 'खाने के बाद रोज़ 1 आयरन की गोली लें' },
        { icon: Droplet, text: isEn ? 'Drink clean water & eat home-cooked food' : 'साफ़ पानी पिएं और ताज़ा घर का भोजन करें' },
        { icon: Moon, text: isEn ? 'Rest in the afternoon, avoid heavy lifting' : 'दोपहर में आराम करें, भारी सामान न उठाएं' }
      ],
      audioHi: 'पहली तिमाही, महीना एक से तीन। शिशु का दिल और नन्हे हाथ-पैर बन रहे हैं। आपका अगला चेकअप पांच नवंबर को रामपुर स्वास्थ्य केंद्र में है। रोज़ आयरन गोली लें और आराम करें।',
      audioEn: 'First trimester, months 1 to 3. Your baby is forming a heart and tiny limbs. Your next checkup is on 5 November at Rampur PHC.'
    },
    {
      id: 2,
      shortLabel: isEn ? 'Trimester 2' : 'दूसरी तिमाही',
      subRange: isEn ? 'Mo 4–6' : 'माह 4–6',
      title: isEn ? 'Second Trimester (Months 4–6)' : 'दूसरी तिमाही (माह 4–6)',
      image: '/assets/trimester_2_baby.jpg',
      videoCaption: isEn ? 'Month 4–6 • Gentle baby kicks & face formed' : 'माह 4–6 • शिशु की हलचल व चेहरा विकसित',
      babySizePill: isEn ? '~25 cm • Active kicks' : '~25 सेमी • पहली हलचल',
      babyTitle: isEn ? 'Baby starts moving and kicking' : 'शिशु की पहली हलचल महसूस होगी',
      babySimple: isEn
        ? 'Your baby has a clear sweet face, hears your voice, and stretches little feet with gentle kicks.'
        : 'शिशु का प्यारा चेहरा बन चुका है। वह आपकी आवाज़ सुनता है और प्यारी हलचल करता है।',
      checkups: [
        {
          id: 'p3',
          done: false,
          title: isEn ? 'Ultrasound Scan (Month 5)' : 'अल्ट्रासाउंड जांच (5वां महीना)',
          date: isEn ? 'Upcoming • Month 5' : 'आने वाला • 5वां महीना'
        },
        {
          id: 'p4',
          done: false,
          title: isEn ? 'Td-2 Vaccine & Weight Check' : 'टीडी-2 टीका व वजन जांच',
          date: isEn ? 'Upcoming • Month 6' : 'आने वाला • 6वां महीना'
        }
      ],
      nextSteps: [
        { icon: Pill, text: isEn ? 'Continue daily iron and calcium tablets' : 'रोज़ आयरन और कैल्शियम की गोली लें' },
        { icon: Heart, text: isEn ? 'Notice your baby’s gentle movements daily' : 'रोज़ शिशु की हलचल पर ध्यान दें' },
        { icon: Droplet, text: isEn ? 'Eat green vegetables, dal, milk & fruits' : 'हरी सब्ज़ी, दाल, दूध और फल खाएं' }
      ],
      audioHi: 'दूसरी तिमाही, महीना चार से छह। इस समय शिशु की हलचल महसूस होती है। पांचवें महीने में अल्ट्रासाउंड और छठे महीने में वजन जांच जरूरी है।',
      audioEn: 'Second trimester, months 4 to 6. You will feel your baby move and kick. Plan your ultrasound in month 5.'
    },
    {
      id: 3,
      shortLabel: isEn ? 'Trimester 3' : 'तीसरी तिमाही',
      subRange: isEn ? 'Mo 7–9' : 'माह 7–9',
      title: isEn ? 'Third Trimester (Months 7–9)' : 'तीसरी तिमाही (माह 7–9)',
      image: '/assets/trimester_3_baby.jpg',
      videoCaption: isEn ? 'Month 7–9 • Full-term baby ready for safe birth' : 'माह 7–9 • पूर्ण विकसित शिशु जन्म के लिए तैयार',
      babySizePill: isEn ? '~49 cm • Ready for birth' : '~49 सेमी • प्रसव हेतु तैयार',
      babyTitle: isEn ? 'Baby is full-term & ready for birth' : 'शिशु सुरक्षित जन्म के लिए पूरी तरह तैयार',
      babySimple: isEn
        ? 'Your chubby baby curls snugly head-down, gains healthy weight, and gets ready to meet you.'
        : 'आपका स्वस्थ शिशु पूरी तरह विकसित होकर जन्म के लिए तैयार है। अस्पताल बैग और 108 नंबर तैयार रखें।',
      checkups: [
        {
          id: 'p5',
          done: false,
          title: isEn ? 'ANC-3 & Blood Pressure Check' : 'तीसरी जांच व बीपी चेकअप',
          date: isEn ? 'Upcoming • Month 7–8' : 'आने वाला • 7–8वां महीना'
        },
        {
          id: 'p6',
          done: false,
          title: isEn ? 'Hospital Delivery Planning with ASHA' : 'आशा दीदी के साथ अस्पताल प्रसव योजना',
          date: isEn ? 'Upcoming • Month 9' : 'आने वाला • 9वां महीना'
        }
      ],
      nextSteps: [
        { icon: Calendar, text: isEn ? 'Keep hospital bag & health card ready' : 'अस्पताल का बैग और स्वास्थ्य कार्ड तैयार रखें' },
        { icon: Heart, text: isEn ? 'Count baby kicks every day' : 'रोज़ शिशु की हलचल गिनें' },
        { icon: Moon, text: isEn ? 'Sleep on your left side for comfort' : 'आराम के लिए बाईं करवट सोएं' }
      ],
      audioHi: 'तीसरी तिमाही, महीना सात से नौ। शिशु पूरी तरह विकसित होकर जन्म के लिए तैयार है। आशा दीदी के साथ सुरक्षित अस्पताल प्रसव की योजना बनाएं।',
      audioEn: 'Third trimester, months 7 to 9. Your full-term baby is ready for a safe birth. Plan your hospital delivery with ASHA Didi.'
    }
  ];

  // ================= 2. NEW MOTHER CARE JOURNEY (BIRTH TO AGE 1 — 3 STAGES) =================
  const newbornStages = [
    {
      id: 1,
      shortLabel: isEn ? '0–3 Months' : 'जन्म–3 माह',
      subRange: isEn ? 'Newborn' : 'नवजात',
      title: isEn ? 'Birth to 3 Months (Newborn Care)' : 'जन्म से 3 माह (नवजात देखभाल)',
      image: '/assets/mother_holding_newborn.jpg',
      babyTitle: isEn ? 'Newborn bonding & first vaccines' : 'नवजात की सुरक्षा और शुरुआती टीके',
      babySimple: isEn
        ? 'Your baby knows your voice and warmth. Only mother’s milk gives full nutrition and protection.'
        : 'शिशु आपकी आवाज़ और स्पर्श पहचानता है। केवल माँ का दूध शिशु को पूरी ताकत और सुरक्षा देता है।',
      checkups: [
        {
          id: 'b1',
          done: true,
          title: isEn ? 'At Birth: BCG, Polio-0 & Hep-B Injections' : 'जन्म पर: बीसीजी, पोलियो व हेपेटाइटिस-बी टीका',
          date: isEn ? 'Done at Birth • Hospital / PHC' : 'जन्म के समय पूर्ण • अस्पताल / PHC'
        },
        {
          id: 'b2',
          done: true,
          title: isEn ? 'ASHA Home Visits (Days 3, 7, 14, 28)' : 'आशा दीदी घर पर जांच (दिन 3, 7, 14, 28)',
          date: isEn ? 'Weight, warmth, feeding & cord check' : 'वजन, तापमान, स्तनपान व नाभि की जांच'
        },
        {
          id: 'b3',
          done: false,
          title: isEn ? '6 & 10 Week Vaccines (Penta 1 & 2, Polio, Rota)' : '6 व 10 सप्ताह के टीके (पेंटा 1-2, पोलियो, रोटा)',
          date: isEn ? 'Upcoming • Free at Health Centre' : 'आने वाला • स्वास्थ्य केंद्र पर मुफ़्त'
        }
      ],
      nextSteps: [
        { icon: Heart, text: isEn ? 'Give only mother’s milk — no water, honey, or ghutti' : 'केवल माँ का दूध पिलाएं — पानी, शहद या घुट्टी न दें' },
        { icon: ShieldCheck, text: isEn ? 'Keep baby warm & umbilical cord clean and dry' : 'शिशु को गरम रखें और नाभि को साफ़ व सूखा रखें' },
        { icon: Pill, text: isEn ? 'Mother: eat warm meals & take daily Iron + Calcium' : 'माँ गरम पौष्टिक खाना खाएं और आयरन-कैल्शियम लें' }
      ],
      audioHi: 'जन्म से तीन माह तक नवजात देखभाल। जन्म पर बीसीजी, पोलियो और हेपेटाइटिस-बी टीका जरूरी है। छह और दस सप्ताह पर अगले टीके लगवाएं।',
      audioEn: 'Birth to 3 months newborn care. Birth vaccines BCG, Polio, and Hepatitis B protect your baby.'
    },
    {
      id: 2,
      shortLabel: isEn ? '4–6 Months' : '4–6 माह',
      subRange: isEn ? 'First Food' : 'पहला आहार',
      title: isEn ? '4 to 6 Months (Vaccines & First Food)' : '4 से 6 माह (टीके व पहला ऊपरी आहार)',
      image: '/assets/baby_4_6_months.jpg',
      babyTitle: isEn ? 'Smiling, rolling & ready for soft food at 6 months' : 'मुस्कुराना, करवट लेना और 6 माह में ऊपरी आहार',
      babySimple: isEn
        ? 'Your baby laughs, holds head steady, and rolls over. After full 6 months, start soft mashed home food.'
        : 'शिशु खिलखिलाकर हँसता है और गर्दन संभालता है। पूरे 6 माह होने पर माँ के दूध के साथ नरम घर का खाना शुरू करें।',
      checkups: [
        {
          id: 'b4',
          done: false,
          title: isEn ? '14-Week Vaccines (Penta-3, Polio-3, Rota-3, IPV-2)' : '14 सप्ताह के टीके (पेंटा-3, पोलियो-3, रोटा-3, IPV)',
          date: isEn ? 'At 3.5–4 Months • Free at PHC' : 'साढ़े 3–4 माह पर • PHC पर मुफ़्त'
        },
        {
          id: 'b5',
          done: false,
          title: isEn ? '6-Month Growth, Weight & Feeding Checkup' : '6 माह पर वजन, विकास व आहार जांच',
          date: isEn ? 'At 6 Months • Anganwadi / PHC' : '6 माह पूरे होने पर • आंगनवाड़ी / PHC'
        }
      ],
      nextSteps: [
        { icon: Heart, text: isEn ? 'Only breastmilk until 6 months are completed' : 'पूरे 6 माह होने तक केवल माँ का दूध पिलाएं' },
        { icon: Utensils, text: isEn ? 'At 6 months: start mashed dal, khichdi, or banana' : '6 माह पर मसली दाल, खिचड़ी या पका केला शुरू करें' },
        { icon: Droplet, text: isEn ? 'Wash hands with soap before making baby food' : 'शिशु का खाना बनाने से पहले साबुन से हाथ धोएं' }
      ],
      audioHi: 'चार से छह माह की देखभाल। चौदह सप्ताह के टीके लगवाएं और छह माह पूरे होने पर मसली दाल व खिचड़ी शुरू करें।',
      audioEn: '4 to 6 months baby care. Complete 14-week vaccines and start soft mashed food at 6 months.'
    },
    {
      id: 3,
      shortLabel: isEn ? '7–12 Months' : '7–12 माह',
      subRange: isEn ? 'Up to 1 Yr' : '1 वर्ष तक',
      title: isEn ? '7 to 12 Months (Up to Age 1)' : '7 से 12 माह (1 वर्ष तक)',
      image: '/assets/baby_7_12_months.jpg',
      babyTitle: isEn ? 'Crawling, first steps & Age-1 protection' : 'घुटनों के बल चलना, पहला कदम और 1 वर्ष के टीके',
      babySimple: isEn
        ? 'Your baby sits, crawls, eats 3–4 small meals daily, and gets key 9-month vaccines before turning 1.'
        : 'शिशु बैठने व चलने लगता है। दिन में 3–4 बार नरम घर का खाना दें और 9 माह के जरूरी टीके लगवाएं।',
      checkups: [
        {
          id: 'b7',
          done: false,
          title: isEn ? '9-Month Vaccines (MR-1 Measles-Rubella & PCV Booster)' : '9 माह के टीके (खसरा-रूबेला MR-1 व पीसीवी बूस्टर)',
          date: isEn ? 'At 9 Months • Mandatory & Free' : '9 माह पर • अत्यंत जरूरी व मुफ़्त'
        },
        {
          id: 'b8',
          done: false,
          title: isEn ? 'Vitamin A First Dose (Oral Drops)' : 'विटामिन-ए की पहली खुराक (दवा की बूंदें)',
          date: isEn ? 'At 9 Months • Protects Eyes & Immunity' : '9 माह पर • आँखों और रोग प्रतिरोधक क्षमता के लिए'
        },
        {
          id: 'b9',
          done: false,
          title: isEn ? 'Age 1 Full Weight, Height & Milestone Check' : '1 वर्ष पूरा होने पर संपूर्ण वजन व विकास जांच',
          date: isEn ? 'At 12 Months • PHC / Anganwadi' : '12 माह पर • स्वास्थ्य केंद्र / आंगनवाड़ी'
        }
      ],
      nextSteps: [
        { icon: Utensils, text: isEn ? 'Give 3–4 small bowls of thick mashed food + breastmilk' : 'दिन में 3–4 कटोरी गाढ़ा मसला भोजन व माँ का दूध दें' },
        { icon: Syringe, text: isEn ? 'Do not miss 9-month Measles (MR-1) & Vitamin A' : '9 माह का खसरा टीका और विटामिन-ए बिल्कुल न छोड़ें' },
        { icon: Calendar, text: isEn ? 'Keep Mother-Child (MCP) Card safe for every visit' : 'हर जांच पर मातृ-शिशु सुरक्षा कार्ड साथ रखें' }
      ],
      audioHi: 'सात से बारह माह यानी एक वर्ष तक की देखभाल। नौवें महीने में खसरा रूबेला का टीका और विटामिन ए की पहली खुराक जरूर दिलाएं।',
      audioEn: '7 to 12 months up to age 1. Get the 9-month Measles-Rubella vaccine and Vitamin A drops.'
    }
  ];

  // ================= 3. CHILD-CARE SUPPORT JOURNEY (1 TO 6 YEARS — VACCINES, FOOD & GROWTH) =================
  const childCareStages = [
    {
      id: 1,
      shortLabel: isEn ? '1–2 Years' : '1–2 वर्ष',
      subRange: isEn ? 'Toddler' : 'चलना-बोलना',
      title: isEn ? '1 to 2 Years (Booster Vaccines & Meals)' : '1 से 2 वर्ष (बूस्टर टीके व परिवार भोजन)',
      image: '/assets/baby_7_12_months.jpg',
      babyTitle: isEn ? 'Walking, first words & eating family meals' : 'चलना, पहला शब्द बोलना और घर का भोजन',
      babySimple: isEn
        ? 'Your toddler walks steadily, speaks simple words, and shares nutritious family meals 3–4 times a day.'
        : 'बच्चा चलने और बोलने लगता है। अब वह दिन में 3–4 बार घर का बना पौष्टिक भोजन खा सकता है।',
      checkups: [
        {
          id: 'c1',
          done: false,
          title: isEn ? '16–24 Month Boosters (DPT-B1, MR-2, OPV Booster)' : '16–24 माह के बूस्टर टीके (DPT-B1, MR-2, पोलियो)',
          date: isEn ? 'Mandatory • Free at PHC / Anganwadi' : 'अत्यंत जरूरी • स्वास्थ्य केंद्र पर मुफ़्त'
        },
        {
          id: 'c2',
          done: false,
          title: isEn ? 'Vitamin A Oral Dose (Every 6 Months)' : 'विटामिन-ए की खुराक (हर 6 महीने में)',
          date: isEn ? 'At 18 & 24 Months • Eyes & Immunity' : '18 व 24 माह पर • आँखों व ताकत के लिए'
        }
      ],
      nextSteps: [
        { icon: Utensils, text: isEn ? 'Feed 3 full family meals + 2 healthy snacks (banana, dal, milk)' : 'दिन में 3 बार घर का भोजन + 2 पौष्टिक नाश्ते (फल, दूध) दें' },
        { icon: Syringe, text: isEn ? 'Complete 16–24 month DPT & Measles-2 boosters on time' : '16–24 माह के बूस्टर टीके समय पर लगवाएं' },
        { icon: Heart, text: isEn ? 'Talk, sing & play together to help speech grow' : 'बोलना सिखाने के लिए बच्चे से खूब बात करें व खेलें' }
      ],
      audioHi: 'एक से दो वर्ष बाल देखभाल। सोलह से चौबीस महीने में डीपीटी और खसरा का दूसरा बूस्टर टीका जरूर लगवाएं। दिन में तीन बार घर का पौष्टिक भोजन दें।',
      audioEn: '1 to 2 years child care. Complete the 16 to 24 month DPT and Measles booster vaccines and serve 3 family meals plus 2 healthy snacks daily.'
    },
    {
      id: 2,
      shortLabel: isEn ? '2–4 Years' : '2–4 वर्ष',
      subRange: isEn ? 'Pre-School' : 'आंगनवाड़ी',
      title: isEn ? '2 to 4 Years (Active Play & Nutrition)' : '2 से 4 वर्ष (खेलकूद, पोषण व वृद्धि)',
      image: '/assets/child_care_support.jpg',
      babyTitle: isEn ? 'Running, speaking clearly & Anganwadi play' : 'दौड़ना, साफ़ बोलना और आंगनवाड़ी खेलकूद',
      babySimple: isEn
        ? 'Your child grows quickly in height and language. Regular weight checks and iron-rich food keep energy high.'
        : 'इस उम्र में बच्चे की लंबाई और समझ तेजी से बढ़ती है। नियमित वजन जांच और आयरन युक्त आहार जरूरी है।',
      checkups: [
        {
          id: 'c3',
          done: false,
          title: isEn ? 'Vitamin A Drops & Deworming (Every 6 Months)' : 'विटामिन-ए व पेट के कीड़ों की दवा (हर 6 माह)',
          date: isEn ? 'Free at Anganwadi / PHC' : 'आंगनवाड़ी व PHC पर मुफ़्त'
        },
        {
          id: 'c4',
          done: false,
          title: isEn ? 'Monthly Height & Weight Growth Check' : 'मासिक लंबाई और वजन विकास जांच',
          date: isEn ? 'Anganwadi Centre • Free Nutrition Support' : 'आंगनवाड़ी केंद्र • मुफ़्त पोषण सहायता'
        }
      ],
      nextSteps: [
        { icon: Utensils, text: isEn ? 'Give dal, green vegetables, milk/curd & seasonal fruits daily' : 'रोज़ दाल, हरी सब्ज़ी, दूध-दही और मौसमी फल दें' },
        { icon: Droplet, text: isEn ? 'Teach handwashing with soap before meals & after play' : 'खाने से पहले और खेल के बाद साबुन से हाथ धोना सिखाएं' },
        { icon: Sparkles, text: isEn ? 'Send child to Anganwadi for joyful songs & early learning' : 'खेल और प्रारंभिक सीखने के लिए आंगनवाड़ी भेजें' }
      ],
      audioHi: 'दो से चार वर्ष की देखभाल। हर छह महीने में विटामिन ए और पेट के कीड़ों की दवा दिलाएं। आंगनवाड़ी में हर माह वजन और लंबाई की जांच कराएं।',
      audioEn: '2 to 4 years child care. Give Vitamin A and deworming every 6 months and track monthly growth at the Anganwadi centre.'
    },
    {
      id: 3,
      shortLabel: isEn ? '4–6 Years' : '4–6 वर्ष',
      subRange: isEn ? 'School Ready' : 'स्कूल तैयारी',
      title: isEn ? '4 to 6 Years (School-Age Booster & Readiness)' : '4 से 6 वर्ष (स्कूल बूस्टर टीका व तैयारी)',
      image: '/assets/child_care_support.jpg',
      babyTitle: isEn ? 'Strong, confident & ready for primary school' : 'स्वस्थ, आत्मविश्वासी और स्कूल के लिए तैयार',
      babySimple: isEn
        ? 'By age 5–6, your child gets the final school-age DPT booster and develops strong immunity and learning habits.'
        : '5 से 6 वर्ष की उम्र में स्कूल जाने से पहले आखिरी डीपीटी बूस्टर टीका लगवाएं और संतुलित टिफ़िन दें।',
      checkups: [
        {
          id: 'c5',
          done: false,
          title: isEn ? '5–6 Year DPT Booster-2 Vaccine' : '5–6 वर्ष का DPT बूस्टर-2 टीका',
          date: isEn ? 'Mandatory at Age 5 • Free at PHC' : '5 वर्ष की उम्र पर जरूरी • PHC पर मुफ़्त'
        },
        {
          id: 'c6',
          done: false,
          title: isEn ? 'Pre-School Eye, Dental & Anemia Checkup' : 'स्कूल से पहले आँख, दांत व खून की जांच',
          date: isEn ? 'Age 5–6 • Health Centre / School Check' : '5–6 वर्ष • स्वास्थ्य केंद्र / स्कूल जांच'
        }
      ],
      nextSteps: [
        { icon: Syringe, text: isEn ? 'Get the 5-year DPT Booster-2 & update MCP Health Card' : '5 वर्ष का DPT बूस्टर-2 लगवाएं और कार्ड अपडेट रखें' },
        { icon: Utensils, text: isEn ? 'Pack nourishing breakfast & school tiffin (roti, sabzi, fruit)' : 'सुबह का पौष्टिक नाश्ता और स्कूल टिफ़िन (रोटी, सब्ज़ी, फल) दें' },
        { icon: BookOpen, text: isEn ? 'Encourage daily outdoor play, sleep & curious questions' : 'रोज़ खेलकूद, पूरी नींद और पढ़ाई के प्रति उत्साह बढ़ाएं' }
      ],
      audioHi: 'चार से छह वर्ष की देखभाल। पांच से छह साल की उम्र में डीपीटी बूस्टर दो का टीका जरूर लगवाएं। बच्चे की आँख, दांत व वजन की जांच कराएं और स्कूल के लिए पौष्टिक टिफ़िन दें।',
      audioEn: '4 to 6 years child care. Complete the mandatory 5-year DPT Booster-2 vaccine, check eyesight and teeth, and pack nourishing school meals.'
    }
  ];

  const activeList = isChildCare ? childCareStages : isNewborn ? newbornStages : pregnancyStages;
  const active = activeList.find(item => item.id === selectedStage) || activeList[0];

  const progressPct = Math.min(100, Math.round((videoSeconds / 12) * 100));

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
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
        <div>
          <h1 className="rural-heading">
            {isChildCare
              ? (isEn ? 'Child-Care (1–6 Years)' : 'शिशु देखभाल (1–6 वर्ष)')
              : isNewborn
              ? (isEn ? 'Baby & Mother Journey' : 'माँ व शिशु का सफर')
              : (isEn ? 'Pregnancy Journey' : 'गर्भावस्था का सफर')}
          </h1>
          <p className="rural-body" style={{ fontSize: '16.5px', marginTop: '2px' }}>
            {isChildCare
              ? (isEn ? '1 to 6 Years • Vaccines, Food & Growth' : '1 से 6 वर्ष • टीके, आहार व विकास')
              : isNewborn
              ? (isEn ? 'Birth to 1 Year • Vaccines & Care' : 'जन्म से 1 वर्ष तक • टीके व देखभाल')
              : (isEn ? 'Watch how your baby grows each trimester' : 'हर तिमाही में शिशु का विकास देखें')}
          </p>
        </div>

        {voiceCommandEnabled && (
          <button
            type="button"
            onClick={() => speakText(isEn ? active.audioEn : active.audioHi)}
            className="btn-listen"
            style={{ minHeight: '46px', padding: '8px 14px', fontSize: '15px', flexShrink: 0 }}
          >
            <Volume2 size={18} />
            <span>{isEn ? 'Listen' : 'सुनें'}</span>
          </button>
        )}
      </div>

      {/* 1. Visual 3-Category Selector Timeline */}
      <div className="rural-card" style={{ margin: 0, padding: '16px 14px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
          {activeList.map((stage) => {
            const isSelected = selectedStage === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => {
                  setSelectedStage(stage.id);
                  setVideoSeconds(0);
                  setIsVideoPlaying(true);
                }}
                style={{
                  minHeight: '86px',
                  borderRadius: '20px',
                  border: isSelected ? '2.5px solid var(--primary-blue)' : '1.5px solid var(--powder-blue)',
                  background: isSelected ? 'var(--primary-blue)' : '#F8FBFE',
                  color: isSelected ? '#FFFFFF' : 'var(--deep-navy)',
                  padding: '10px 6px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '4px',
                  transition: 'all 0.2s ease'
                }}
              >
                <span
                  style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    background: isSelected ? 'rgba(255,255,255,0.24)' : 'var(--powder-blue)',
                    color: isSelected ? '#FFFFFF' : 'var(--deep-navy)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '14px',
                    fontWeight: 800
                  }}
                >
                  {stage.id}
                </span>
                <span style={{ fontSize: '14px', fontWeight: 800, lineHeight: 1.15, textAlign: 'center' }}>
                  {stage.shortLabel}
                </span>
                <span style={{ fontSize: '11.5px', fontWeight: 700, opacity: isSelected ? 0.9 : 0.7 }}>
                  {stage.subRange}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Stage Visual Card — Animated Baby Development Video for Pregnancy Trimesters, or Uncropped Illustration for Baby/Child Care */}
      <div
        ref={journeyFocus.registerItem('development')}
        onClick={() => journeyFocus.setFocusedId('development')}
        className={`rural-card focus-card-item ${journeyFocus.focusedId === 'development' ? 'is-focused-rose' : ''}`}
        style={{
          margin: 0,
          padding: '20px',
          border: journeyFocus.focusedId === 'development' ? '2.5px solid var(--warm-rose)' : '1.5px solid rgba(37, 118, 200, 0.14)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {isPregnant ? <Film size={21} color="var(--warm-rose-dark)" /> : <Baby size={22} color="var(--warm-rose-dark)" />}
            <span style={{ fontSize: '16px', fontWeight: 800, color: 'var(--primary-blue)' }}>
              {active.title}
            </span>
          </div>

          {isPregnant && active.babySizePill && (
            <span
              style={{
                background: 'var(--soft-blush)',
                color: 'var(--warm-rose-dark)',
                padding: '4px 10px',
                borderRadius: '12px',
                fontSize: '13px',
                fontWeight: 800
              }}
            >
              {active.babySizePill}
            </span>
          )}
        </div>

        {isPregnant ? (
          /* ================= ANIMATED TRIMESTER BABY VIDEO STAGE ================= */
          <div
            style={{
              width: '100%',
              borderRadius: '22px',
              overflow: 'hidden',
              background: '#FFF4F8',
              border: '2px solid rgba(240, 98, 146, 0.35)',
              marginBottom: '16px',
              position: 'relative',
              boxShadow: '0 8px 22px rgba(240, 98, 146, 0.16)'
            }}
          >
            {/* Animated Video Viewport */}
            <div
              style={{
                width: '100%',
                height: '250px',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'radial-gradient(circle at center, #FFF9FB 0%, #FFE8F0 100%)'
              }}
            >
              {/* Soft Pulsing Womb Heartbeat Glow */}
              <div
                style={{
                  position: 'absolute',
                  width: '190px',
                  height: '190px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(240, 98, 146, 0.34) 0%, rgba(37, 118, 200, 0.16) 60%, transparent 75%)',
                  animation: isVideoPlaying ? 'heart-glow-beat 2.2s ease-in-out infinite' : 'none',
                  pointerEvents: 'none'
                }}
              />

              {/* Animated Floating Baby Illustration */}
              <img
                src={active.image}
                alt={active.babyTitle}
                className={`baby-video-motion ${!isVideoPlaying ? 'is-paused' : ''}`}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  position: 'relative',
                  zIndex: 2
                }}
              />

              {/* Top-Left Live Video Badge */}
              <div
                style={{
                  position: 'absolute',
                  top: '12px',
                  left: '12px',
                  zIndex: 4,
                  background: 'rgba(21, 58, 94, 0.85)',
                  backdropFilter: 'blur(6px)',
                  color: '#FFFFFF',
                  padding: '5px 11px',
                  borderRadius: '14px',
                  fontSize: '12px',
                  fontWeight: 800,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: isVideoPlaying ? '#4ADE80' : '#FBBF24'
                  }}
                />
                <span>{isEn ? 'Baby Growth Video' : 'शिशु विकास वीडियो'}</span>
              </div>
            </div>

            {/* Video Playback Control Bar */}
            <div
              style={{
                background: 'var(--deep-navy)',
                color: '#FFFFFF',
                padding: '10px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsVideoPlaying(prev => !prev);
                }}
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  border: 'none',
                  background: 'var(--warm-rose)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  flexShrink: 0
                }}
                aria-label={isVideoPlaying ? 'Pause Baby Video' : 'Play Baby Video'}
              >
                {isVideoPlaying ? <Pause size={18} fill="#FFFFFF" /> : <Play size={18} fill="#FFFFFF" />}
              </button>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#FFFFFF', marginBottom: '5px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {active.videoCaption}
                </div>
                <div style={{ width: '100%', height: '6px', borderRadius: '999px', background: 'rgba(255,255,255,0.22)', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${progressPct}%`,
                      height: '100%',
                      borderRadius: '999px',
                      background: 'linear-gradient(90deg, #F06292 0%, #60A5FA 100%)',
                      transition: 'width 0.25s linear'
                    }}
                  />
                </div>
              </div>

              <span style={{ fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.85)', whiteSpace: 'nowrap' }}>
                0:{String(Math.floor(videoSeconds)).padStart(2, '0')} / 0:12
              </span>
            </div>
          </div>
        ) : (
          /* ================= UNCROPPED BABY / CHILD-CARE STAGE ILLUSTRATION ================= */
          <div
            style={{
              width: '100%',
              height: '236px',
              borderRadius: '22px',
              overflow: 'hidden',
              background: '#FFFFFF',
              padding: '10px 8px 2px',
              marginBottom: '16px',
              border: '1.5px solid rgba(240, 98, 146, 0.25)',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center'
            }}
          >
            <img
              src={active.image}
              alt={active.babyTitle}
              style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center bottom' }}
            />
          </div>
        )}

        <h3 className="rural-subheading" style={{ marginBottom: '6px' }}>
          {active.babyTitle}
        </h3>
        <p className="rural-body" style={{ fontSize: '17.5px' }}>
          {active.babySimple}
        </p>
      </div>

      {/* 3. Required Checkups, Vaccines & Treatments */}
      <div
        ref={journeyFocus.registerItem('checkups')}
        onClick={() => journeyFocus.setFocusedId('checkups')}
        className={`rural-card focus-card-item ${journeyFocus.focusedId === 'checkups' ? 'is-focused-green' : ''}`}
        style={{
          margin: 0,
          padding: '20px',
          border: journeyFocus.focusedId === 'checkups' ? '2.5px solid var(--color-success)' : '1.5px solid rgba(37, 118, 200, 0.14)'
        }}
      >
        <h3 className="rural-subheading" style={{ marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          {!isPregnant ? <Syringe size={22} color="var(--primary-blue)" /> : <Calendar size={22} color="var(--primary-blue)" />}
          <span>
            {isChildCare
              ? (isEn ? 'Vaccines & Growth Checks (1–6 Yrs)' : 'जरूरी टीके व विकास जांच (1–6 वर्ष)')
              : isNewborn
              ? (isEn ? 'Checkups, Vaccines & Drops' : 'जरूरी जांच, टीके और खुराक')
              : (isEn ? 'Checkups in This Stage' : 'इस तिमाही की जांच')}
          </span>
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {active.checkups.map((item) => (
            <div
              key={item.id}
              style={{
                padding: '16px',
                borderRadius: '20px',
                background: item.done ? 'var(--color-success-bg)' : 'var(--color-warning-bg)',
                border: `1.5px solid ${item.done ? 'rgba(21, 153, 87, 0.25)' : 'rgba(201, 106, 0, 0.25)'}`,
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
                <div
                  style={{
                    fontSize: '15px',
                    fontWeight: 700,
                    color: item.done ? 'var(--color-success)' : 'var(--color-warning)',
                    marginTop: '2px'
                  }}
                >
                  {item.date}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. What Needs to Be Taken Care Of (Next Steps) */}
      <div
        ref={journeyFocus.registerItem('nextSteps')}
        onClick={() => journeyFocus.setFocusedId('nextSteps')}
        className={`rural-card m-card-blue focus-card-item ${journeyFocus.focusedId === 'nextSteps' ? 'is-focused' : ''}`}
        style={{
          margin: 0,
          padding: '20px',
          border: journeyFocus.focusedId === 'nextSteps' ? '2.5px solid var(--primary-blue)' : '1.5px solid rgba(37, 118, 200, 0.25)'
        }}
      >
        <h3 className="rural-subheading" style={{ marginBottom: '14px' }}>
          {!isPregnant
            ? (isEn ? 'Food & Care Steps' : 'आहार व देखभाल के कदम')
            : (isEn ? 'Your Next Steps' : 'आपके अगले आसान कदम')}
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {active.nextSteps.map((stepItem, idx) => {
            const StepIcon = stepItem.icon;
            return (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '14px',
                    background: '#FFFFFF',
                    color: 'var(--primary-blue)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <StepIcon size={21} />
                </div>
                <span style={{ fontSize: '17px', fontWeight: 700, color: 'var(--deep-navy)', lineHeight: 1.35 }}>
                  {stepItem.text}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Single Primary Action */}
      <button
        type="button"
        onClick={() => navigateTo(9)}
        className="btn-primary"
        style={{ minHeight: '58px', borderRadius: '22px', fontSize: '19px' }}
      >
        <span>
          {isChildCare
            ? (isEn ? 'View Child Vaccines (1–6 Yrs)' : 'बाल टीकाकरण (1–6 वर्ष) देखें')
            : isNewborn
            ? (isEn ? 'View Baby Vaccines & Visits' : 'सभी टीके व जांच देखें')
            : (isEn ? 'View All Checkups' : 'सभी चेकअप देखें')}
        </span>
        <ArrowRight size={22} />
      </button>
    </div>
  );
};
