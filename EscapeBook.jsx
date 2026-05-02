import { useState, useEffect } from "react";

const THEME = {
  bg: "#09090f",
  surface: "#11111c",
  card: "#16162a",
  border: "rgba(139,92,246,0.15)",
  accent: "#8b5cf6",
  accentLight: "#a78bfa",
  accentDim: "rgba(139,92,246,0.12)",
  gold: "#f59e0b",
  red: "#ef4444",
  green: "#10b981",
  text: "#f1f0ff",
  muted: "#6b6b8a",
  mutedLight: "#9090b0",
};

const ROOMS = [
  { id:1, name:"ארמון המכשפה", city:"תל אביב", area:"פלורנטין", theme:"פנטזיה", difficulty:"קשה", diffColor:"#ef4444", players:"2–6", duration:60, minAge:14, price:89, rating:4.9, reviews:128, emoji:"🏰", color:"#1a0a3c", desc:"אתם לכודים בארמונה של מכשפה עתיקה. פתרו את החידות, שברו את הקסם, וברחו לפני שהשעה תכה שתים עשרה. חדר עם סיפור עמוק ואפקטים מיוחדים.", times:["10:00","12:00","14:00","16:00","18:00","20:00"], booked:["10:00","20:00"] },
  { id:2, name:"החדר האחרון", city:"ירושלים", area:"מרכז", theme:"אימה", difficulty:"קשה מאוד", diffColor:"#dc2626", players:"3–8", duration:75, minAge:16, price:99, rating:4.7, reviews:84, emoji:"🔪", color:"#2d0a0a", desc:"רצח מסתורי, חדר נעול, ושעה אחת לגלות את האמת. חדר אימה אינטנסיבי למי שאוהב לחיות על הקצה.", times:["11:00","13:00","15:00","17:00","19:00","21:00"], booked:["11:00"] },
  { id:3, name:"מסתורי הג׳ונגל", city:"חיפה", area:"הדר", theme:"הרפתקה", difficulty:"בינוני", diffColor:"#f59e0b", players:"2–5", duration:60, minAge:12, price:79, rating:4.8, reviews:61, emoji:"🌿", color:"#0a2d1a", desc:"משימה בלב ג׳ונגל טרופי. פתרו חידות, מצאו את האוצר הנסתר, וצאו לפני שהשמש שוקעת.", times:["09:00","11:00","13:00","15:00","17:00","19:00"], booked:["09:00","19:00"] },
  { id:4, name:"תחנת החלל", city:"תל אביב", area:"רמת החייל", theme:"מדע בדיוני", difficulty:"בינוני", diffColor:"#f59e0b", players:"2–6", duration:60, minAge:14, price:94, rating:4.6, reviews:203, emoji:"🚀", color:"#0a0a2d", desc:"תחנת חלל בעתיד הרחוק. מערכת חמצן קורסת, יש לכם 60 דקות לתקן אותה לפני שהכל יאבד.", times:["10:00","12:00","14:00","16:00","18:00","20:00"], booked:["12:00","20:00"] },
  { id:5, name:"הבנק הגדול", city:"רמת גן", area:"בורסה", theme:"פשע", difficulty:"קשה", diffColor:"#ef4444", players:"3–8", duration:90, minAge:14, price:109, rating:4.9, reviews:312, emoji:"🏦", color:"#1a1200", desc:"שוד הבנק המושלם. תכנון, ביצוע, ובריחה – כולם בשעה וחצי. האם אתם מסוגלים?", times:["11:00","14:00","17:00","20:00"], booked:["17:00"] },
  { id:6, name:"ספינת הרפאים", city:"אשדוד", area:"נמל", theme:"אימה", difficulty:"קשה", diffColor:"#ef4444", players:"2–6", duration:60, minAge:16, price:84, rating:4.5, reviews:47, emoji:"⚓", color:"#0a1520", desc:"ספינה נטושה, רוחות ים, וסוד עתיק שממתין לכם. חדר עם תפאורה מרהיבה ואטמוספרה אדירה.", times:["12:00","15:00","18:00","21:00"], booked:[] },
];

const CITIES = ["הכל", "תל אביב", "ירושלים", "חיפה", "רמת גן", "אשדוד"];
const THEMES_LIST = ["הכל", "פנטזיה", "אימה", "הרפתקה", "מדע בדיוני", "פשע"];
const DIFFICULTIES = ["הכל", "בינוני", "קשה", "קשה מאוד"];

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Noto+Sans+Hebrew:wght@300;400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { direction: rtl; }
  body { background: ${THEME.bg}; color: ${THEME.text}; font-family: 'Noto Sans Hebrew', sans-serif; min-height: 100vh; overflow-x: hidden; }
  ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: ${THEME.bg}; } ::-webkit-scrollbar-thumb { background: ${THEME.accent}; border-radius: 4px; }
  * { -webkit-tap-highlight-color: transparent; }

  .syne { font-family: 'Syne', sans-serif; }

  /* NAV */
  .nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; height: 64px; display: flex; align-items: center; justify-content: space-between; padding: 0 5%; background: rgba(9,9,15,0.88); backdrop-filter: blur(24px); border-bottom: 1px solid ${THEME.border}; }
  .nav-logo { font-family: 'Syne', sans-serif; font-size: 1.35rem; font-weight: 800; letter-spacing: -0.5px; color: ${THEME.accentLight}; cursor: pointer; }
  .nav-logo span { color: ${THEME.text}; }
  .nav-links { display: flex; gap: 1.5rem; align-items: center; }
  .nav-link { color: ${THEME.muted}; font-size: 0.85rem; font-weight: 500; cursor: pointer; transition: color 0.2s; padding: 4px 0; border-bottom: 2px solid transparent; }
  .nav-link:hover, .nav-link.active { color: ${THEME.text}; }
  .nav-link.active { border-bottom-color: ${THEME.accent}; }
  .nav-btn { background: ${THEME.accentDim}; border: 1px solid ${THEME.border}; color: ${THEME.accentLight}; padding: 7px 16px; border-radius: 8px; font-size: 0.85rem; font-weight: 600; cursor: pointer; transition: all 0.2s; font-family: 'Noto Sans Hebrew', sans-serif; }
  .nav-btn:hover { background: ${THEME.accent}; color: #fff; }

  /* HERO */
  .hero { min-height: 100vh; display: flex; align-items: center; padding: 100px 5% 60px; position: relative; overflow: hidden; }
  .hero-bg { position: absolute; inset: 0; background: radial-gradient(ellipse 60% 70% at 50% 40%, rgba(139,92,246,0.08) 0%, transparent 70%), radial-gradient(ellipse 30% 40% at 80% 80%, rgba(245,158,11,0.05) 0%, transparent 60%); }
  .hero-grid { position: absolute; inset: 0; background-image: linear-gradient(rgba(139,92,246,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.05) 1px, transparent 1px); background-size: 50px 50px; mask-image: radial-gradient(ellipse at center, black 20%, transparent 75%); }
  .hero-inner { position: relative; z-index: 2; max-width: 680px; animation: fadeUp 0.9s ease forwards; }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
  .hero-badge { display: inline-flex; align-items: center; gap: 8px; background: rgba(139,92,246,0.1); border: 1px solid rgba(139,92,246,0.3); color: ${THEME.accentLight}; padding: 5px 14px; border-radius: 100px; font-size: 0.72rem; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 1.5rem; }
  .hero-badge::before { content: ''; width: 6px; height: 6px; background: ${THEME.accent}; border-radius: 50%; animation: blink 2s infinite; }
  @keyframes blink { 0%,100%{opacity:1}50%{opacity:0.3} }
  .hero-h1 { font-family: 'Syne', sans-serif; font-size: clamp(2.6rem, 6vw, 5rem); font-weight: 800; line-height: 1.05; letter-spacing: -1px; margin-bottom: 1.2rem; }
  .hero-h1 em { color: ${THEME.accentLight}; font-style: normal; }
  .hero-sub { font-size: 1.1rem; color: ${THEME.mutedLight}; line-height: 1.7; margin-bottom: 2rem; max-width: 520px; }
  .hero-actions { display: flex; gap: 1rem; flex-wrap: wrap; margin-bottom: 3.5rem; }
  .btn-primary { background: ${THEME.accent}; color: #fff; padding: 13px 28px; border: none; border-radius: 10px; font-weight: 700; font-size: 1rem; cursor: pointer; transition: all 0.25s; font-family: 'Noto Sans Hebrew', sans-serif; }
  .btn-primary:hover { background: ${THEME.accentLight}; transform: translateY(-2px); box-shadow: 0 12px 32px rgba(139,92,246,0.35); }
  .btn-ghost { background: transparent; color: ${THEME.text}; padding: 13px 28px; border: 1px solid rgba(255,255,255,0.12); border-radius: 10px; font-weight: 600; font-size: 1rem; cursor: pointer; transition: all 0.25s; font-family: 'Noto Sans Hebrew', sans-serif; }
  .btn-ghost:hover { border-color: ${THEME.accent}; color: ${THEME.accentLight}; }
  .hero-stats { display: flex; gap: 3rem; }
  .stat-item {}
  .stat-num { font-family: 'Syne', sans-serif; font-size: 2rem; font-weight: 800; color: ${THEME.accentLight}; display: block; }
  .stat-label { font-size: 0.78rem; color: ${THEME.muted}; }

  /* SECTION */
  .section { padding: 80px 5%; }
  .section-tag { font-size: 0.7rem; font-weight: 700; letter-spacing: 3px; text-transform: uppercase; color: ${THEME.accent}; margin-bottom: 0.4rem; display: block; }
  .section-title { font-family: 'Syne', sans-serif; font-size: clamp(1.8rem, 3vw, 2.6rem); font-weight: 800; letter-spacing: -0.5px; }

  /* FILTERS */
  .filters-row { display: flex; gap: 0.75rem; flex-wrap: wrap; margin-bottom: 2.5rem; align-items: center; }
  .filter-label { font-size: 0.8rem; color: ${THEME.muted}; font-weight: 600; }
  .chip { background: ${THEME.card}; border: 1px solid ${THEME.border}; color: ${THEME.mutedLight}; padding: 6px 14px; border-radius: 100px; font-size: 0.82rem; cursor: pointer; transition: all 0.2s; font-family: 'Noto Sans Hebrew', sans-serif; }
  .chip:hover { border-color: ${THEME.accent}; color: ${THEME.accentLight}; }
  .chip.active { background: ${THEME.accentDim}; border-color: ${THEME.accent}; color: ${THEME.accentLight}; font-weight: 600; }

  /* ROOM CARDS */
  .rooms-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem; }
  .room-card { background: ${THEME.card}; border: 1px solid ${THEME.border}; border-radius: 16px; overflow: hidden; cursor: pointer; transition: all 0.35s; }
  .room-card:hover { border-color: rgba(139,92,246,0.4); transform: translateY(-5px); box-shadow: 0 20px 50px rgba(0,0,0,0.5), 0 0 30px rgba(139,92,246,0.12); }
  .room-thumb { height: 180px; display: flex; align-items: center; justify-content: center; font-size: 4.5rem; position: relative; }
  .room-badge { position: absolute; top: 12px; right: 12px; padding: 3px 10px; border-radius: 100px; font-size: 0.68rem; font-weight: 700; letter-spacing: 0.5px; }
  .room-body { padding: 1.1rem 1.2rem; }
  .room-theme-tag { font-size: 0.7rem; color: ${THEME.accent}; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 0.3rem; }
  .room-name { font-family: 'Syne', sans-serif; font-size: 1.15rem; font-weight: 700; margin-bottom: 0.3rem; }
  .room-loc { font-size: 0.82rem; color: ${THEME.muted}; margin-bottom: 0.7rem; }
  .room-meta-row { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 0.9rem; }
  .meta-chip { font-size: 0.72rem; padding: 3px 9px; border-radius: 8px; background: rgba(255,255,255,0.05); color: ${THEME.mutedLight}; border: 1px solid rgba(255,255,255,0.06); }
  .room-footer { display: flex; justify-content: space-between; align-items: center; }
  .room-rating { font-size: 0.82rem; color: ${THEME.muted}; display: flex; align-items: center; gap: 4px; }
  .star { color: ${THEME.gold}; }
  .room-price-block { display: flex; align-items: baseline; gap: 4px; }
  .room-price { font-family: 'Syne', sans-serif; font-size: 1.2rem; font-weight: 800; color: ${THEME.accentLight}; }
  .per { font-size: 0.75rem; color: ${THEME.muted}; }

  /* MODAL */
  .overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.8); z-index: 200; display: flex; align-items: center; justify-content: center; padding: 20px; backdrop-filter: blur(8px); animation: fadeIn 0.2s ease; overflow-y: auto; }
  @keyframes fadeIn { from{opacity:0} to{opacity:1} }
  .modal { background: ${THEME.surface}; border: 1px solid ${THEME.border}; border-radius: 20px; width: 100%; max-width: 620px; overflow: hidden; animation: slideUp 0.3s ease; max-height: 92vh; overflow-y: auto; }
  @keyframes slideUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
  .modal-hero { height: 200px; display: flex; align-items: center; justify-content: center; font-size: 5rem; position: relative; }
  .modal-back { position: absolute; top: 14px; right: 14px; background: rgba(0,0,0,0.4); border: 1px solid rgba(255,255,255,0.1); color: ${THEME.text}; width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; font-size: 1rem; }
  .modal-body { padding: 1.5rem; }
  .modal-name { font-family: 'Syne', sans-serif; font-size: 1.6rem; font-weight: 800; margin-bottom: 0.3rem; }
  .modal-sub { font-size: 0.9rem; color: ${THEME.muted}; margin-bottom: 1.2rem; }
  .info-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.75rem; margin-bottom: 1.2rem; }
  .info-cell { background: ${THEME.card}; border: 1px solid ${THEME.border}; border-radius: 10px; padding: 0.75rem 0.6rem; text-align: center; }
  .info-label { font-size: 0.65rem; color: ${THEME.muted}; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px; }
  .info-val { font-size: 0.95rem; font-weight: 600; color: ${THEME.text}; }
  .modal-desc { font-size: 0.9rem; color: ${THEME.mutedLight}; line-height: 1.7; margin-bottom: 1.2rem; }
  .times-label { font-size: 0.85rem; font-weight: 600; margin-bottom: 0.6rem; }
  .times-grid { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.5rem; }
  .time-chip { background: ${THEME.card}; border: 1px solid ${THEME.border}; color: ${THEME.mutedLight}; padding: 7px 14px; border-radius: 8px; font-size: 0.85rem; cursor: pointer; transition: all 0.2s; font-family: 'Noto Sans Hebrew', sans-serif; }
  .time-chip:hover:not(.booked) { border-color: ${THEME.accent}; color: ${THEME.accentLight}; }
  .time-chip.selected { background: ${THEME.accentDim}; border-color: ${THEME.accent}; color: ${THEME.accentLight}; font-weight: 600; }
  .time-chip.booked { opacity: 0.35; cursor: not-allowed; text-decoration: line-through; }
  .people-row { display: flex; align-items: center; gap: 1rem; margin-bottom: 1.5rem; }
  .people-label { font-size: 0.85rem; font-weight: 600; }
  .people-ctrl { display: flex; align-items: center; gap: 0.5rem; }
  .people-btn { width: 30px; height: 30px; border-radius: 50%; background: ${THEME.card}; border: 1px solid ${THEME.border}; color: ${THEME.text}; font-size: 1.1rem; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s; font-family: monospace; }
  .people-btn:hover { border-color: ${THEME.accent}; }
  .people-num { font-family: 'Syne', sans-serif; font-size: 1.2rem; font-weight: 700; min-width: 24px; text-align: center; }
  .cta-row { display: flex; align-items: center; justify-content: space-between; border-top: 1px solid ${THEME.border}; padding-top: 1.2rem; }
  .price-display { }
  .price-big { font-family: 'Syne', sans-serif; font-size: 1.8rem; font-weight: 800; color: ${THEME.accentLight}; }
  .price-note { font-size: 0.75rem; color: ${THEME.muted}; }

  /* BOOKING FORM */
  .form-title { font-family: 'Syne', sans-serif; font-size: 1.3rem; font-weight: 700; margin-bottom: 1.2rem; }
  .form-group { margin-bottom: 1rem; }
  .form-label { font-size: 0.8rem; color: ${THEME.muted}; font-weight: 600; margin-bottom: 0.4rem; display: block; }
  .form-input { width: 100%; background: ${THEME.card}; border: 1px solid ${THEME.border}; color: ${THEME.text}; padding: 11px 14px; border-radius: 10px; font-size: 0.95rem; font-family: 'Noto Sans Hebrew', sans-serif; transition: border-color 0.2s; outline: none; }
  .form-input:focus { border-color: ${THEME.accent}; }
  .form-input::placeholder { color: ${THEME.muted}; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
  .summary-box { background: ${THEME.card}; border: 1px solid ${THEME.border}; border-radius: 12px; padding: 1rem 1.2rem; margin-bottom: 1.2rem; }
  .summary-row { display: flex; justify-content: space-between; font-size: 0.88rem; padding: 4px 0; }
  .summary-row.total { border-top: 1px solid ${THEME.border}; margin-top: 6px; padding-top: 10px; font-weight: 700; font-size: 1rem; color: ${THEME.accentLight}; }
  .fee-note { font-size: 0.72rem; color: ${THEME.muted}; text-align: center; margin-top: 0.5rem; }

  /* SUCCESS */
  .success-wrap { padding: 3rem 1.5rem; text-align: center; }
  .success-icon { width: 72px; height: 72px; background: rgba(16,185,129,0.12); border: 1px solid rgba(16,185,129,0.3); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem; font-size: 2rem; }
  .success-title { font-family: 'Syne', sans-serif; font-size: 1.8rem; font-weight: 800; margin-bottom: 0.5rem; }
  .success-sub { color: ${THEME.mutedLight}; margin-bottom: 2rem; line-height: 1.6; }
  .booking-ref { background: ${THEME.card}; border: 1px solid ${THEME.border}; border-radius: 12px; padding: 1rem 1.5rem; margin-bottom: 1.5rem; display: inline-block; }
  .ref-label { font-size: 0.75rem; color: ${THEME.muted}; margin-bottom: 4px; }
  .ref-num { font-family: 'Syne', sans-serif; font-size: 1.4rem; font-weight: 800; color: ${THEME.accentLight}; }

  /* DASHBOARD */
  .dash-header { background: ${THEME.surface}; border-bottom: 1px solid ${THEME.border}; padding: 2rem 5%; }
  .dash-title { font-family: 'Syne', sans-serif; font-size: 1.8rem; font-weight: 800; margin-bottom: 0.3rem; }
  .dash-sub { color: ${THEME.muted}; font-size: 0.9rem; }
  .dash-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 2rem; }
  .dash-stat { background: ${THEME.card}; border: 1px solid ${THEME.border}; border-radius: 14px; padding: 1.2rem; }
  .dash-stat-label { font-size: 0.75rem; color: ${THEME.muted}; font-weight: 600; letter-spacing: 0.5px; text-transform: uppercase; margin-bottom: 0.5rem; }
  .dash-stat-num { font-family: 'Syne', sans-serif; font-size: 2rem; font-weight: 800; color: ${THEME.accentLight}; }
  .dash-stat-sub { font-size: 0.75rem; color: ${THEME.green}; margin-top: 4px; }
  .dash-section-title { font-family: 'Syne', sans-serif; font-size: 1.1rem; font-weight: 700; margin-bottom: 1rem; }
  .booking-table { width: 100%; border-collapse: collapse; }
  .booking-table th { font-size: 0.72rem; color: ${THEME.muted}; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; padding: 0 1rem 0.75rem; text-align: right; border-bottom: 1px solid ${THEME.border}; }
  .booking-table td { padding: 0.85rem 1rem; font-size: 0.88rem; border-bottom: 1px solid rgba(255,255,255,0.03); }
  .booking-table tr:hover td { background: rgba(139,92,246,0.04); }
  .status-badge { display: inline-block; padding: 3px 10px; border-radius: 100px; font-size: 0.72rem; font-weight: 700; }
  .status-confirmed { background: rgba(16,185,129,0.12); color: ${THEME.green}; border: 1px solid rgba(16,185,129,0.25); }
  .status-pending { background: rgba(245,158,11,0.12); color: ${THEME.gold}; border: 1px solid rgba(245,158,11,0.25); }
  .tab-switcher { display: flex; gap: 0.5rem; margin-bottom: 1.5rem; background: ${THEME.card}; border: 1px solid ${THEME.border}; border-radius: 10px; padding: 4px; display: inline-flex; }
  .switcher-tab { padding: 7px 18px; border-radius: 7px; font-size: 0.85rem; font-weight: 600; cursor: pointer; transition: all 0.2s; color: ${THEME.muted}; font-family: 'Noto Sans Hebrew', sans-serif; border: none; background: none; }
  .switcher-tab.active { background: ${THEME.accentDim}; color: ${THEME.accentLight}; }

  /* HOW IT WORKS */
  .how-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; }
  .how-card { background: ${THEME.card}; border: 1px solid ${THEME.border}; border-radius: 16px; padding: 2rem; text-align: center; }
  .how-num { font-family: 'Syne', sans-serif; font-size: 3rem; font-weight: 800; color: rgba(139,92,246,0.2); margin-bottom: 0.5rem; }
  .how-icon { font-size: 2rem; margin-bottom: 0.75rem; display: block; }
  .how-title { font-weight: 700; margin-bottom: 0.5rem; }
  .how-text { font-size: 0.85rem; color: ${THEME.muted}; line-height: 1.6; }

  /* FOOTER */
  footer { border-top: 1px solid ${THEME.border}; padding: 2rem 5%; display: flex; justify-content: space-between; align-items: center; }
  .footer-logo { font-family: 'Syne', sans-serif; font-size: 1.1rem; font-weight: 800; color: ${THEME.accentLight}; }
  .footer-text { font-size: 0.8rem; color: ${THEME.muted}; }
  .commission-note { display: inline-flex; align-items: center; gap: 6px; background: rgba(16,185,129,0.08); border: 1px solid rgba(16,185,129,0.2); color: ${THEME.green}; padding: 4px 12px; border-radius: 100px; font-size: 0.75rem; font-weight: 600; }

  @media (max-width: 768px) {
    .hero-h1 { font-size: 2.2rem; }
    .rooms-grid { grid-template-columns: 1fr; }
    .how-grid { grid-template-columns: 1fr; }
    .dash-stats { grid-template-columns: 1fr 1fr; }
    .info-grid { grid-template-columns: 1fr 1fr; }
    .form-row { grid-template-columns: 1fr; }
    .nav-links { display: none; }
    .hero-stats { gap: 1.5rem; }
    footer { flex-direction: column; gap: 0.75rem; text-align: center; }
  }
`;

const BOOKINGS_DATA = [
  { id:"ESC-2024-1847", room:"ארמון המכשפה", name:"ישראל ישראלי", date:"היום · 14:00", people:4, total:356, status:"confirmed" },
  { id:"ESC-2024-1848", room:"ארמון המכשפה", name:"מיכל כהן", date:"היום · 18:00", people:5, total:445, status:"confirmed" },
  { id:"ESC-2024-1849", room:"תחנת החלל", name:"דוד לוי", date:"מחר · 12:00", people:3, total:282, status:"pending" },
  { id:"ESC-2024-1850", room:"הבנק הגדול", name:"יעל ברק", date:"מחר · 14:00", people:6, total:654, status:"confirmed" },
  { id:"ESC-2024-1851", room:"ארמון המכשפה", name:"רון שפירא", date:"05.01 · 10:00", people:2, total:178, status:"pending" },
];

export default function EscapeBook() {
  const [page, setPage] = useState("home"); // home | dashboard
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [bookingStep, setBookingStep] = useState(null); // null | "time" | "form" | "success"
  const [selectedTime, setSelectedTime] = useState(null);
  const [people, setPeople] = useState(2);
  const [cityFilter, setCityFilter] = useState("הכל");
  const [themeFilter, setThemeFilter] = useState("הכל");
  const [diffFilter, setDiffFilter] = useState("הכל");
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [bookingRef, setBookingRef] = useState("");
  const [dashTab, setDashTab] = useState("bookings");

  const filteredRooms = ROOMS.filter(r => {
    if (cityFilter !== "הכל" && r.city !== cityFilter) return false;
    if (themeFilter !== "הכל" && r.theme !== themeFilter) return false;
    if (diffFilter !== "הכל" && r.difficulty !== diffFilter) return false;
    return true;
  });

  const openRoom = (room) => {
    setSelectedRoom(room);
    setBookingStep("detail");
    setSelectedTime(null);
    setPeople(2);
  };

  const closeModal = () => { setSelectedRoom(null); setBookingStep(null); };

  const handleBook = () => {
    if (!selectedTime) return alert("אנא בחר שעה");
    setBookingStep("form");
  };

  const handlePay = () => {
    if (!form.name || !form.phone || !form.email) return alert("אנא מלא את כל הפרטים");
    const ref = `ESC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingRef(ref);
    setBookingStep("success");
  };

  const totalPrice = selectedRoom ? selectedRoom.price * people : 0;
  const commission = Math.round(totalPrice * 0.1);

  return (
    <>
      <style>{css}</style>

      {/* NAV */}
      <nav className="nav">
        <div className="nav-logo syne" onClick={() => setPage("home")}>Escape<span>Book</span></div>
        <div className="nav-links">
          <span className={`nav-link ${page === "home" ? "active" : ""}`} onClick={() => setPage("home")}>חדרים</span>
          <span className="nav-link">איך זה עובד</span>
          <span className="nav-link">אודות</span>
        </div>
        <div style={{display:"flex",gap:"0.75rem",alignItems:"center"}}>
          <button className="nav-btn" onClick={() => setPage("dashboard")}>🏢 כניסה לעסקים</button>
        </div>
      </nav>

      {page === "home" && (
        <>
          {/* HERO */}
          <section className="hero">
            <div className="hero-bg" />
            <div className="hero-grid" />
            <div className="hero-inner">
              <div className="hero-badge">🔐 הפלטפורמה מספר 1 לחדרי בריחה</div>
              <h1 className="hero-h1 syne">גלה, הזמן,<br /><em>ותברח.</em></h1>
              <p className="hero-sub">כל חדרי הבריחה בישראל במקום אחד. חיפוש קל, הזמנה מיידית, חוויה בלתי נשכחת.</p>
              <div className="hero-actions">
                <button className="btn-primary" onClick={() => document.getElementById("rooms-section").scrollIntoView({behavior:"smooth"})}>גלה חדרים</button>
                <button className="btn-ghost" onClick={() => setPage("dashboard")}>לבעלי עסקים →</button>
              </div>
              <div className="hero-stats">
                <div className="stat-item"><span className="stat-num">6+</span><span className="stat-label">חדרי בריחה</span></div>
                <div className="stat-item"><span className="stat-num">4.8★</span><span className="stat-label">דירוג ממוצע</span></div>
                <div className="stat-item"><span className="stat-num">835</span><span className="stat-label">ביקורות</span></div>
              </div>
            </div>
          </section>

          {/* ROOMS */}
          <section className="section" id="rooms-section">
            <div style={{marginBottom:"2rem"}}>
              <span className="section-tag">// חדרים</span>
              <h2 className="section-title syne">בחר את ההרפתקה שלך</h2>
            </div>

            <div style={{marginBottom:"1.2rem"}}>
              <div className="filters-row">
                <span className="filter-label">עיר:</span>
                {CITIES.map(c => <button key={c} className={`chip ${cityFilter===c?"active":""}`} onClick={() => setCityFilter(c)}>{c}</button>)}
              </div>
              <div className="filters-row">
                <span className="filter-label">נושא:</span>
                {THEMES_LIST.map(t => <button key={t} className={`chip ${themeFilter===t?"active":""}`} onClick={() => setThemeFilter(t)}>{t}</button>)}
              </div>
              <div className="filters-row">
                <span className="filter-label">קושי:</span>
                {DIFFICULTIES.map(d => <button key={d} className={`chip ${diffFilter===d?"active":""}`} onClick={() => setDiffFilter(d)}>{d}</button>)}
              </div>
            </div>

            {filteredRooms.length === 0 ? (
              <div style={{textAlign:"center",padding:"4rem",color:THEME.muted}}>לא נמצאו חדרים עם הסינון הזה</div>
            ) : (
              <div className="rooms-grid">
                {filteredRooms.map(room => (
                  <div key={room.id} className="room-card" onClick={() => openRoom(room)}>
                    <div className="room-thumb" style={{background: room.color}}>
                      {room.emoji}
                      <div className="room-badge" style={{background: room.diffColor+"22", color: room.diffColor, border:`1px solid ${room.diffColor}44`}}>{room.difficulty}</div>
                    </div>
                    <div className="room-body">
                      <div className="room-theme-tag">{room.theme}</div>
                      <div className="room-name syne">{room.name}</div>
                      <div className="room-loc">📍 {room.city} · {room.area}</div>
                      <div className="room-meta-row">
                        <span className="meta-chip">👥 {room.players} אנשים</span>
                        <span className="meta-chip">⏱ {room.duration} דקות</span>
                        <span className="meta-chip">🔞 {room.minAge}+</span>
                      </div>
                      <div className="room-footer">
                        <div className="room-rating">
                          <span className="star">★</span> {room.rating}
                          <span style={{color:THEME.muted,fontSize:"0.75rem",marginRight:"2px"}}>({room.reviews})</span>
                        </div>
                        <div className="room-price-block">
                          <span className="room-price">₪{room.price}</span>
                          <span className="per">/אדם</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* HOW IT WORKS */}
          <section className="section" style={{background:THEME.surface,borderTop:`1px solid ${THEME.border}`,borderBottom:`1px solid ${THEME.border}`}}>
            <div style={{marginBottom:"2.5rem",textAlign:"center"}}>
              <span className="section-tag">// איך זה עובד</span>
              <h2 className="section-title syne">מ-3 שלבים לחוויה</h2>
            </div>
            <div className="how-grid">
              <div className="how-card">
                <div className="how-num syne">01</div>
                <span className="how-icon">🔍</span>
                <div className="how-title">גלה חדרים</div>
                <p className="how-text">חפש לפי עיר, נושא, רמת קושי ומספר משתתפים. מצא את החדר המושלם עבורך.</p>
              </div>
              <div className="how-card">
                <div className="how-num syne">02</div>
                <span className="how-icon">📅</span>
                <div className="how-title">בחר זמן</div>
                <p className="how-text">בחר תאריך ושעה שנוחים לך, ראה בזמן אמת מה פנוי ומה תפוס.</p>
              </div>
              <div className="how-card">
                <div className="how-num syne">03</div>
                <span className="how-icon">🎉</span>
                <div className="how-title">תברח!</div>
                <p className="how-text">קבל אישור מיידי במייל ובוא לחוויה בלתי נשכחת. אחריות הכיף עלינו.</p>
              </div>
            </div>
          </section>

          {/* FOR BUSINESSES */}
          <section className="section">
            <div style={{background:THEME.card,border:`1px solid ${THEME.border}`,borderRadius:"20px",padding:"3rem",display:"flex",justifyContent:"space-between",alignItems:"center",gap:"2rem",flexWrap:"wrap"}}>
              <div>
                <span className="section-tag">// לבעלי חדרי בריחה</span>
                <h2 className="section-title syne" style={{marginBottom:"0.75rem"}}>הכנס לפלטפורמה</h2>
                <p style={{color:THEME.muted,maxWidth:"480px",lineHeight:1.7,marginBottom:"1rem",fontSize:"0.95rem"}}>חשוף את החדר שלך לאלפי לקוחות חדשים. משלמים רק על הזמנות שמגיעות – אפס סיכון.</p>
                <div className="commission-note">✅ עמלה 10% רק על הזמנות שהתקבלו · ללא תשלום קבוע</div>
              </div>
              <button className="btn-primary" onClick={() => setPage("dashboard")}>כנס ללוח ניהול →</button>
            </div>
          </section>

          <footer>
            <div className="footer-logo syne">EscapeBook</div>
            <div className="footer-text">© 2026 EscapeBook · כל הזכויות שמורות</div>
            <div className="footer-text">info@escapebook.co.il</div>
          </footer>
        </>
      )}

      {/* DASHBOARD */}
      {page === "dashboard" && (
        <div style={{paddingTop:"64px"}}>
          <div className="dash-header">
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:"1rem"}}>
              <div>
                <div className="dash-title syne">לוח ניהול – ארמון המכשפה</div>
                <div className="dash-sub">ינואר 2026 · תל אביב, פלורנטין</div>
              </div>
              <div style={{display:"flex",gap:"0.75rem",alignItems:"center"}}>
                <div className="commission-note">עמלה החודש: ₪340</div>
                <button className="nav-btn" onClick={() => setPage("home")}>← חזור לאתר</button>
              </div>
            </div>
          </div>

          <div className="section" style={{paddingTop:"2rem"}}>
            <div className="dash-stats">
              <div className="dash-stat">
                <div className="dash-stat-label">הזמנות החודש</div>
                <div className="dash-stat-num syne">38</div>
                <div className="dash-stat-sub">↑ +12% מחודש שעבר</div>
              </div>
              <div className="dash-stat">
                <div className="dash-stat-label">הכנסה ברוטו</div>
                <div className="dash-stat-num syne">₪3.4K</div>
                <div className="dash-stat-sub">↑ +8% מחודש שעבר</div>
              </div>
              <div className="dash-stat">
                <div className="dash-stat-label">דירוג ממוצע</div>
                <div className="dash-stat-num syne">4.9</div>
                <div className="dash-stat-sub">128 ביקורות</div>
              </div>
              <div className="dash-stat">
                <div className="dash-stat-label">אחוז תפוסה</div>
                <div className="dash-stat-num syne">78%</div>
                <div className="dash-stat-sub">↑ +5% מחודש שעבר</div>
              </div>
            </div>

            <div style={{display:"flex",gap:"1rem",alignItems:"center",marginBottom:"1.2rem",flexWrap:"wrap"}}>
              <div className="dash-section-title syne" style={{margin:0}}>
                {dashTab === "bookings" ? "הזמנות אחרונות" : "ניהול חדרים"}
              </div>
              <div className="tab-switcher">
                <button className={`switcher-tab ${dashTab==="bookings"?"active":""}`} onClick={() => setDashTab("bookings")}>הזמנות</button>
                <button className={`switcher-tab ${dashTab==="rooms"?"active":""}`} onClick={() => setDashTab("rooms")}>החדרים שלי</button>
              </div>
            </div>

            {dashTab === "bookings" && (
              <div style={{background:THEME.card,border:`1px solid ${THEME.border}`,borderRadius:"16px",overflow:"hidden"}}>
                <table className="booking-table">
                  <thead>
                    <tr>
                      <th>מספר הזמנה</th>
                      <th>שם לקוח</th>
                      <th>חדר</th>
                      <th>תאריך ושעה</th>
                      <th>אנשים</th>
                      <th>סה"כ</th>
                      <th>סטטוס</th>
                    </tr>
                  </thead>
                  <tbody>
                    {BOOKINGS_DATA.map(b => (
                      <tr key={b.id}>
                        <td style={{color:THEME.accentLight,fontFamily:"monospace",fontSize:"0.82rem"}}>{b.id}</td>
                        <td style={{fontWeight:500}}>{b.name}</td>
                        <td style={{color:THEME.mutedLight}}>{b.room}</td>
                        <td style={{color:THEME.mutedLight}}>{b.date}</td>
                        <td style={{color:THEME.mutedLight}}>👥 {b.people}</td>
                        <td style={{fontWeight:600}}>₪{b.total}</td>
                        <td><span className={`status-badge ${b.status==="confirmed"?"status-confirmed":"status-pending"}`}>{b.status==="confirmed"?"מאושר":"ממתין"}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {dashTab === "rooms" && (
              <div className="rooms-grid">
                {ROOMS.slice(0,2).map(room => (
                  <div key={room.id} className="room-card" style={{cursor:"default"}}>
                    <div className="room-thumb" style={{background:room.color}}>{room.emoji}</div>
                    <div className="room-body">
                      <div className="room-theme-tag">{room.theme}</div>
                      <div className="room-name syne">{room.name}</div>
                      <div className="room-loc">📍 {room.city} · {room.area}</div>
                      <div className="room-footer">
                        <div className="room-rating"><span className="star">★</span> {room.rating}</div>
                        <button className="nav-btn" style={{fontSize:"0.8rem",padding:"5px 12px"}}>עריכה</button>
                      </div>
                    </div>
                  </div>
                ))}
                <div style={{background:THEME.card,border:`2px dashed ${THEME.border}`,borderRadius:"16px",display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:"0.75rem",padding:"2rem",minHeight:"200px",cursor:"pointer"}} onClick={() => alert("הוספת חדר – בקרוב!")}>
                  <div style={{fontSize:"2.5rem"}}>➕</div>
                  <div style={{color:THEME.muted,fontWeight:600}}>הוסף חדר חדש</div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ROOM MODAL */}
      {selectedRoom && bookingStep && (
        <div className="overlay" onClick={(e) => e.target === e.currentTarget && closeModal()}>
          <div className="modal" onClick={e => e.stopPropagation()}>

            {bookingStep === "detail" && (
              <>
                <div className="modal-hero" style={{background:selectedRoom.color}}>
                  {selectedRoom.emoji}
                  <button className="modal-back" onClick={closeModal}>✕</button>
                </div>
                <div className="modal-body">
                  <div className="modal-name syne">{selectedRoom.name}</div>
                  <div className="modal-sub">📍 {selectedRoom.city}, {selectedRoom.area} &nbsp;·&nbsp; <span className="star">★</span> {selectedRoom.rating} ({selectedRoom.reviews} ביקורות)</div>
                  <div className="info-grid">
                    <div className="info-cell"><div className="info-label">קושי</div><div className="info-val" style={{color:selectedRoom.diffColor}}>{selectedRoom.difficulty}</div></div>
                    <div className="info-cell"><div className="info-label">משתתפים</div><div className="info-val">{selectedRoom.players}</div></div>
                    <div className="info-cell"><div className="info-label">משך</div><div className="info-val">{selectedRoom.duration}′</div></div>
                    <div className="info-cell"><div className="info-label">גיל מינימלי</div><div className="info-val">{selectedRoom.minAge}+</div></div>
                  </div>
                  <p className="modal-desc">{selectedRoom.desc}</p>

                  <div className="times-label">בחר שעה</div>
                  <div className="times-grid">
                    {selectedRoom.times.map(t => (
                      <button
                        key={t}
                        className={`time-chip ${selectedRoom.booked.includes(t)?"booked":""} ${selectedTime===t?"selected":""}`}
                        onClick={() => !selectedRoom.booked.includes(t) && setSelectedTime(t)}
                      >{t} {selectedRoom.booked.includes(t) ? "🔴" : ""}</button>
                    ))}
                  </div>

                  <div className="people-row">
                    <span className="people-label">מספר משתתפים:</span>
                    <div className="people-ctrl">
                      <button className="people-btn" onClick={() => setPeople(p => Math.max(2,p-1))}>−</button>
                      <span className="people-num">{people}</span>
                      <button className="people-btn" onClick={() => setPeople(p => Math.min(8,p+1))}>+</button>
                    </div>
                  </div>

                  <div className="cta-row">
                    <div className="price-display">
                      <div className="price-big">₪{totalPrice}</div>
                      <div className="price-note">{people} × ₪{selectedRoom.price} לאדם</div>
                    </div>
                    <button className="btn-primary" onClick={handleBook}>
                      {selectedTime ? `הזמן ל-${selectedTime} →` : "בחר שעה תחילה"}
                    </button>
                  </div>
                </div>
              </>
            )}

            {bookingStep === "form" && (
              <div className="modal-body" style={{paddingTop:"2rem"}}>
                <button className="modal-back" style={{position:"static",background:"none",border:"none",color:THEME.muted,cursor:"pointer",marginBottom:"1rem",display:"flex",alignItems:"center",gap:"4px"}} onClick={() => setBookingStep("detail")}>← חזור</button>
                <div className="form-title syne">השלמת הזמנה</div>

                <div className="summary-box">
                  <div className="summary-row"><span style={{color:THEME.muted}}>חדר</span><span>{selectedRoom.name}</span></div>
                  <div className="summary-row"><span style={{color:THEME.muted}}>שעה</span><span>{selectedTime}</span></div>
                  <div className="summary-row"><span style={{color:THEME.muted}}>משתתפים</span><span>{people} אנשים</span></div>
                  <div className="summary-row"><span style={{color:THEME.muted}}>מחיר</span><span>{people} × ₪{selectedRoom.price}</span></div>
                  <div className="summary-row total"><span>סה"כ לתשלום</span><span>₪{totalPrice}</span></div>
                </div>

                <div className="form-group">
                  <label className="form-label">שם מלא</label>
                  <input className="form-input" placeholder="ישראל ישראלי" value={form.name} onChange={e => setForm(f=>({...f,name:e.target.value}))} />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">טלפון</label>
                    <input className="form-input" placeholder="050-0000000" value={form.phone} onChange={e => setForm(f=>({...f,phone:e.target.value}))} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">מייל</label>
                    <input className="form-input" placeholder="name@email.com" value={form.email} onChange={e => setForm(f=>({...f,email:e.target.value}))} />
                  </div>
                </div>

                <button className="btn-primary" style={{width:"100%",padding:"14px",fontSize:"1rem"}} onClick={handlePay}>
                  שלם ₪{totalPrice} →
                </button>
                <div className="fee-note">🔒 תשלום מאובטח · עמלת שירות 10% כלולה במחיר</div>
              </div>
            )}

            {bookingStep === "success" && (
              <div className="success-wrap">
                <div className="success-icon">✓</div>
                <div className="success-title syne">ההזמנה אושרה! 🎉</div>
                <p className="success-sub">שלחנו אישור לכתובת {form.email}<br />נתראה ב-{selectedTime} בחדר {selectedRoom.name}!</p>
                <div className="booking-ref">
                  <div className="ref-label">מספר הזמנה</div>
                  <div className="ref-num syne">{bookingRef}</div>
                </div>
                <div style={{background:THEME.card,border:`1px solid ${THEME.border}`,borderRadius:"12px",padding:"1rem",marginBottom:"1.5rem",fontSize:"0.85rem",color:THEME.mutedLight,lineHeight:1.6}}>
                  📍 {selectedRoom.city}, {selectedRoom.area}<br />
                  ⏰ {selectedTime} · 👥 {people} משתתפים<br />
                  💳 שולם ₪{totalPrice}
                </div>
                <button className="btn-primary" style={{width:"100%"}} onClick={closeModal}>חזור לדף הבית</button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
